(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,84883,a=>{"use strict";var b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J={get url(){return a.F("node_modules/onnxruntime-web/dist/ort.min.mjs")},env:{DEV:!1,PROD:!0,MODE:"production",BASE_URL:"/",SSR:!1}},K=Object.defineProperty,L=Object.getOwnPropertyDescriptor,M=Object.getOwnPropertyNames,N=Object.prototype.hasOwnProperty,O=a.z,P=(a,b,c)=>()=>{if(c)throw c[0];try{return a&&(b=a(a=0)),b}catch(a){throw c=[a],a}},Q=(a,b)=>{for(var c in b)K(a,c,{get:b[c],enumerable:!0})},R=a=>((a,b,c)=>{if(b&&"object"==typeof b||"function"==typeof b)for(let d of M(b))N.call(a,d)||void 0===d||K(a,d,{get:()=>b[d],enumerable:!(c=L(b,d))||c.enumerable});return a})(K({},"__esModule",{value:!0}),a),S=P(()=>{c=new Map,d=[],e=(a,b,e)=>{if(b&&"function"==typeof b.init&&"function"==typeof b.createInferenceSessionHandler){let f=c.get(a);if(void 0===f)c.set(a,{backend:b,priority:e});else{if(f.priority>e)return;if(f.priority===e&&f.backend!==b)throw Error(`cannot register backend "${a}" using priority ${e}`)}if(e>=0){let b=d.indexOf(a);-1!==b&&d.splice(b,1);for(let b=0;b<d.length;b++)if(c.get(d[b]).priority<=e)return void d.splice(b,0,a);d.push(a)}return}throw TypeError("not a valid backend")},f=async a=>{let b=c.get(a);if(!b)return"backend not found.";if(b.initialized)return b.backend;if(b.aborted)return b.error;{let c=!!b.initPromise;try{return c||(b.initPromise=b.backend.init(a)),await b.initPromise,b.initialized=!0,b.backend}catch(a){return c||(b.error=`${a}`,b.aborted=!0),b.error}finally{delete b.initPromise}}},g=async a=>{let b=a.executionProviders||[],c=b.map(a=>"string"==typeof a?a:a.name),e=0===c.length?d:c,g,h=[],i=new Set;for(let a of e){let b=await f(a);"string"==typeof b?h.push({name:a,err:b}):(g||(g=b),g===b&&i.add(a))}if(!g)throw Error(`no available backend found. ERR: ${h.map(a=>`[${a.name}] ${a.err}`).join(", ")}`);for(let{name:a,err:b}of h)c.includes(a)&&console.warn(`removing requested execution provider "${a}" from session options because it is not available: ${b}`);let j=b.filter(a=>i.has("string"==typeof a?a:a.name));return[g,new Proxy(a,{get:(a,b)=>"executionProviders"===b?j:Reflect.get(a,b)})]}}),T=P(()=>{S()}),U=P(()=>{h="1.29.0"}),V=P(()=>{U(),i="warning",Object.defineProperty(j={wasm:{},webgl:{},webgpu:{},versions:{common:h},set logLevel(a){if(void 0!==a){if("string"!=typeof a||-1===["verbose","info","warning","error","fatal"].indexOf(a))throw Error(`Unsupported logging level: ${a}`);i=a}},get logLevel(){return i}},"logLevel",{enumerable:!0})}),W=P(()=>{V(),k=j}),X=P(()=>{l=(a,b)=>{let c="u">typeof document?document.createElement("canvas"):new OffscreenCanvas(1,1);c.width=a.dims[3],c.height=a.dims[2];let d=c.getContext("2d");if(null!=d){let e,f;b?.tensorLayout!==void 0&&"NHWC"===b.tensorLayout?(e=a.dims[2],f=a.dims[3]):(e=a.dims[3],f=a.dims[2]);let g=b?.format!==void 0?b.format:"RGB",h=b?.norm,i,j;void 0===h||void 0===h.mean?i=[255,255,255,255]:"number"==typeof h.mean?i=[h.mean,h.mean,h.mean,h.mean]:(i=[h.mean[0],h.mean[1],h.mean[2],0],void 0!==h.mean[3]&&(i[3]=h.mean[3])),void 0===h||void 0===h.bias?j=[0,0,0,0]:"number"==typeof h.bias?j=[h.bias,h.bias,h.bias,h.bias]:(j=[h.bias[0],h.bias[1],h.bias[2],0],void 0!==h.bias[3]&&(j[3]=h.bias[3]));let k=f*e,l=0,m=k,n=2*k,o=-1;"RGBA"===g?(l=0,m=k,n=2*k,o=3*k):"RGB"===g?(l=0,m=k,n=2*k):"RBG"===g&&(l=0,n=k,m=2*k);for(let b=0;b<f;b++)for(let c=0;c<e;c++)d.fillStyle="rgba("+(a.data[l++]-j[0])*i[0]+","+(a.data[m++]-j[1])*i[1]+","+(a.data[n++]-j[2])*i[2]+","+(-1===o?255:(a.data[o++]-j[3])*i[3])+")",d.fillRect(c,b,1,1);if("toDataURL"in c)return c.toDataURL();throw Error("toDataURL is not supported")}throw Error("Can not access image data")},m=(a,b)=>{let c="u">typeof document?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),d;if(null!=c){let e,f,g;b?.tensorLayout!==void 0&&"NHWC"===b.tensorLayout?(e=a.dims[2],f=a.dims[1],g=a.dims[3]):(e=a.dims[3],f=a.dims[2],g=a.dims[1]);let h=void 0!==b&&void 0!==b.format?b.format:"RGB",i=b?.norm,j,k;void 0===i||void 0===i.mean?j=[255,255,255,255]:"number"==typeof i.mean?j=[i.mean,i.mean,i.mean,i.mean]:(j=[i.mean[0],i.mean[1],i.mean[2],255],void 0!==i.mean[3]&&(j[3]=i.mean[3])),void 0===i||void 0===i.bias?k=[0,0,0,0]:"number"==typeof i.bias?k=[i.bias,i.bias,i.bias,i.bias]:(k=[i.bias[0],i.bias[1],i.bias[2],0],void 0!==i.bias[3]&&(k[3]=i.bias[3]));let l=f*e;if(void 0!==b&&(void 0!==b.format&&4===g&&"RGBA"!==b.format||3===g&&"RGB"!==b.format&&"BGR"!==b.format))throw Error("Tensor format doesn't match input tensor dims");let m=0,n=1,o=2,p=3,q=0,r=l,s=2*l,t=-1;"RGBA"===h?(q=0,r=l,s=2*l,t=3*l):"RGB"===h?(q=0,r=l,s=2*l):"RBG"===h&&(q=0,s=l,r=2*l),d=c.createImageData(e,f);for(let b=0;b<f*e;m+=4,n+=4,o+=4,p+=4,b++)d.data[m]=(a.data[q++]-k[0])*j[0],d.data[n]=(a.data[r++]-k[1])*j[1],d.data[o]=(a.data[s++]-k[2])*j[2],d.data[p]=-1===t?255:(a.data[t++]-k[3])*j[3]}else throw Error("Can not access image data");return d}}),Y=P(()=>{_(),n=(a,b)=>{if(void 0===a)throw Error("Image buffer must be defined");if(void 0===b.height||void 0===b.width)throw Error("Image height and width must be defined");if("NHWC"===b.tensorLayout)throw Error("NHWC Tensor layout is not supported yet");let{height:c,width:d}=b,e=b.norm??{mean:255,bias:0},f,g;f="number"==typeof e.mean?[e.mean,e.mean,e.mean,e.mean]:[e.mean[0],e.mean[1],e.mean[2],e.mean[3]??255],g="number"==typeof e.bias?[e.bias,e.bias,e.bias,e.bias]:[e.bias[0],e.bias[1],e.bias[2],e.bias[3]??0];let h=void 0!==b.format?b.format:"RGBA",i=void 0!==b.tensorFormat&&void 0!==b.tensorFormat?b.tensorFormat:"RGB",j=c*d,k=new Float32Array("RGBA"===i?4*j:3*j),l=4,m=0,n=1,o=2,p=3,q=0,r=j,s=2*j,t=-1;"RGB"===h&&(l=3,m=0,n=1,o=2,p=-1),"RGBA"===i?t=3*j:"RBG"===i?(q=0,s=j,r=2*j):"BGR"===i&&(s=0,r=j,q=2*j);for(let b=0;b<j;b++,m+=l,o+=l,n+=l,p+=l)k[q++]=(a[m]+g[0])/f[0],k[r++]=(a[n]+g[1])/f[1],k[s++]=(a[o]+g[2])/f[2],-1!==t&&-1!==p&&(k[t++]=(a[p]+g[3])/f[3]);return"RGBA"===i?new z("float32",k,[1,4,c,d]):new z("float32",k,[1,3,c,d])},o=async(a,b)=>{let c="u">typeof HTMLImageElement&&a instanceof HTMLImageElement,d="u">typeof ImageData&&a instanceof ImageData,e="u">typeof ImageBitmap&&a instanceof ImageBitmap,f="string"==typeof a,g,h=b??{},i=()=>{if("u">typeof document)return document.createElement("canvas");if("u">typeof OffscreenCanvas)return new OffscreenCanvas(1,1);throw Error("Canvas is not supported")},j=a=>"u">typeof HTMLCanvasElement&&a instanceof HTMLCanvasElement||a instanceof OffscreenCanvas?a.getContext("2d"):null;if(c){let c=i();c.width=a.width,c.height=a.height;let d=j(c);if(null!=d){let c=a.height,e=a.width;if(void 0!==b&&void 0!==b.resizedHeight&&void 0!==b.resizedWidth&&(c=b.resizedHeight,e=b.resizedWidth),void 0!==b){if(h=b,void 0!==b.tensorFormat)throw Error("Image input config format must be RGBA for HTMLImageElement");h.tensorFormat="RGBA",h.height=c,h.width=e}else h.tensorFormat="RGBA",h.height=c,h.width=e;d.drawImage(a,0,0),g=d.getImageData(0,0,e,c).data}else throw Error("Can not access image data")}else if(d){let c,d;if(void 0!==b&&void 0!==b.resizedWidth&&void 0!==b.resizedHeight?(c=b.resizedHeight,d=b.resizedWidth):(c=a.height,d=a.width),void 0!==b&&(h=b),h.format="RGBA",h.height=c,h.width=d,void 0!==b){let b=i();b.width=d,b.height=c;let e=j(b);if(null!=e)e.putImageData(a,0,0),g=e.getImageData(0,0,d,c).data;else throw Error("Can not access image data")}else g=a.data}else if(e){if(void 0===b)throw Error("Please provide image config with format for Imagebitmap");let c=i();c.width=a.width,c.height=a.height;let d=j(c);if(null!=d){let b=a.height,c=a.width;return d.drawImage(a,0,0,c,b),g=d.getImageData(0,0,c,b).data,h.height=b,h.width=c,n(g,h)}throw Error("Can not access image data")}else{if(f)return new Promise((b,c)=>{let d=i(),e=j(d);if(!a||!e)return c();let f=new Image;f.crossOrigin="Anonymous",f.src=a,f.onload=()=>{d.width=f.width,d.height=f.height,e.drawImage(f,0,0,d.width,d.height);let a=e.getImageData(0,0,d.width,d.height);h.height=d.height,h.width=d.width,b(n(a.data,h))}});throw Error("Input data provided is not supported - aborted tensor creation")}if(void 0!==g)return n(g,h);throw Error("Input data provided is not supported - aborted tensor creation")},p=(a,b)=>{let{width:c,height:d,download:e,dispose:f}=b;return new z({location:"texture",type:"float32",texture:a,dims:[1,d,c,4],download:e,dispose:f})},q=(a,b)=>{let{dataType:c,dims:d,download:e,dispose:f}=b;return new z({location:"gpu-buffer",type:c??"float32",gpuBuffer:a,dims:d,download:e,dispose:f})},r=(a,b)=>{let{dataType:c,dims:d,download:e,dispose:f}=b;return new z({location:"ml-tensor",type:c??"float32",mlTensor:a,dims:d,download:e,dispose:f})},s=(a,b,c)=>new z({location:"cpu-pinned",type:a,data:b,dims:c??[b.length]})}),Z=P(()=>{t=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),u=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),v=!1,w=()=>{if(!v){v=!0;let a="u">typeof BigInt64Array&&BigInt64Array.from,b="u">typeof BigUint64Array&&BigUint64Array.from,c=globalThis.Float16Array,d="u">typeof c&&c.from;a&&(t.set("int64",BigInt64Array),u.set(BigInt64Array,"int64")),b&&(t.set("uint64",BigUint64Array),u.set(BigUint64Array,"uint64")),d?(t.set("float16",c),u.set(c,"float16")):t.set("float16",Uint16Array)}}}),$=P(()=>{_(),x=a=>{let b=1;for(let c=0;c<a.length;c++){let d=a[c];if("number"!=typeof d||!Number.isSafeInteger(d))throw TypeError(`dims[${c}] must be an integer, got: ${d}`);if(d<0)throw RangeError(`dims[${c}] must be a non-negative integer, got: ${d}`);b*=d}return b},y=(a,b)=>{switch(a.location){case"cpu":return new z(a.type,a.data,b);case"cpu-pinned":return new z({location:"cpu-pinned",data:a.data,type:a.type,dims:b});case"texture":return new z({location:"texture",texture:a.texture,type:a.type,dims:b});case"gpu-buffer":return new z({location:"gpu-buffer",gpuBuffer:a.gpuBuffer,type:a.type,dims:b});case"ml-tensor":return new z({location:"ml-tensor",mlTensor:a.mlTensor,type:a.type,dims:b});default:throw Error(`tensorReshape: tensor location ${a.location} is not supported`)}}}),_=P(()=>{X(),Y(),Z(),$(),z=class{constructor(a,b,c){let d,e;if(w(),"object"==typeof a&&"location"in a)switch(this.dataLocation=a.location,d=a.type,e=a.dims,a.location){case"cpu-pinned":{let b=t.get(d);if(!b)throw TypeError(`unsupported type "${d}" to create tensor from pinned buffer`);if(!(a.data instanceof b))throw TypeError(`buffer should be of type ${b.name}`);this.cpuData=a.data;break}case"texture":if("float32"!==d)throw TypeError(`unsupported type "${d}" to create tensor from texture`);this.gpuTextureData=a.texture,this.downloader=a.download,this.disposer=a.dispose;break;case"gpu-buffer":if("float32"!==d&&"float16"!==d&&"int32"!==d&&"int64"!==d&&"uint32"!==d&&"uint8"!==d&&"bool"!==d&&"uint4"!==d&&"int4"!==d)throw TypeError(`unsupported type "${d}" to create tensor from gpu buffer`);this.gpuBufferData=a.gpuBuffer,this.downloader=a.download,this.disposer=a.dispose;break;case"ml-tensor":if("float32"!==d&&"float16"!==d&&"int32"!==d&&"int64"!==d&&"uint32"!==d&&"uint64"!==d&&"int8"!==d&&"uint8"!==d&&"bool"!==d&&"uint4"!==d&&"int4"!==d)throw TypeError(`unsupported type "${d}" to create tensor from MLTensor`);this.mlTensorData=a.mlTensor,this.downloader=a.download,this.disposer=a.dispose;break;default:throw Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let f,g;if("string"==typeof a)if(d=a,g=c,"string"===a){if(!Array.isArray(b))throw TypeError("A string tensor's data must be a string array.");f=b}else{let c=t.get(a);if(void 0===c)throw TypeError(`Unsupported tensor type: ${a}.`);if(Array.isArray(b)){if("float16"===a&&c===Uint16Array||"uint4"===a||"int4"===a)throw TypeError(`Creating a ${a} tensor from number array is not supported. Please use ${c.name} as data.`);f="uint64"===a||"int64"===a?c.from(b,BigInt):c.from(b)}else if(b instanceof c)f=b;else if(b instanceof Uint8ClampedArray)if("uint8"===a)f=Uint8Array.from(b);else throw TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if("float16"===a&&b instanceof Uint16Array&&c!==Uint16Array)f=new globalThis.Float16Array(b.buffer,b.byteOffset,b.length);else throw TypeError(`A ${d} tensor's data must be type of ${c}`)}else if(g=b,Array.isArray(a)){if(0===a.length)throw TypeError("Tensor type cannot be inferred from an empty array.");let b=typeof a[0];if("string"===b)d="string",f=a;else if("boolean"===b)d="bool",f=Uint8Array.from(a);else throw TypeError(`Invalid element type of data array: ${b}.`)}else if(a instanceof Uint8ClampedArray)d="uint8",f=Uint8Array.from(a);else{let b=u.get(a.constructor);if(void 0===b)throw TypeError(`Unsupported type for tensor data: ${a.constructor}.`);d=b,f=a}if(void 0===g)g=[f.length];else if(!Array.isArray(g))throw TypeError("A tensor's dims must be a number array");e=g,this.cpuData=f,this.dataLocation="cpu"}let f=x(e);if(this.cpuData&&f!==this.cpuData.length&&("uint4"!==d&&"int4"!==d||Math.ceil(f/2)!==this.cpuData.length))throw Error(`Tensor's size(${f}) does not match data length(${this.cpuData.length}).`);this.type=d,this.dims=e,this.size=f}static async fromImage(a,b){return o(a,b)}static fromTexture(a,b){return p(a,b)}static fromGpuBuffer(a,b){return q(a,b)}static fromMLTensor(a,b){return r(a,b)}static fromPinnedBuffer(a,b,c){return s(a,b,c)}toDataURL(a){return l(this,a)}toImageData(a){return m(this,a)}get data(){if(this.ensureValid(),!this.cpuData)throw Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(a){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":if(!this.downloader)throw Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let b=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=b,a&&this.disposer&&(this.disposer(),this.disposer=void 0),b}finally{this.isDownloading=!1}default:throw Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if("none"===this.dataLocation)throw Error("The tensor is disposed.")}reshape(a){if(this.ensureValid(),this.downloader||this.disposer)throw Error("Cannot reshape a tensor that owns GPU resource.");return y(this,a)}}}),aa=P(()=>{_(),A=z}),ab=P(()=>{V(),B=(a,b)=>{(typeof j.trace>"u"?j.wasm.trace:j.trace)&&console.timeStamp(`${a}::ORT::${b}`)},C=(a,b)=>{let c=Error().stack?.split(/\r\n|\r|\n/g)||[],d=!1;for(let e=0;e<c.length;e++){if(d&&!c[e].includes("TRACE_FUNC")){let d=`FUNC_${a}::${c[e].trim().split(" ")[1]}`;b&&(d+=`::${b}`),B("CPU",d);return}c[e].includes("TRACE_FUNC")&&(d=!0)}},D=a=>{(typeof j.trace>"u"?j.wasm.trace:j.trace)&&C("BEGIN",a)},E=a=>{(typeof j.trace>"u"?j.wasm.trace:j.trace)&&C("END",a)},F=a=>{(typeof j.trace>"u"?j.wasm.trace:j.trace)&&console.time(`ORT::${a}`)},G=a=>{(typeof j.trace>"u"?j.wasm.trace:j.trace)&&console.timeEnd(`ORT::${a}`)}}),ac=P(()=>{S(),aa(),ab(),H=class a{constructor(a){this.handler=a}async run(a,b,c){D(),F("InferenceSession.run");let d={},e={};if("object"!=typeof a||null===a||a instanceof A||Array.isArray(a))throw TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let f=!0;if("object"==typeof b){if(null===b)throw TypeError("Unexpected argument[1]: cannot be null.");if(b instanceof A)throw TypeError("'fetches' cannot be a Tensor");if(Array.isArray(b)){if(0===b.length)throw TypeError("'fetches' cannot be an empty array.");for(let a of(f=!1,b)){if("string"!=typeof a)throw TypeError("'fetches' must be a string array or an object.");if(-1===this.outputNames.indexOf(a))throw RangeError(`'fetches' contains invalid output name: ${a}.`);d[a]=null}if("object"==typeof c&&null!==c)e=c;else if("u">typeof c)throw TypeError("'options' must be an object.")}else{let a=!1,g=Object.getOwnPropertyNames(b);for(let c of this.outputNames)if(-1!==g.indexOf(c)){let e=b[c];(null===e||e instanceof A)&&(a=!0,f=!1,d[c]=e)}if(a){if("object"==typeof c&&null!==c)e=c;else if("u">typeof c)throw TypeError("'options' must be an object.")}else e=b}}else if("u">typeof b)throw TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let b of this.inputNames)if(typeof a[b]>"u")throw Error(`input '${b}' is missing in 'feeds'.`);if(f)for(let a of this.outputNames)d[a]=null;let g=await this.handler.run(a,d,e),h={};for(let a in g)if(Object.hasOwnProperty.call(g,a)){let b=g[a];b instanceof A?h[a]=b:h[a]=new A(b.type,b.data,b.dims)}return G("InferenceSession.run"),E(),h}async release(){return this.handler.dispose()}static async create(b,c,d,e){D(),F("InferenceSession.create");let f,h={};if("string"==typeof b){if(f=b,"object"==typeof c&&null!==c)h=c;else if("u">typeof c)throw TypeError("'options' must be an object.")}else if(b instanceof Uint8Array){if(f=b,"object"==typeof c&&null!==c)h=c;else if("u">typeof c)throw TypeError("'options' must be an object.")}else if(b instanceof ArrayBuffer||"u">typeof SharedArrayBuffer&&b instanceof SharedArrayBuffer){let a=0,g=b.byteLength;if("object"==typeof c&&null!==c)h=c;else if("number"==typeof c){if(!Number.isSafeInteger(a=c))throw RangeError("'byteOffset' must be an integer.");if(a<0||a>=b.byteLength)throw RangeError(`'byteOffset' is out of range [0, ${b.byteLength}).`);if(g=b.byteLength-a,"number"==typeof d){if(!Number.isSafeInteger(g=d))throw RangeError("'byteLength' must be an integer.");if(g<=0||a+g>b.byteLength)throw RangeError(`'byteLength' is out of range (0, ${b.byteLength-a}].`);if("object"==typeof e&&null!==e)h=e;else if("u">typeof e)throw TypeError("'options' must be an object.")}else if("u">typeof d)throw TypeError("'byteLength' must be a number.")}else if("u">typeof c)throw TypeError("'options' must be an object.");f=new Uint8Array(b,a,g)}else throw TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[i,j]=await g(h),k=await i.createInferenceSessionHandler(f,j);return G("InferenceSession.create"),E(),new a(k)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),ad=P(()=>{ac(),I=H}),ae=P(()=>{}),af=P(()=>{}),ag=P(()=>{}),ah=P(()=>{});Q({},{InferenceSession:()=>I,TRACE:()=>B,TRACE_EVENT_BEGIN:()=>F,TRACE_EVENT_END:()=>G,TRACE_FUNC_BEGIN:()=>D,TRACE_FUNC_END:()=>E,Tensor:()=>A,env:()=>k,registerBackend:()=>e});var ai=P(()=>{T(),W(),ad(),aa(),ae(),af(),ab(),ag(),ah()}),aj=P(()=>{}),ak={};Q(ak,{default:()=>am});var al,am,an,ao,ap,aq,ar,as,at,au,av,aw,ax,ay,az,aA,aB,aC,aD,aE,aF,aG,aH,aI,aJ,aK,aL,aM,aN,aO,aP,aQ,aR,aS,aT,aU,aV,aW,aX,aY,aZ,a$,a_,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,ba,bb,bc,bd,be,bf,bg,bh,bi,bj,bk,bl,bm,bn,bo,bp,bq,br,bs,bt,bu,bv,bw,bx,by,bz,bA,bB,bC,bD,bE,bF,bG,bH,bI,bJ,bK,bL,bM,bN,bO,bP,bQ,bR,bS,bT,bU,bV,bW,bX,bY,bZ,b$,b_,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,ca,cb,cc,cd,ce,cf,cg,ch,ci,cj,ck,cl,cm,cn,co,cp,cq,cr,cs,ct,cu,cv,cw,cx,cy,cz,cA,cB,cC,cD,cE,cF,cG,cH,cI,cJ,cK,cL,cM,cN,cO,cP,cQ,cR,cS,cT,cU,cV,cW,cX,cY,cZ,c$,c_,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,da,db,dc,dd,de,df,dg,dh,di,dj,dk,dl,dm,dn,dp,dq,dr,ds,dt,du,dv,dw,dx,dy,dz,dA,dB,dC,dD,dE,dF,dG,dH,dI,dJ,dK,dL,dM,dN,dO,dP,dQ,dR,dS,dT,dU,dV,dW,dX,dY,dZ,d$,d_,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,ea,eb,ec,ed,ee,ef,eg,eh,ei,ej,ek,el,em,en,eo,ep,eq,er,es,et,eu,ev,ew,ex,ey,ez,eA,eB,eC,eD,eE,eF,eG,eH,eI,eJ,eK,eL,eM,eN,eO,eP,eQ,eR,eS,eT,eU,eV,eW,eX,eY,eZ,e$,e_,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,fa,fb,fc,fd,fe,ff,fg,fh,fi,fj,fk,fl=P(()=>{g6(),fn(),fm(),(al=globalThis.self?.name==="ort-wasm-proxy-worker")&&(self.onmessage=a=>{let{type:b,in:c}=a.data;try{switch(b){case"init-wasm":aB(c.wasm).then(()=>{gB(c).then(()=>{postMessage({type:b})},a=>{postMessage({type:b,err:a})})},a=>{postMessage({type:b,err:a})});break;case"init-ep":{let{epName:a,env:d}=c;gC(d,a).then(()=>{postMessage({type:b})},a=>{postMessage({type:b,err:a})});break}case"copy-from":{let{buffer:a}=c,d=gF(a);postMessage({type:b,out:d});break}case"create":{let{model:a,options:d}=c;gG(a,d).then(a=>{postMessage({type:b,out:a})},a=>{postMessage({type:b,err:a})});break}case"release":gH(c),postMessage({type:b});break;case"run":{let{sessionId:a,inputIndices:d,inputs:e,outputIndices:f,options:g}=c;gJ(a,d,e,f,Array(f.length).fill(null),g).then(a=>{a.some(a=>"cpu"!==a[3])?postMessage({type:b,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:b,out:a},gL([...e,...a]))},a=>{postMessage({type:b,err:a})});break}case"end-profiling":gK(c),postMessage({type:b})}}catch(a){postMessage({type:b,err:a})}}),am=al?null:a=>new Worker(a??ap,{type:"module",name:"ort-wasm-proxy-worker"})}),fm=P(()=>{aj(),an=typeof location>"u"?void 0:location.origin,ao=J.url>"file:"&&J.url<"file;",ap=ao?(URL,new URL(new a.U(a.r(50203)).href,an).href):J.url,aq=()=>{if(ap&&!ap.startsWith("blob:"))return ap.substring(0,ap.lastIndexOf("/")+1)},ar=(a,b)=>{try{let c=b??ap;return(c?new URL(a,c):new URL(a)).origin===an}catch{return!1}},as=async a=>{let b=await (await fetch(a,{credentials:"same-origin"})).blob();return URL.createObjectURL(b)},at=(fl(),R(ak)).default,au=async()=>{if(!ap)throw Error("Failed to load proxy worker: cannot determine the script source URL.");if(ar(ap))return[void 0,at()];let a=await as(ap);return[a,at(a)]},av=void 0,aw=async(a,b,c,d)=>{let e=av&&!(a||b);if(e)if(ap)e=ar(ap)||d&&!c;else if(d&&!c)e=!0;else throw Error("cannot determine the script source URL.");if(e)return[void 0,av];{let d,e,f="ort-wasm-simd-threaded.jsep.mjs",g=a??((a,b)=>{let c=b??ap;try{return(c?new URL(a,c):new URL(a)).href}catch{return}})(f,b),h=c&&g&&!ar(g,b),i=h?await as(g):g??(d=f,e=b,`${e??"./"}${d}`);return[h?i:void 0,await (async a=>(await import(a)).default)(i)]}}}),fn=P(()=>{fm(),ay=!1,az=!1,aA=!1,aB=async a=>{if(ay)return Promise.resolve();if(az)throw Error("multiple calls to 'initializeWebAssembly()' detected.");if(aA)throw Error("previous call to 'initializeWebAssembly()' failed.");az=!0;let b=a.initTimeout,c=a.numThreads;if(!1!==a.simd){if("relaxed"===a.simd){if(!(()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}})())throw Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!(()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}})())throw Error("WebAssembly SIMD is not supported in the current environment.")}let d=(()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return"u">typeof MessageChannel&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}})();c>1&&!d&&("u">typeof self&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+c+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),a.numThreads=c=1);let e=a.wasmPaths,f="string"==typeof e?e:void 0,g=e?.mjs,h=g?.href??g,i=e?.wasm,j=i?.href??i,k=a.wasmBinary,[l,m]=await aw(h,f,c>1,!!k||!!j),n=!1,o=[];if(b>0&&o.push(new Promise(a=>{setTimeout(()=>{n=!0,a()},b)})),o.push(new Promise((a,b)=>{let d={numThreads:c};if(k)d.wasmBinary=k,d.locateFile=a=>a;else if(j||f)d.locateFile=a=>j??f+a;else if(h&&0!==h.indexOf("blob:"))d.locateFile=a=>new URL(a,h).href;else if(l){let a=aq();a&&(d.locateFile=b=>a+b)}m(d).then(b=>{az=!1,ay=!0,ax=b,a(),l&&URL.revokeObjectURL(l)},a=>{az=!1,aA=!0,b(a)})})),await Promise.race(o),n)throw Error(`WebAssembly backend initializing failed due to timeout: ${b}ms`)},aC=()=>{if(ay&&ax)return ax;throw Error("WebAssembly is not initialized yet.")}}),fo=P(()=>{fn(),aD=(a,b)=>{let c=aC(),d=c.lengthBytesUTF8(a)+1,e=c._malloc(d);return c.stringToUTF8(a,e,d),b.push(e),e},aE=(a,b,c,d)=>{if("object"==typeof a&&null!==a){if(c.has(a))throw Error("Circular reference in options");c.add(a)}Object.entries(a).forEach(([a,e])=>{let f=b?b+a:a;if("object"==typeof e)aE(e,f+".",c,d);else if("string"==typeof e||"number"==typeof e)d(f,e.toString());else if("boolean"==typeof e)d(f,e?"1":"0");else throw Error(`Can't handle extra config type: ${typeof e}`)})},aF=a=>{let b=aC(),c=b.stackSave();try{let c=b.PTR_SIZE,d=b.stackAlloc(2*c);b._OrtGetLastError(d,d+c);let e=Number(b.getValue(d,4===c?"i32":"i64")),f=b.getValue(d+c,"*"),g=f?b.UTF8ToString(f):"";throw Error(`${a} ERROR_CODE: ${e}, ERROR_MESSAGE: ${g}`)}finally{b.stackRestore(c)}}}),fp=P(()=>{fn(),fo(),aG=a=>{let b=aC(),c=0,d=[],e=a||{};try{if(a?.logSeverityLevel===void 0)e.logSeverityLevel=2;else if("number"!=typeof a.logSeverityLevel||!Number.isInteger(a.logSeverityLevel)||a.logSeverityLevel<0||a.logSeverityLevel>4)throw Error(`log severity level is not valid: ${a.logSeverityLevel}`);if(a?.logVerbosityLevel===void 0)e.logVerbosityLevel=0;else if("number"!=typeof a.logVerbosityLevel||!Number.isInteger(a.logVerbosityLevel))throw Error(`log verbosity level is not valid: ${a.logVerbosityLevel}`);a?.terminate===void 0&&(e.terminate=!1);let f=0;return a?.tag!==void 0&&(f=aD(a.tag,d)),c=b._OrtCreateRunOptions(e.logSeverityLevel,e.logVerbosityLevel,!!e.terminate,f),0===c&&aF("Can't create run options."),a?.extra!==void 0&&aE(a.extra,"",new WeakSet,(a,e)=>{let f=aD(a,d),g=aD(e,d);0!==b._OrtAddRunConfigEntry(c,f,g)&&aF(`Can't set a run config entry: ${a} - ${e}.`)}),[c,d]}catch(a){throw 0!==c&&b._OrtReleaseRunOptions(c),d.forEach(a=>b._free(a)),a}}}),fq=P(()=>{fn(),fo(),aH=(a,b,c,d)=>{let e=aD(b,d),f=aD(c,d);0!==aC()._OrtAddSessionConfigEntry(a,e,f)&&aF(`Can't set a session config entry: ${b} - ${c}.`)},aI=async a=>{var b;let c,d=aC(),e=0,f=[],g=a||{};(b=g).extra||(b.extra={}),b.extra.session||(b.extra.session={}),(c=b.extra.session).use_ort_model_bytes_directly||(c.use_ort_model_bytes_directly="1"),b.executionProviders&&b.executionProviders.some(a=>("string"==typeof a?a:a.name)==="webgpu")&&(b.enableMemPattern=!1);try{let a=(a=>{switch(a){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw Error(`unsupported graph optimization level: ${a}`)}})(g.graphOptimizationLevel??"all"),b=(a=>{switch(a){case"sequential":return 0;case"parallel":return 1;default:throw Error(`unsupported execution mode: ${a}`)}})(g.executionMode??"sequential"),c="string"==typeof g.logId?aD(g.logId,f):0,h=g.logSeverityLevel??2;if(!Number.isInteger(h)||h<0||h>4)throw Error(`log severity level is not valid: ${h}`);let i=g.logVerbosityLevel??0;if(!Number.isInteger(i)||i<0||i>4)throw Error(`log verbosity level is not valid: ${i}`);let j="string"==typeof g.optimizedModelFilePath?aD(g.optimizedModelFilePath,f):0;if(e=d._OrtCreateSessionOptions(a,!!g.enableCpuMemArena,!!g.enableMemPattern,b,!!g.enableProfiling,0,c,h,i,j),0===e&&aF("Can't create session options."),g.executionProviders&&await (async(a,b,c)=>{for(let d of b.executionProviders){let b="string"==typeof d?d:d.name,e=[];switch(b){case"webnn":if(b="WEBNN",aH(a,"session.disable_quant_qdq","1",c),aH(a,"session.disable_qdq_constant_folding","1",c),"string"!=typeof d){let b=d?.deviceType;b&&aH(a,"deviceType",b,c)}break;case"webgpu":if(b="JS","string"!=typeof d&&d?.preferredLayout){if("NCHW"!==d.preferredLayout&&"NHWC"!==d.preferredLayout)throw Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${d.preferredLayout}`);aH(a,"preferredLayout",d.preferredLayout,c)}break;case"wasm":case"cpu":continue;default:throw Error(`not supported execution provider: ${b}`)}let f=aD(b,c),g=e.length,h=0,i=0;if(g>0){h=aC()._malloc(g*aC().PTR_SIZE),c.push(h),i=aC()._malloc(g*aC().PTR_SIZE),c.push(i);for(let a=0;a<g;a++)aC().setValue(h+a*aC().PTR_SIZE,e[a][0],"*"),aC().setValue(i+a*aC().PTR_SIZE,e[a][1],"*")}await aC()._OrtAppendExecutionProvider(a,f,h,i,g)!==0&&aF(`Can't append execution provider: ${b}.`)}})(e,g,f),void 0!==g.enableGraphCapture){if("boolean"!=typeof g.enableGraphCapture)throw Error(`enableGraphCapture must be a boolean value: ${g.enableGraphCapture}`);aH(e,"enableGraphCapture",g.enableGraphCapture.toString(),f)}if(g.freeDimensionOverrides)for(let[a,b]of Object.entries(g.freeDimensionOverrides)){if("string"!=typeof a)throw Error(`free dimension override name must be a string: ${a}`);if("number"!=typeof b||!Number.isInteger(b)||b<0)throw Error(`free dimension override value must be a non-negative integer: ${b}`);let c=aD(a,f);0!==d._OrtAddFreeDimensionOverride(e,c,b)&&aF(`Can't set a free dimension override: ${a} - ${b}.`)}return void 0!==g.extra&&aE(g.extra,"",new WeakSet,(a,b)=>{aH(e,a,b,f)}),[e,f]}catch(a){throw 0!==e&&0!==d._OrtReleaseSessionOptions(e)&&aF("Can't release session options."),f.forEach(a=>d._free(a)),a}}}),fr=P(()=>{aJ=a=>{switch(a){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw Error(`unsupported data type: ${a}`)}},aK=a=>{switch(a){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw Error(`unsupported data type: ${a}`)}},aL=(a,b)=>{let c=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][a],d="number"==typeof b?b:b.reduce((a,b)=>a*b,1);return c>0?Math.ceil(d*c):void 0},aM=a=>{switch(a){case"float16":return"u">typeof Float16Array?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":case"bool":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw Error(`unsupported type: ${a}`)}},aN=a=>{switch(a){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw Error(`unsupported logging level: ${a}`)}},aO=a=>"float32"===a||"float16"===a||"int32"===a||"int64"===a||"uint32"===a||"uint8"===a||"bool"===a||"uint4"===a||"int4"===a,aP=a=>"float32"===a||"float16"===a||"int32"===a||"int64"===a||"uint32"===a||"uint64"===a||"int8"===a||"uint8"===a||"bool"===a||"uint4"===a||"int4"===a,aQ=a=>{switch(a){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw Error(`unsupported data location: ${a}`)}}}),fs=P(()=>{aj(),aR=async a=>{if("string"!=typeof a)return a instanceof Blob?new Uint8Array(await a.arrayBuffer()):a instanceof Uint8Array?a:new Uint8Array(a);{let b=await fetch(a);if(!b.ok)throw Error(`failed to load external data file: ${a}`);let c=b.headers.get("Content-Length"),d=c?parseInt(c,10):0;if(d<0x40000000)return new Uint8Array(await b.arrayBuffer());{if(!b.body)throw Error(`failed to load external data file: ${a}, no response body.`);let c=b.body.getReader(),e;try{e=new ArrayBuffer(d)}catch(a){if(a instanceof RangeError){let a=Math.ceil(d/65536);e=new WebAssembly.Memory({initial:a,maximum:a}).buffer}else throw a}let f=0;for(;;){let{done:a,value:b}=await c.read();if(a)break;let d=b.byteLength;new Uint8Array(e,f,d).set(b),f+=d}return new Uint8Array(e,0,d)}}}}),ft=P(()=>{fr(),aS=["V","I","W","E","F"],aV=(a,b)=>{aT=a,aU=b},aW=(...a)=>{aU&&((a,b)=>{var c,d;let e=aN(a);e>=aN(aT)&&(c=e,d="function"==typeof b?b():b,console.log(`[${aS[c]},${new Date().toISOString()}]${d}`))})(...a)}}),fu=P(()=>{aX=class{static calcMatMulShape(a,b){return a[1]!==b[0]?void 0:[a[0],b[1]]}},aY=class{static calcShape(a,b,c=!1){let d=a.length,e=b.length;if(0===d)return b;if(0===e)return a;let f=Math.max(a.length,b.length),g=Array(f);if(c){if(d<2||e<2)return;let c=aX.calcMatMulShape([a[d-2],a[d-1]],[b[e-2],b[e-1]]);if(void 0===c)return;[g[f-2],g[f-1]]=c}for(let h=c?3:1;h<=f;h++){let c=d-h<0?1:a[d-h],i=e-h<0?1:b[e-h];if(c!==i&&c>1&&i>1)return;let j=Math.max(c,i);if(c&&i)g[f-h]=Math.max(c,i);else{if(j>1)return;g[f-h]=0}}return g}static isValidBroadcast(a,b){let c=a.length,d=b.length;if(c>d)return!1;for(let e=1;e<=c;e++)if(1!==a[c-e]&&a[c-e]!==b[d-e])return!1;return!0}},aZ=class a{static size(b){return a.getSizeFromDimensionRange(b,0,b.length)}static convertShape(a,b=4){let c=a.length;if(0===c)return[];let d=Array(c),e=c-1;for(;e>=0;){if(a[e]%b==0){d[e]=a[e]/b;break}if(b%a[e]!=0)throw Error("cannot convert shape");d[e]=1,b/=a[e],e--}for(e--;e>=0;e--)d[e]=a[e];return d}static sizeFromDimension(b,c){if(c<0||c>b.length)throw Error(`invalid dimension of ${c} for sizeFromDimension as Tensor has ${b.length} dimensions.`);return a.getSizeFromDimensionRange(b,c,b.length)}static sizeToDimension(b,c){if(c<0||c>b.length)throw Error(`invalid dimension of ${c} for sizeToDimension as Tensor has ${b.length} dimensions.`);return a.getSizeFromDimensionRange(b,0,c)}static getSizeFromDimensionRange(a,b,c){let d=1;for(let e=b;e<c;e++){if(a[e]<0)throw Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");d*=Number(a[e])}return d}static computeStrides(a){let b=a.length;if(0===b)return[];if(1===b)return[1];let c=Array(b);c[b-1]=1,c[b-2]=a[b-1];for(let d=b-3;d>=0;--d)c[d]=c[d+1]*a[d+1];return c}static normalizeAxis(a,b){if(a<-b&&a>=b)throw Error("unsupported axis for this operation.");return a<0?a+b:a}static normalizeAxes(a,b){return a.map(c=>this.normalizeAxis(c,b??a.length))}static sortBasedOnPerm(a,b){return b?b.map(b=>a[b]):a.slice().reverse()}static padShape(a,b){let c=a.length;return a.map((a,d)=>a+b[d]+b[d+c])}static areEqual(a,b){return a.length===b.length&&a.every((a,c)=>a===b[c])}},a$=class a{static adjustPoolAttributes(a,b,c,d,e,f){if(!a&&c.length!==b.length-2)throw Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(a)for(let a=0;a<b.length-2;a++)a>=c.length?c.push(b[a+2]):c[a]=b[a+2];for(let a=0;a<c.length;a++)if(a<d.length){if(d[a]<0)throw Error("strides should be greater than or equal to 1")}else d.push(1);for(let a=0;a<c.length;a++)if(a<e.length){if(e[a]<0)throw Error("dilations should be greater than or equal to 1")}else e.push(1);for(let a=0;a<2*c.length;a++)if(a<f.length){if(f[a]<0)throw Error("pad should be greater than or equal to 1")}else f.push(0);for(let a=0;a<c.length;a++){if(c[a]<=0)throw Error("kernel shapes need to be greater than 0");if(f[a]>=c[a]||f[a+c.length]>=c[a])throw Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(b,c,d,e,f,g,h){if(h){if(f.length!==2*(b.length-2))throw Error("length of pads should be twice the length of data dimensions");if(c.length!==b.length-2)throw Error("length of strides should be the length of data dimensions");if(e.length!==b.length-2)throw Error("length of kernel shapes should be the length of data dimensions");for(let i=0;i<b.length-2;i++)a.adjustPadAndReturnShape(b[i+(g?1:2)],c[i],d[i],e[i],f,i,i+b.length-2,h)}}static computePoolOutputShape(b,c,d,e,f,g,h,i=0){if(c.length<=0)throw Error("input shape must be of size greater than 0");let j=[c[0],c[1]];return a.computeShapeHelper(b,c,j,d,e,f,g,h,i),j}static computeConvOutputShape(b,c,d,e,f,g,h){if(b.length<=0||c.length<=0)throw Error("invalid input tensor dims or invalid filter tensor dims");let i=[b[0],c[0]];return a.computeShapeHelper(!1,b,i,d,e,f,g,h),i}static computeShapeHelper(b,c,d,e,f,g,h,i,j=0){if(b)for(let a=0;a<c.length-2;a++)d.push(1);else for(let b=0;b<c.length-2;b++)d.push(a.adjustPadAndReturnShape(c[b+2],e[b],f[b],g[b],h,b,b+c.length-2,i,j))}static computeOutputSize(a,b,c,d,e){let f=Math.floor(a/b)+1;return 1===e&&((f=Math.ceil(a/b)+1)-1)*b>=c+d&&(f-=1),f}static adjustPadAndReturnShape(b,c,d,e,f,g,h,i,j=0){let k=d*(e-1)+1;if(!i||"NOTSET"===i)return a.computeOutputSize(b+f[g]+f[h]-k,c,b,f[g],j);switch(i){case"VALID":return f[g]=0,f[h]=0,a.computeOutputSize(b-k,c,b,0,j);case"SAME_LOWER":case"SAME_UPPER":if(1!==d)throw Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let d=(Math.floor((b+c-1)/c)-1)*c+e-b;return f[g]=Math.floor("SAME_LOWER"===i?(d+1)/2:d/2),f[h]=d-f[g],a.computeOutputSize(b+f[g]+f[h]-k,c,b,f[g],j)}default:throw Error("Unsupported AutoPad type")}}},a_=class{static getShapeOfGemmResult(a,b,c,d,e){let f,g,h;if(2!==a.length||2!==c.length)throw Error("shape need to be of size 2");b?(f=a[1],g=a[0]):(f=a[0],g=a[1]);let i=-1;if(d?(h=c[0],i=1):(h=c[1],i=0),c[i]!==g)throw Error("dimension mismatch");if(f<=0||h<=0||g<=0)throw Error("invalid shape specified");if(e&&!aY.isValidBroadcast(e,[f,h]))throw Error("gemm: invalid bias shape for broadcast");return[f,h,g]}},a0=-34028234663852886e22,a1=34028234663852886e22}),fv=P(()=>{fr(),a2=(a,b)=>new(aM(b))(a)}),fw=P(()=>{fr(),ft(),a3=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),a4=(a,b)=>{if("int32"===b)return a;if(a.byteLength%4!=0)throw Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let c=a.byteLength/4,d=new Int32Array(a.buffer,a.byteOffset,c);switch(b){case"int64":return new Uint8Array(BigInt64Array.from(d,BigInt).buffer);case"uint64":if(d.some(a=>a<0))throw Error("Can not convert int32 data to uin64 - negative value found.");return new Uint8Array(BigUint64Array.from(d,BigInt).buffer);case"int8":if(d.some(a=>a<-128||a>127))throw Error("Can not convert int32 data to int8 - value out of range.");return new Uint8Array(Int8Array.from(d,Number).buffer);case"uint8":if(d.some(a=>a<0||a>255))throw Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(d,Number);case"uint32":if(d.some(a=>a<0))throw Error("Can not convert int32 data to uint32 - negative value found.");return new Uint8Array(Uint32Array.from(d,Number).buffer);default:throw Error(`Unsupported data conversion from 'int32' to ${b}`)}},a5=1,a6=()=>a5++,a7=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),a8=(a,b)=>{let c=a3.get(a);if(!c)throw Error(`WebNN backend does not support data type: ${a}`);return b.length>0?Math.ceil(b.reduce((a,b)=>a*b)*c/8):0},a9=class{constructor(a){this.isDataConverted=!1;let{sessionId:b,context:c,tensor:d,dataType:e,shape:f,fallbackDataType:g}=a;this.sessionId=b,this.mlContext=c,this.mlTensor=d,this.dataType=e,this.tensorShape=f,this.fallbackDataType=g}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return a8(this.dataType,this.tensorShape)}destroy(){aW("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(a){this.mlContext.writeTensor(this.mlTensor,a)}async read(a){if(!this.fallbackDataType)return a?this.mlContext.readTensor(this.mlTensor,a):this.mlContext.readTensor(this.mlTensor);{let b=a4(new Uint8Array(await this.mlContext.readTensor(this.mlTensor)),this.dataType);return a?void(a instanceof ArrayBuffer?new Uint8Array(a):new Uint8Array(a.buffer,a.byteOffset,a.byteLength)).set(b):new Uint8Array(b).buffer}}canReuseTensor(a,b,c){return this.mlContext===a&&this.dataType===b&&this.tensorShape.length===c.length&&this.tensorShape.every((a,b)=>a===c[b])}setIsDataConverted(a){this.isDataConverted=a}},ba=class{constructor(a,b){this.tensorManager=a,this.wrapper=b}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(a,b,c,d){let e=this.tensorManager.getMLContext(a),f=this.tensorManager.getMLOpSupportLimits(a),g;if(!f?.input.dataTypes.includes(b)){if(!(g=a7.get(b))||f?.input.dataTypes.includes(g))throw Error(`WebNN backend does not support data type: ${b}`);aW("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${b} to ${g}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(e,b,c))return this.wrapper.tensor;if(d){if(this.wrapper.byteLength!==a8(b,c))throw Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let h=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(a,b,c,h,!0,!0,g),d&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(a){let b=a;if(this.wrapper){if(this.wrapper.fallbackType)if("int32"===this.wrapper.fallbackType)b=((a,b)=>{if("int32"===b)return a;let c=a3.get(b);if(!c)throw Error(`WebNN backend does not support data type: ${b}`);let d=c/8;if(a.byteLength%d!=0)throw Error(`Invalid Uint8Array length - must be a multiple of ${d}.`);let e=a.byteLength/d,f=new(aM(b))(a.buffer,a.byteOffset,e);switch(b){case"int64":case"uint64":{let a=new Int32Array(e);for(let b=0;b<e;b++){let c=f[b];if(c>2147483647n||c<-2147483648n)throw Error("Can not convert int64 data to int32 - value out of range.");a[b]=Number(c)}return new Uint8Array(a.buffer)}case"int8":case"uint8":case"uint32":if("uint32"===b&&f.some(a=>a>0x7fffffff))throw Error("Can not convert uint32 data to int32 - value out of range.");return new Uint8Array(Int32Array.from(f,Number).buffer);default:throw Error(`Unsupported data conversion from ${b} to 'int32'`)}})(a,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(a.byteLength===this.wrapper.byteLength)return void this.wrapper.write(b);aW("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(b):this.activeUpload=new Uint8Array(b)}async download(a){if(this.activeUpload){let b=this.wrapper?.isDataConverted?a4(this.activeUpload,this.wrapper?.type):this.activeUpload;return a?void(a instanceof ArrayBuffer?new Uint8Array(a).set(b):new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(b)):b.buffer}if(!this.wrapper)throw Error("Tensor has not been created.");return a?this.wrapper.read(a):this.wrapper.read()}},bb=class{constructor(a){this.backend=a,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(a){let b=this.backend.getMLContext(a);if(!b)throw Error("MLContext not found for session.");return b}getMLOpSupportLimits(a){return this.backend.getMLOpSupportLimits(a)}reserveTensorId(){let a=a6();return this.tensorTrackersById.set(a,new ba(this)),a}releaseTensorId(a){let b=this.tensorTrackersById.get(a);b&&(this.tensorTrackersById.delete(a),b.tensorWrapper&&this.releaseTensor(b.tensorWrapper))}async ensureTensor(a,b,c,d,e){aW("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${b}, dataType: ${c}, shape: ${d}, copyOld: ${e}}`);let f=this.tensorTrackersById.get(b);if(!f)throw Error("Tensor not found.");return f.ensureTensor(a,c,d,e)}upload(a,b){let c=this.tensorTrackersById.get(a);if(!c)throw Error("Tensor not found.");c.upload(b)}async download(a,b){aW("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${a}, dstBuffer: ${b?.byteLength}}`);let c=this.tensorTrackersById.get(a);if(!c)throw Error("Tensor not found.");return c.download(b)}releaseTensorsForSession(a){for(let b of this.freeTensors)b.sessionId===a&&b.destroy();this.freeTensors=this.freeTensors.filter(b=>b.sessionId!==a)}registerTensor(a,b,c,d){let e=this.getMLContext(a),f=a6(),g=new a9({sessionId:a,context:e,tensor:b,dataType:c,shape:d});return this.tensorTrackersById.set(f,new ba(this,g)),this.externalTensors.add(g),f}async getCachedTensor(a,b,c,d,e,f,g){let h=this.getMLContext(a);for(let[d,e]of this.freeTensors.entries())if(e.canReuseTensor(h,b,c)){aW("verbose",()=>`[WebNN] Reusing tensor {dataType: ${b}, ${g?`fallbackDataType: ${g},`:""} shape: ${c}`);let e=this.freeTensors.splice(d,1)[0];return e.sessionId=a,e}aW("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${b}, ${g?`fallbackDataType: ${g},`:""} shape: ${c}}`);let i=await h.createTensor({dataType:g??b,shape:c,dimensions:c,usage:d,writable:e,readable:f});return new a9({sessionId:a,context:h,tensor:i,dataType:b,shape:c,fallbackDataType:g})}releaseTensor(a){this.externalTensors.has(a)&&this.externalTensors.delete(a),this.freeTensors.push(a)}},bc=(...a)=>new bb(...a)}),fx=P(()=>{fr(),fn(),fv(),fw(),ft(),bd=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),be=class{constructor(a){this.tensorManager=bc(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,aV(a.logLevel,!!a.debug)}get currentSessionId(){if(void 0===this.activeSessionId)throw Error("No active session");return this.activeSessionId}onRunStart(a){aW("verbose",()=>`[WebNN] onRunStart {sessionId: ${a}}`),this.activeSessionId=a}onRunEnd(a){aW("verbose",()=>`[WebNN] onRunEnd {sessionId: ${a}}`);let b=this.temporarySessionTensorIds.get(a);if(b){for(let a of b)aW("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${a}}`),this.tensorManager.releaseTensorId(a);this.temporarySessionTensorIds.delete(a),this.activeSessionId=void 0}}async createMLContext(a){if(a instanceof GPUDevice){let b=this.mlContextCache.findIndex(b=>b.gpuDevice===a);if(-1!==b)return this.mlContextCache[b].mlContext;{let b=await navigator.ml.createContext(a);return this.mlContextCache.push({gpuDevice:a,mlContext:b}),b}}if(void 0===a){let a=this.mlContextCache.findIndex(a=>void 0===a.options&&void 0===a.gpuDevice);if(-1!==a)return this.mlContextCache[a].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let b=this.mlContextCache.findIndex(b=>((a,b)=>{if(a===b)return!0;if(void 0===a||void 0===b)return!1;let c=Object.keys(a).sort(),d=Object.keys(b).sort();return c.length===d.length&&c.every((c,e)=>c===d[e]&&a[c]===b[c])})(b.options,a));if(-1!==b)return this.mlContextCache[b].mlContext;{let b=await navigator.ml.createContext(a);return this.mlContextCache.push({options:a,mlContext:b}),b}}registerMLContext(a,b){this.mlContextBySessionId.set(a,b);let c=this.sessionIdsByMLContext.get(b);c||(c=new Set,this.sessionIdsByMLContext.set(b,c)),c.add(a),this.mlOpSupportLimitsBySessionId.has(a)||this.mlOpSupportLimitsBySessionId.set(a,b.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(a,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(a,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(a){this.sessionGraphInputs.delete(a),this.sessionGraphOutputs.delete(a);let b=this.mlContextBySessionId.get(a);if(!b)return;this.tensorManager.releaseTensorsForSession(a),this.mlContextBySessionId.delete(a),this.mlOpSupportLimitsBySessionId.delete(a);let c=this.sessionIdsByMLContext.get(b);if(c.delete(a),0===c.size){this.sessionIdsByMLContext.delete(b);let a=this.mlContextCache.findIndex(a=>a.mlContext===b);-1!==a&&this.mlContextCache.splice(a,1)}}getMLContext(a){return this.mlContextBySessionId.get(a)}getMLOpSupportLimits(a){return this.mlOpSupportLimitsBySessionId.get(a)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(a){aW("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${a}}`),this.tensorManager.releaseTensorId(a)}async ensureTensor(a,b,c,d,e){let f=bd.get(c);if(!f)throw Error(`Unsupported ONNX data type: ${c}`);return this.tensorManager.ensureTensor(a??this.currentSessionId,b,f,d,e)}async createTemporaryTensor(a,b,c){aW("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${b}, shape: ${c}}`);let d=bd.get(b);if(!d)throw Error(`Unsupported ONNX data type: ${b}`);let e=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(a,e,d,c,!1);let f=this.temporarySessionTensorIds.get(a);return f?f.push(e):this.temporarySessionTensorIds.set(a,[e]),e}uploadTensor(a,b){if(!aC().shouldTransferToMLTensor)throw Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");aW("verbose",()=>`[WebNN] uploadTensor {tensorId: ${a}, data: ${b.byteLength}}`),this.tensorManager.upload(a,b)}async downloadTensor(a,b){return this.tensorManager.download(a,b)}createMLTensorDownloader(a,b){return async()=>{let c=await this.tensorManager.download(a);return a2(c,b)}}registerMLTensor(a,b,c,d){let e=bd.get(c);if(!e)throw Error(`Unsupported ONNX data type: ${c}`);let f=this.tensorManager.registerTensor(a,b,e,d);return aW("verbose",()=>`[WebNN] registerMLTensor {tensor: ${b}, dataType: ${e}, dimensions: ${d}} -> {tensorId: ${f}}`),f}registerGraphInput(a){this.temporaryGraphInputs.push(a)}registerGraphOutput(a){this.temporaryGraphOutputs.push(a)}isGraphInput(a,b){let c=this.sessionGraphInputs.get(a);return!!c&&c.includes(b)}isGraphOutput(a,b){let c=this.sessionGraphOutputs.get(a);return!!c&&c.includes(b)}isGraphInputOutputTypeSupported(a,b,c=!0){let d=bd.get(aJ(b)),e=this.mlOpSupportLimitsBySessionId.get(a);return!(typeof d>"u")&&(c?!!e?.input.dataTypes.includes(d):!!e?.output.dataTypes.includes(d))}flush(){}}}),fy=P(()=>{}),fz=P(()=>{ft(),fy(),bf=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[0xc00000,10],[0x1000000,10],[0x1900000,15],[0x2000000,22],[0x2a30000,2],[0x3840000,6],[0x4000000,6],[0x8000000,6],[0xa000000,6]]),bg=[],bh=a=>16*Math.ceil(Number(a)/16),bi=1,bj=()=>bi++,bk=async(a,b,c,d)=>{let e=bh(c),f=a.device.createBuffer({size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let g=a.getCommandEncoder();a.endComputePass(),g.copyBufferToBuffer(b,0,f,0,e),a.flush(),await f.mapAsync(GPUMapMode.READ);let h=f.getMappedRange();if(!d)return new Uint8Array(h.slice(0,c));{let a=d();return a.set(new Uint8Array(h,0,c)),a}}finally{f.destroy()}},bl=class{constructor(a){for(let[b]of(this.backend=a,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map,bf))bg.push(b),this.freeBuffers.set(b,[]),this.freeUniformBuffers.set(b,[]);this.sessionCount=0}upload(a,b){let c=b.buffer,d=b.byteOffset,e=b.byteLength,f=bh(e),g=this.storageCache.get(a);if(!g)throw Error("gpu data for uploading does not exist");if(Number(g.originalSize)!==e)throw Error(`inconsistent data size. gpu data size=${g.originalSize}, data size=${e}`);if(f===e&&d%4==0)this.backend.device.queue.writeBuffer(g.gpuData.buffer,0,c,d,e);else{let a=new Uint8Array(f);a.set(b),this.backend.device.queue.writeBuffer(g.gpuData.buffer,0,a,0,f)}aW("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${a})`)}memcpy(a,b){let c=this.storageCache.get(a);if(!c)throw Error("source gpu data for memcpy does not exist");let d=this.storageCache.get(b);if(!d)throw Error("destination gpu data for memcpy does not exist");if(c.originalSize!==d.originalSize)throw Error("inconsistent source and destination gpu data size");let e=bh(c.originalSize),f=this.backend.getCommandEncoder();this.backend.endComputePass(),f.copyBufferToBuffer(c.gpuData.buffer,0,d.gpuData.buffer,0,e)}registerExternalBuffer(a,b,c){let d;if(c){if(d=c[0],a===c[1])return aW("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${b}) => id=${d}, buffer is the same, skip.`),d;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else d=bj();return this.storageCache.set(d,{gpuData:{id:d,type:0,buffer:a},originalSize:b}),aW("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${b}) => id=${d}, registered.`),d}unregisterExternalBuffer(a){void 0!==a&&(this.storageCache.delete(a),aW("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${a}`))}create(a,b=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let c=(a=>{for(let b=0;b<bg.length;b++){let c=bg[b];if(a<=c)return c}return 16*Math.ceil(a/16)})(a),d,e=(b&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,f=(b&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(e||f){let a=(e?this.freeBuffers:this.freeUniformBuffers).get(c);d=a&&a.length>0?a.pop():this.backend.device.createBuffer({size:c,usage:b})}else d=this.backend.device.createBuffer({size:c,usage:b});let g={id:bj(),type:0,buffer:d};return this.storageCache.set(g.id,{gpuData:g,originalSize:Number(a)}),aW("verbose",()=>`[WebGPU] GpuDataManager.create(size=${a}) => id=${g.id}`),g}get(a){return this.storageCache.get(a)?.gpuData}release(a){let b="bigint"==typeof a?Number(a):a,c=this.storageCache.get(b);if(!c){if(0===this.storageCache.size)return 0;throw Error("releasing data does not exist")}return aW("verbose",()=>`[WebGPU] GpuDataManager.release(id=${b}), gpuDataId=${c.gpuData.id}`),this.storageCache.delete(b),this.buffersPending.push(c.gpuData.buffer),c.originalSize}async download(a,b){let c=this.storageCache.get(Number(a));if(!c)throw Error("data does not exist");await bk(this.backend,c.gpuData.buffer,c.originalSize,b)}refreshPendingBuffers(){if(0!==this.buffersPending.length)if("default"===this.backend.sessionStatus){for(let a of this.buffersPending){let b=bf.get(a.size);if((a.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let c=this.freeBuffers.get(a.size)||[];void 0===b||c.length>=b?a.destroy():c.push(a)}else if((a.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let c=this.freeUniformBuffers.get(a.size)||[];void 0===b||c.length>=b?a.destroy():c.push(a)}else a.destroy()}this.buffersPending=[]}else{let a=this.capturedPendingBuffers.get(this.backend.currentSessionId);for(let b of(a||(a=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,a)),this.buffersPending))a.push(b);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(a=>{a.forEach(a=>{a.destroy()})}),this.freeUniformBuffers.forEach(a=>{a.forEach(a=>{a.destroy()})}),this.storageCache.forEach(a=>{a.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(a=>{a.forEach(a=>{a.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(a){let b=this.capturedPendingBuffers.get(a);b&&(b.forEach(a=>{a.destroy()}),this.capturedPendingBuffers.delete(a)),this.sessionCount-=1,0===this.sessionCount&&(aW("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(a=>{a.gpuData.buffer.destroy()}),this.storageCache=new Map)}},bm=(...a)=>new bl(...a)}),fA=P(()=>{bn=class{constructor(a){Object.assign(this,a)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(a=>`${this[a]}`).join(";")),this.key}},bo=a=>new bn(a)}),fB=P(()=>{fr(),fu(),bp=64,bq=(a,b)=>{if(3===b)throw Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(a)){case 10:return b>1?`vec${b}<f16>`:"f16";case 1:return b>1?`vec${b}<f32>`:"f32";case 6:return b>1?`vec${b}<i32>`:"i32";case 12:return b>1?`vec${b}<u32>`:"u32";case 7:if(b>1)throw Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(b>1)throw Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(4!==b)throw Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw Error(`Unknown data type: ${a}`)}},br=(a,b=1)=>{let c=bq(a,b);return"string"==typeof c?c:c[0]},bs=(a,b=1)=>{let c=bq(a,b);return"string"==typeof c?c:c[1]},bt=(...a)=>{let b=[];return a.forEach(a=>{0!==a.length&&b.push({type:12,data:a},{type:12,data:aZ.computeStrides(a)})}),b},bu=a=>a%4==0?4:a%2==0?2:1,bv=(a="f32",b,c="0")=>b&&1!==b?`vec${b}<${a}>(${c})`:`${a}(${c})`,bw=(a,b,c)=>"f32"===a?c:1===b?`f32(${c})`:`vec${b}<f32>(${c})`,bx=(a,b)=>4===b?`(${a}.x + ${a}.y + ${a}.z + ${a}.w)`:2===b?`(${a}.x + ${a}.y)`:3===b?`(${a}.x + ${a}.y + ${a}.z)`:a,by=(a,b,c,d)=>a.startsWith("uniforms.")&&c>4?"string"==typeof b?"f16"===d?`${a}[(${b}) / 8][(${b}) % 8 / 4][(${b}) % 8 % 4]`:`${a}[(${b}) / 4][(${b}) % 4]`:"f16"===d?`${a}[${Math.floor(b/8)}][${Math.floor(b%8/4)}][${b%8%4}]`:`${a}[${Math.floor(b/4)}][${b%4}]`:c>1?`${a}[${b}]`:a,bz=(a,b,c,d,e)=>{let f,g,h,i,j="number"==typeof c,k=j?c:c.length,l=[...Array(k).keys()],m=k<2?"u32":k<=4?`vec${k}<u32>`:`array<u32, ${k}>`,n=bq(b,e),o="string"==typeof n?n:n[1],p={indices:m,value:o,storage:"string"==typeof n?n:n[0],tensor:b},q=a=>"string"==typeof a?a:`${a}u`,r={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},s=j?"uniforms.":"",t=`${s}${a}_shape`,u=`${s}${a}_strides`,v="";for(let a=0;a<k-1;a++)v+=`
    let dim${a} = current / ${by(u,a,k)};
    let rest${a} = current % ${by(u,a,k)};
    indices[${a}] = dim${a};
    current = rest${a};
    `;v+=`indices[${k-1}] = current;`;let w=k<2?"":`
  fn o2i_${a}(offset: u32) -> ${p.indices} {
    var indices: ${p.indices};
    var current = offset;
    ${v}
    return indices;
  }`,x=[];if(k>=2)for(let a=k-1;a>=0;a--)x.push(`${by(u,a,k)} * (indices[${a}])`);let y=k<2?"":`
  fn i2o_${a}(indices: ${p.indices}) -> u32 {
    return ${x.join("+")};
  }`,z=(...a)=>0===k?"0u":`${p.indices}(${a.map(q).join(",")})`,A=(a,b)=>k<2?`${a}`:`${by(a,b,k)}`,B={},C=(b,c)=>(()=>{if(p.storage===p.value)return`${a}[${b}]=${c};`;if("vec2<u32>"===p.storage&&"i32"===p.value)return`${a}[${b}]=vec2<u32>(u32(${c}), select(0u, 0xFFFFFFFFu, ${c} < 0));`;if("vec2<u32>"===p.storage&&"u32"===p.value)return`${a}[${b}]=vec2<u32>(u32(${c}), 0u);`;if("u32"===p.storage&&"vec4<bool>"===p.value)return`${a}[${b}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${c}));`;throw Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),D=b=>(()=>{if(p.storage===p.value)return`${a}[${b}]`;if("vec2<u32>"===p.storage&&"i32"===p.value)return`i32(${a}[${b}].x)`;if("vec2<u32>"===p.storage&&"u32"===p.value)return`u32(${a}[${b}].x)`;if("u32"===p.storage&&"vec4<bool>"===p.value)return`vec4<bool>(bool(${a}[${b}] & 0xFFu), bool(${a}[${b}] & 0xFF00u), bool(${a}[${b}] & 0xFF0000u), bool(${a}[${b}] & 0xFF000000u))`;throw Error(`not supported combination of storage type ${p.storage} and value type ${p.value} yet`)})(),E=k<2?"":`
  fn get_${a}ByIndices(indices: ${p.indices}) -> ${o} {
    return ${D(`i2o_${a}(indices)`)};
  }`,F=k<2?"":(f=l.map(a=>`d${a}: u32`).join(", "),g=l.map(a=>`d${a}`).join(", "),`
  fn get_${a}(${f}) -> ${o} {
    return get_${a}ByIndices(${z(g)});
  }`),G=k<2?"":`
  fn set_${a}ByIndices(indices: ${p.indices}, value: ${o}) {
    ${C(`i2o_${a}(indices)`,"value")}
  }`,H=k<2?"":(h=l.map(a=>`d${a}: u32`).join(", "),i=l.map(a=>`d${a}`).join(", "),`
  fn set_${a}(${h}, value: ${o}) {
    set_${a}ByIndices(${z(i)}, value);
  }`);return{impl:()=>{let a=[],b=!1;return r.offsetToIndices&&(a.push(w),b=!0),r.indicesToOffset&&(a.push(y),b=!0),r.broadcastedIndicesToOffset&&(Object.values(B).forEach(b=>a.push(b)),b=!0),r.set&&(a.push(H),b=!0),r.setByIndices&&(a.push(G),b=!0),r.get&&(a.push(F),b=!0),r.getByIndices&&(a.push(E),b=!0),!j&&b&&a.unshift(`const ${t} = ${p.indices}(${c.join(",")});`,`const ${u} = ${p.indices}(${aZ.computeStrides(c).join(",")});`),a.join(`
`)},type:p,offsetToIndices:b=>(r.offsetToIndices=!0,k<2?b:`o2i_${a}(${b})`),indicesToOffset:b=>(r.indicesToOffset=!0,k<2?b:`i2o_${a}(${b})`),broadcastedIndicesToOffset:(b,c)=>{r.broadcastedIndicesToOffset=!0;let d=`${c.name}broadcastedIndicesTo${a}Offset`;if(d in B)return`${d}(${b})`;let e=[];for(let a=k-1;a>=0;a--){let b=c.indicesGet("outputIndices",a+c.rank-k);e.push(`${A(u,a)} * (${b} % ${A(t,a)})`)}return B[d]=`fn ${d}(outputIndices: ${c.type.indices}) -> u32 {
             return ${e.length>0?e.join("+"):"0u"};
           }`,`${d}(${b})`},indices:z,indicesGet:A,indicesSet:(a,b,c)=>k<2?`${a}=${c};`:`${by(a,b,k)}=${c};`,set:(...b)=>{if(b.length!==k+1)throw Error(`indices length must be ${k}`);let c=b[k];if("string"!=typeof c)throw Error("value must be string");let d=b.slice(0,k).map(q).join(",");return 0===k?C("0u",c):1===k?C(d[0],c):(r.set=!0,r.setByIndices=!0,r.indicesToOffset=!0,`set_${a}(${d}, ${c})`)},setByOffset:C,setByIndices:(b,c)=>k<2?C(b,c):(r.setByIndices=!0,r.indicesToOffset=!0,`set_${a}ByIndices(${b}, ${c});`),get:(...b)=>{if(b.length!==k)throw Error(`indices length must be ${k}`);let c=b.map(q).join(",");return 0===k?D("0u"):1===k?D(c[0]):(r.get=!0,r.getByIndices=!0,r.indicesToOffset=!0,`get_${a}(${c})`)},getByOffset:D,getByIndices:b=>k<2?D(b):(r.getByIndices=!0,r.indicesToOffset=!0,`get_${a}ByIndices(${b})`),usage:d,name:a,strides:u,shape:t,rank:k}},bA=(a,b,c,d=1)=>bz(a,b,c,"input",d),bB=(a,b,c,d=1)=>bz(a,b,c,"output",d),bC=(a,b,c)=>bz(a,b,c,"atomicOutput",1),bD=(a,b,c,d=1)=>bz(a,b,c,"internal",d),bE=class{constructor(a,b){this.normalizedDispatchGroup=a,this.limits=b,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(a){return`if (global_idx >= ${"number"==typeof a?`${a}u`:a}) { return; }`}mainStart(a=bp){let b="number"==typeof a?a:a[0],c="number"==typeof a?1:a[1],d="number"==typeof a?1:a[2];if(b>this.limits.maxComputeWorkgroupSizeX||c>this.limits.maxComputeWorkgroupSizeY||d>this.limits.maxComputeWorkgroupSizeZ)throw Error(`workgroup size [${b}, ${c}, ${d}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(b*c*d>this.limits.maxComputeInvocationsPerWorkgroup)throw Error(`workgroup size [${b}, ${c}, ${d}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let e=1===this.normalizedDispatchGroup[1]&&1===this.normalizedDispatchGroup[2],f=e?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,g=e?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${b*c*d}u + local_idx;`;return`@compute @workgroup_size(${b}, ${c}, ${d})
  fn main(${f}) {
    ${g}
  `}appendVariableUniforms(a){0!==a.rank&&(a.shape.startsWith("uniforms.")&&this.uniforms.push({name:a.shape.replace("uniforms.",""),type:"u32",length:a.rank}),a.strides.startsWith("uniforms.")&&this.uniforms.push({name:a.strides.replace("uniforms.",""),type:"u32",length:a.rank}))}declareVariable(a,b){if("internal"===a.usage)throw Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(a),this.appendVariableUniforms(a);let c="input"===a.usage?"read":"read_write",d="atomicOutput"===a.usage?"atomic<i32>":a.type.storage;return`@group(0) @binding(${b}) var<storage, ${c}> ${a.name}: array<${d}>;`}declareVariables(...a){return a.map(a=>this.declareVariable(a,this.variableIndex++)).join(`
`)}registerInternalVariable(a){if("internal"!==a.usage)throw Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(a),this.appendVariableUniforms(a)}registerInternalVariables(...a){return a.forEach(a=>this.registerInternalVariable(a)),this}registerUniform(a,b,c=1){return this.uniforms.push({name:a,type:b,length:c}),this}registerUniforms(a){return this.uniforms=this.uniforms.concat(a),this}uniformDeclaration(){if(0===this.uniforms.length)return"";let a=[];for(let{name:b,type:c,length:d}of this.uniforms)if(d&&d>4)"f16"===c?a.push(`@align(16) ${b}:array<mat2x4<${c}>, ${Math.ceil(d/8)}>`):a.push(`${b}:array<vec4<${c}>, ${Math.ceil(d/4)}>`);else{let e=null==d||1===d?c:`vec${d}<${c}>`;a.push(`${b}:${e}`)}return`
      struct Uniforms { ${a.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(a=>a.impl()).join(`
`)+this.internalVariables.map(a=>a.impl()).join(`
`)}get variablesInfo(){if(0!==this.uniforms.length)return this.uniforms.map(a=>[[12,10,1,6][["u32","f16","f32","i32"].indexOf(a.type)],a.length??1])}},bF=(a,b)=>new bE(a,b)}),fC=P(()=>{fr(),fu(),fA(),fB(),bG=(a,b)=>0!==b.length?b:[...Array(a).keys()].reverse(),bH=(a,b)=>{let c,d,e=a.dataType,f=a.dims.length,g=bG(f,b),h=(c=a.dims,d=g,aZ.sortBasedOnPerm(c,bG(c.length,d))),i=a.dims,j=h;if(f<2||((a,b)=>{let c=0;for(let d=0;d<a.length;++d)if(1!==b[a[d]]){if(a[d]<c)return!1;c=a[d]}return!0})(g,a.dims))return{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=aZ.size(h);return{outputs:[{dims:h,dataType:a.dataType}],dispatchGroup:{x:Math.ceil(b/64/4)},programUniforms:[{type:12,data:Math.ceil(b/4)}]}},getShaderSource:a=>{let b=bA("input",e,i,4),c=bB("output",e,j,4);return`
  ${a.registerUniform("output_size","u32").declareVariables(b,c)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`}};let{newShape:k,newPerm:l}=((a,b)=>{let c=[],d=[];for(let e=0;e<a.length;++e)1!==a[e]&&c.push(a[e]),1!==a[b[e]]&&d.push(b[e]);return{newShape:c,newPerm:d}})(a.dims,g),m=aZ.areEqual(l,[2,3,1]),n=aZ.areEqual(l,[3,1,2]);return 2===k.length||m||n?(j=[(i=m?[k[0],k[1]*k[2]]:n?[k[0]*k[1],k[2]]:k)[1],i[0]],{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=aZ.size(h);return{outputs:[{dims:h,dataType:a.dataType}],dispatchGroup:{x:Math.ceil(j[1]/16),y:Math.ceil(j[0]/16)},programUniforms:[{type:12,data:b},...bt(i,j)]}},getShaderSource:a=>{let b=bA("a",e,i.length),c=bB("output",e,j.length);return`
  ${a.registerUniform("output_size","u32").declareVariables(b,c)}
  var<workgroup> tile : array<array<${c.type.value}, 17>, 16>;
  ${a.mainStart([16,16,1])}
    let stride = (uniforms.output_shape[1] - 1) / 16 + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * 16u + local_id.x;
    let input_row = workgroup_id_x * 16u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${b.getByIndices(`${b.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * 16u + local_id.x;
    let output_row = workgroup_id_y * 16u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${c.setByIndices(`${c.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`}}):{name:"Transpose",shaderCache:{hint:`${b}`,inputDependencies:["rank"]},getRunData:()=>{let b=aZ.size(h);return{outputs:[{dims:h,dataType:a.dataType}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:[{type:12,data:b},...bt(i,j)]}},getShaderSource:a=>{let b=bA("a",e,i.length),c=bB("output",e,j.length);return`
  ${a.registerUniform("output_size","u32").declareVariables(b,c)}

  ${((a,b,c,d)=>{let e=`fn perm(i: ${d.type.indices}) -> ${c.type.indices} {
    var a: ${c.type.indices};`;for(let c=0;c<b;++c)e+=`a[${a[c]}]=i[${c}];`;return e+"return a;}"})(g,f,b,c)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${c.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${c.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`}}},bI=(a,b)=>{((a,b)=>{if(!a||1!==a.length)throw Error("Transpose requires 1 input.");if(0!==b.length&&b.length!==a[0].dims.length)throw Error(`perm size ${b.length} does not match input rank ${a[0].dims.length}`)})(a.inputs,b.perm),a.compute(bH(a.inputs[0],b.perm))},bJ=a=>bo({perm:a.perm})}),fD=P(()=>{fr(),fu(),fB(),fE(),fC(),bK={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},bL={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},bM={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},bN={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},bO=(a,b,c,d)=>{var e,f,g,h,i,j,k;let l,m,n,o,p,q,r,s=1===a.inputs.length?c:b0(a.inputs,c),t=s.axes;0!==t.length||s.noopWithEmptyAxes||(t=a.inputs[0].dims.map((a,b)=>b));let u=aZ.normalizeAxes(t,a.inputs[0].dims.length),v=u,w=a.inputs[0],x=((a,b)=>{let c=[];if(!((a,b)=>{for(let c=0;c<a.length;++c)if(a[a.length-c-1]!==b-1-c)return!1;return!0})(a,b)){for(let d=0;d<b;++d)-1===a.indexOf(d)&&c.push(d);a.forEach(a=>c.push(a))}return c})(v,a.inputs[0].dims.length);x.length>0&&(w=a.compute(bH(a.inputs[0],x),{inputs:[0],outputs:[-1]})[0],v=((a,b)=>{let c=[];for(let d=b-a;d<b;++d)c.push(d);return c})(v.length,w.dims.length));let[y,z]=((a,b)=>{let c=[],d=a.length;for(let e=0;e<d;e++)-1===b.indexOf(e)&&c.push(a[e]);return[c,b.map(b=>a[b])]})(w.dims,v),A=y;s.keepDims&&(A=((a,b)=>{let c=a.length+b.length,d=[],e=0;for(let f=0;f<c;f++)-1===b.indexOf(f)?d.push(a[e++]):d.push(1);return d})(y,u)),a.compute((e=b,f=s.cacheKey,g=[w],h=d,i=a.inputs[0].dataType,j=A,k=z,l=g[0].dims,m=aZ.size(j),n=aZ.size(k),o=bA("_A",g[0].dataType,l),p=bB("output",i,j),q=64,1===m&&(q=256),r=`
          var<workgroup> aBestValues : array<f32, ${q}>;
       `,{name:e,shaderCache:{hint:`${f};${q}`,inputDependencies:["type"]},getShaderSource:a=>`
        ${a.registerUniform("reduceSize","u32").declareVariables(o,p)}
        ${r}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${a.mainStart(q)}

          let outputIndex = global_idx / ${q};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${bM[h]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${q}) {
           let candidate = f32(${o.getByOffset("offset + k")});
           bestValue = ${bK[h]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${q}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${bL[h]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${p.setByOffset("outputIndex",`${"mean"===h?`${p.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${p.type.storage}(${bN[h]})`}`)};
         }
        }`,getRunData:()=>({outputs:[{dims:j,dataType:i}],dispatchGroup:{x:m},programUniforms:[{type:12,data:n}]})}),{inputs:[w]})},bP=(a,b)=>{bO(a,"ReduceMeanShared",b,"mean")},bQ=(a,b)=>{bO(a,"ReduceL1Shared",b,"l1")},bR=(a,b)=>{bO(a,"ReduceL2Shared",b,"l2")},bS=(a,b)=>{bO(a,"ReduceLogSumExpShared",b,"logSumExp")},bT=(a,b)=>{bO(a,"ReduceMaxShared",b,"max")},bU=(a,b)=>{bO(a,"ReduceMinShared",b,"min")},bV=(a,b)=>{bO(a,"ReduceProdShared",b,"prod")},bW=(a,b)=>{bO(a,"ReduceSumShared",b,"sum")},bX=(a,b)=>{bO(a,"ReduceSumSquareShared",b,"sumSquare")},bY=(a,b)=>{bO(a,"ReduceLogSumShared",b,"logSum")}}),fE=P(()=>{fr(),fu(),fA(),fB(),fD(),bZ=a=>{if(!a||0===a.length||a.length>2)throw Error("Reduce op requires 1 or 2 inputs.");if(2===a.length&&1!==a[1].dims.length)throw Error("Invalid axes input dims.")},b$=a=>["","",`var value = ${a.getByIndices("input_indices")};`,""],b_=(a,b,c,d,e,f,g=!1,h=!1)=>{let i=[],j=c[0].dims,k=j.length,l=aZ.normalizeAxes(e,k),m=!h&&0===l.length;j.forEach((a,b)=>{m||l.indexOf(b)>=0?g&&i.push(1):i.push(a)});let n=i.length,o=aZ.size(i);return{name:a,shaderCache:b,getShaderSource:a=>{let b=[],e=bA("_A",c[0].dataType,k),h=bB("output",f,n),i=d(e,h,l),o=i[2];for(let a=0,c=0;a<k;a++)m||l.indexOf(a)>=0?(g&&c++,o=`for(var j${a}: u32 = 0; j${a} < ${j[a]}; j${a}++) {
                  ${i[2].includes("last_index")?`let last_index = j${a};`:""}
                  ${e.indicesSet("input_indices",a,`j${a}`)}
                  ${o}
                }`):(b.push(`${e.indicesSet("input_indices",a,h.indicesGet("output_indices",c))};`),c++);return`

        ${a.registerUniform("output_size","u32").declareVariables(e,h)}

        ${a.mainStart()}
          ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${e.type.indices};
          let output_indices = ${h.offsetToIndices("global_idx")};

          ${b.join(`
`)}
          ${i[0]}       // init ops for reduce max/min
          ${i[1]}
          ${o}
          ${i[3]}
          ${4===i.length?h.setByOffset("global_idx","value"):i.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:i,dataType:f}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:[{type:12,data:o},...bt(j,i)]})}},b0=(a,b)=>{let c=[];return a[1].dims[0]>0&&a[1].getBigInt64Array().forEach(a=>c.push(Number(a))),bo({axes:c,keepDims:b.keepDims,noopWithEmptyAxes:b.noopWithEmptyAxes})},b1=(a,b,c,d)=>{let e=a.inputs,f=1===e.length?c:b0(e,c);a.compute(b_(b,{hint:f.cacheKey,inputDependencies:["rank"]},[e[0]],f.noopWithEmptyAxes&&0===f.axes.length?b$:d,f.axes,e[0].dataType,f.keepDims,f.noopWithEmptyAxes),{inputs:[0]})},b2=(a,b,c)=>{if(0===b.length)return c;let d=1,e=1;for(let c=0;c<b.length;c++)-1===b.indexOf(c)?d*=a[c]:e*=a[c];return e<32&&d>1024},b3=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceMean",d,(a,b,d)=>{let e=1;for(let b=0;b<a.rank;b++)(d.indexOf(b)>=0||0===d.length)&&(e*=c.inputs[0].dims[b]);return["var sum = f32(0);","",`sum += f32(${a.getByIndices("input_indices")});`,`let value = ${b.type.value}(sum / ${e});`]})):bP(a,b)},b4=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceL1",d,(a,b)=>[`var value = ${b.type.storage}(0);`,"",`value += abs(${a.getByIndices("input_indices")});`,""])):bQ(a,b)},b5=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceL2",d,(a,b)=>[`var t = ${b.type.value}(0); var value = ${b.type.value}(0);`,"",`t = ${a.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])):bR(a,b)},b6=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceLogSumExp",d,(a,b)=>[`var value = ${b.type.storage}(0);`,"",`value += exp(${a.getByIndices("input_indices")});`,"value = log(value);"])):bS(a,b)},b7=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceMax",d,(a,b,c)=>{let d=[];for(let b=0;b<a.rank;b++)(c.indexOf(b)>=0||0===c.length)&&d.push(a.indicesSet("input_indices",b,0));return[`${d.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};`,`value = max(value, ${a.getByIndices("input_indices")});`,""]})):bT(a,b)},b8=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceMin",d,(a,b,c)=>{let d=[];for(let b=0;b<a.rank;b++)(c.indexOf(b)>=0||0===c.length)&&d.push(`input_indices[${b}] = 0;`);return[`${d.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};`,`value = min(value, ${a.getByIndices("input_indices")});`,""]})):bU(a,b)},b9=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceProd",d,(a,b)=>[`var value = ${b.type.storage}(1);`,"",`value *= ${a.getByIndices("input_indices")};`,""])):bV(a,b)},ca=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceSum",d,(a,b)=>[`var value = ${b.type.storage}(0);`,"",`value += ${a.getByIndices("input_indices")};`,""])):bW(a,b)},cb=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceSumSquare",d,(a,b)=>[`var t = ${b.type.value}(0); var value = ${b.type.value}(0);`,"",`t = ${a.getByIndices("input_indices")}; value += t * t;`,""])):bX(a,b)},cc=(a,b)=>{var c,d;b2(a.inputs[0].dims,b.axes,b.noopWithEmptyAxes)?(c=a,d=b,bZ(c.inputs),b1(c,"ReduceLogSum",d,(a,b)=>[`var value = ${b.type.storage}(0);`,"",`value += ${a.getByIndices("input_indices")};`,"value = log(value);"])):bY(a,b)}}),fF=P(()=>{fr(),fA(),fE(),cd=a=>{if(!a||0===a.length||a.length>2)throw Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(1!==a[0].dataType)throw Error("Invalid input type.")},ce=(a,b)=>{cd(a.inputs),a.compute(b_("ArgMin",{hint:b.cacheKey,inputDependencies:["rank"]},[a.inputs[0]],(a,c,d)=>{let e=[];for(let b=0;b<a.rank;b++)(d.indexOf(b)>=0||0===d.length)&&e.push(`input_indices[${b}] = 0;`);return[`${e.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${b.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",c.setByOffset("global_idx","best_index")]},[b.axis],7,b.keepDims),{inputs:[0]})},cf=(a,b)=>{cd(a.inputs),a.compute(b_("argMax",{hint:b.cacheKey,inputDependencies:["rank"]},[a.inputs[0]],(a,c,d)=>{let e=[];for(let b=0;b<a.rank;b++)(d.indexOf(b)>=0||0===d.length)&&e.push(`input_indices[${b}] = 0;`);return[`${e.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${b.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",c.setByOffset("global_idx","best_index")]},[b.axis],7,b.keepDims),{inputs:[0]})},cg=a=>bo(a)}),fG=P(()=>{fr(),fu(),fy(),fB(),ch=(a,b,c)=>b&&a?`
      let total_sequence_length_input = u32(${b.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${a?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${c?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,ci=(a,b,c,d,e,f,g,h,i,j,k,l)=>{var m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K;let L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,$,_,aa,ab,ac,ad,ae,af,ag,ah,ai,aj,ak,al,am,an,ao,ap,aq=Math.min(a.outputCount,1+ +!!g+ +!!h),ar=aq>1?g:void 0,as=aq>1?h:void 0,at=aq>1?j.pastSequenceLength:0,au=at+j.kvSequenceLength,av=i&&aZ.size(i.dims)>0?i:void 0,aw=[b,c];ar&&aZ.size(ar.dims)>0&&aw.push(ar),av&&aw.push(av),k&&aw.push(k),l&&aw.push(l);let ax=a.compute((m=aq,n=b,o=c,p=ar,q=av,r=j,s=at,t=k,u=l,L=s+r.kvSequenceLength,M=[r.batchSize,r.numHeads,r.sequenceLength,L],N=m>1&&p,O=r.kvNumHeads?r.kvNumHeads:r.numHeads,P=N?[r.batchSize,O,L,r.headSize]:void 0,Q=r.nReps?r.nReps:1,R=0===r.scale?1/Math.sqrt(r.headSize):r.scale,S=bu(r.headSize),T=r.headSize/S,U={x:Math.ceil(L/12),y:Math.ceil(r.sequenceLength/12),z:r.batchSize*r.numHeads},V=[{type:12,data:r.sequenceLength},{type:12,data:T},{type:12,data:L},{type:12,data:r.numHeads},{type:12,data:r.headSize},{type:1,data:R},{type:12,data:s},{type:12,data:r.kvSequenceLength},{type:12,data:Q}],W=N&&p&&aZ.size(p.dims)>0,X=["type","type"],W&&X.push("type"),q&&X.push("type"),t&&X.push("type"),u&&X.push("type"),Y=[{dims:M,dataType:n.dataType,gpuDataType:0}],N&&Y.push({dims:P,dataType:n.dataType,gpuDataType:0}),{name:"AttentionProbs",shaderCache:{hint:`${S};${void 0!==q};${void 0!==p};${m}`,inputDependencies:X},getRunData:()=>({outputs:Y,dispatchGroup:U,programUniforms:V}),getShaderSource:a=>{let b=bA("q",n.dataType,n.dims,S),c=[b,bA("key",o.dataType,o.dims,S)];if(W){let a=bA("past_key",p.dataType,p.dims,S);c.push(a)}q&&c.push(bA("attention_bias",q.dataType,q.dims));let d=t?bA("seq_lens",t.dataType,t.dims):void 0;d&&c.push(d);let e=u?bA("total_sequence_length_input",u.dataType,u.dims):void 0;e&&c.push(e);let f=bB("output",n.dataType,M),g=[f];N&&g.push(bB("present_key",n.dataType,P,S));let h=bs(1,S);return`
  const TILE_SIZE = 12u;

  var<workgroup> tileQ: array<${b.type.storage}, 144>;
  var<workgroup> tileK: array<${b.type.storage}, 144>;
  ${a.registerUniforms([{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}]).declareVariables(...c,...g)}
  ${a.mainStart([12,12,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${1===Q?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${1===Q?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${ch(d,e,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${W&&N?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${N?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${h}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${W&&N?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${N?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${h}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(S){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw Error(`Unsupported components: ${S}`)}})()};
        output[outputIdx] = ${f.type.value} (sum * uniforms.alpha) + ${q?"attention_bias[outputIdx]":"0.0"};
    }
  }`}}),{inputs:aw,outputs:aq>1?[-1,1]:[-1]})[0];a.compute((v=ax,w=j.batchSize,x=j.numHeads,y=at,z=j.sequenceLength,A=au,B=k,C=l,Z=bu(B?1:A),$=64,(_=A/Z)<64&&($=32),aa=[{type:12,data:w},{type:12,data:x},{type:12,data:y},{type:12,data:z},{type:12,data:_},{type:12,data:Math.ceil(A/Z/$)}],ab=br(v.dataType,Z),ac=bs(1,Z),ad=["type"],B&&ad.push("type"),C&&ad.push("type"),{name:"AttentionProbsSoftmax",shaderCache:{hint:`${$};${ab};${Z}`,inputDependencies:ad},getShaderSource:a=>{let b=bB("x",v.dataType,v.dims,Z),c=[b],d=B?bA("seq_lens",B.dataType,B.dims):void 0;d&&c.push(d);let e=C?bA("total_sequence_length_input",C.dataType,C.dims):void 0;e&&c.push(e);let f=bs(v.dataType);return`
  var<workgroup> thread_max: array<f32, ${$}>;
  var<workgroup> thread_sum: array<f32, ${$}>;
  ${a.registerUniforms([{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}]).declareVariables(...c)}
  ${a.mainStart([$,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${ch(d,e,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${$}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${B?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${ac}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${ac}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(Z){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw Error(`Unsupported components: ${Z}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${$}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${ac}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${ac}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(Z){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw Error(`Unsupported components: ${Z}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${$}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${b.type.value}(${f}(1.0) / ${f}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${ac}(x[offset + i]);
        x[offset + i] = ${b.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${B?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${b.type.value}(${f}(0));
        }`:""};
  }`},getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:z,z:w*x},programUniforms:aa})}),{inputs:k&&l?[ax,k,l]:[ax],outputs:[]});let ay=[ax,d];as&&aZ.size(as.dims)>0&&ay.push(as),k&&ay.push(k),l&&ay.push(l),a.compute((D=aq,E=ax,F=d,G=as,H=j,I=at,J=k,K=l,ae=I+H.kvSequenceLength,af=H.nReps?H.nReps:1,ag=H.vHiddenSize*af,ah=D>1&&G,ai=H.kvNumHeads?H.kvNumHeads:H.numHeads,aj=ah?[H.batchSize,ai,ae,H.headSize]:void 0,ak=[H.batchSize,H.sequenceLength,ag],al={x:Math.ceil(H.vHeadSize/12),y:Math.ceil(H.sequenceLength/12),z:H.batchSize*H.numHeads},am=[{type:12,data:H.sequenceLength},{type:12,data:ae},{type:12,data:H.vHeadSize},{type:12,data:H.numHeads},{type:12,data:H.headSize},{type:12,data:ag},{type:12,data:I},{type:12,data:H.kvSequenceLength},{type:12,data:af}],an=ah&&G&&aZ.size(G.dims)>0,ao=["type","type"],an&&ao.push("type"),J&&ao.push("type"),K&&ao.push("type"),ap=[{dims:ak,dataType:E.dataType,gpuDataType:0}],ah&&ap.push({dims:aj,dataType:E.dataType,gpuDataType:0}),{name:"AttentionScore",shaderCache:{hint:`${void 0!==G};${D}`,inputDependencies:ao},getRunData:()=>({outputs:ap,dispatchGroup:al,programUniforms:am}),getShaderSource:a=>{let b=bA("probs",E.dataType,E.dims),c=[b,bA("v",F.dataType,F.dims)];an&&c.push(bA("past_value",G.dataType,G.dims));let d=J?bA("seq_lens",J.dataType,J.dims):void 0;J&&c.push(d);let e=K?bA("total_sequence_length_input",K.dataType,K.dims):void 0;K&&c.push(e);let f=[bB("output",E.dataType,ak)];return ah&&f.push(bB("present_value",E.dataType,aj)),`
  const TILE_SIZE = 12u;
  var<workgroup> tileQ: array<${b.type.value}, 144>;
  var<workgroup> tileV: array<${b.type.value}, 144>;
  ${a.registerUniforms([{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}]).declareVariables(...c,...f)}
  ${a.mainStart([12,12,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${1===af?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${1===af?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${ch(d,e,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${an&&ah?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${ah?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${b.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${an&&ah?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${ah?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`}}),{inputs:ay,outputs:aq>1?[0,2]:[0]})},cj=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l=((a,b)=>{let c=a[0],d=a[1],e=a[2],f=a[3],g=a[4],h=a[5];if(g&&h)throw Error("Attention cannot have both past and attention_bias");if(3!==c.dims.length)throw Error('Input "input" must have 3 dimensions');let i=c.dims[0],j=c.dims[1],k=c.dims[2];if(1!==e.dims.length)throw Error('Input "bias" is expected to have 1 dimensions');if(2!==d.dims.length)throw Error('Input "weights" is expected to have 2 dimensions');if(d.dims[0]!==k)throw Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(e.dims[0]!==d.dims[1])throw Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let l=e.dims[0]/3,m=l,n=m;if(b.qkvHiddenSizes.length>0){if(3!==b.qkvHiddenSizes.length)throw Error("qkv_hidden_sizes attribute should have 3 elements");for(let a of b.qkvHiddenSizes)if(a%b.numHeads!=0)throw Error("qkv_hidden_sizes should be divisible by num_heads");l=b.qkvHiddenSizes[0],m=b.qkvHiddenSizes[1],n=b.qkvHiddenSizes[2]}if(l!==m)throw Error("qkv_hidden_sizes first element should be same as the second");if(e.dims[0]!==l+m+n)throw Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let o=0;if(g){if(m!==n)throw Error('Input "past" expect k_hidden_size == v_hidden_size');if(5!==g.dims.length)throw Error('Input "past" must have 5 dimensions');if(2!==g.dims[0])throw Error('Input "past" first dimension must be 2');if(g.dims[1]!==i)throw Error('Input "past" second dimension must be batch_size');if(g.dims[2]!==b.numHeads)throw Error('Input "past" third dimension must be num_heads');if(g.dims[4]!==m/b.numHeads)throw Error('Input "past" fifth dimension must be k_hidden_size / num_heads');b.pastPresentShareBuffer||(o=g.dims[3])}let p=j+o;if(f)throw Error("Mask not supported");if(g)throw Error("past is not supported");if(h){if(4!==h.dims.length)throw Error('Input "attention_bias" must have 4 dimensions');if(h.dims[0]!==i||h.dims[1]!==b.numHeads||h.dims[2]!==j||h.dims[3]!==p)throw Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:i,sequenceLength:j,pastSequenceLength:o,kvSequenceLength:j,totalSequenceLength:p,maxSequenceLength:-1,inputHiddenSize:k,hiddenSize:l,vHiddenSize:n,headSize:Math.floor(l/b.numHeads),vHeadSize:Math.floor(n/b.numHeads),numHeads:b.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:b.maskFilterValue,maskType:0,scale:b.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}})(a.inputs,b),[m,n,o]=(c=a,e=[(d=l).batchSize,d.numHeads,d.sequenceLength,d.headSize],f=d.sequenceLength,g=d.inputHiddenSize,h=d.headSize,i={x:Math.ceil(d.headSize/12),y:Math.ceil(d.sequenceLength/12),z:d.batchSize*d.numHeads},j=[c.inputs[0],c.inputs[1],c.inputs[2]],k=[{type:12,data:f},{type:12,data:g},{type:12,data:h},{type:12,data:d.numHeads},{type:12,data:d.headSize},{type:12,data:d.hiddenSize},{type:12,data:d.hiddenSize+d.hiddenSize+d.vHiddenSize}],c.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:e,dataType:c.inputs[0].dataType,gpuDataType:0},{dims:e,dataType:c.inputs[0].dataType,gpuDataType:0},{dims:e,dataType:c.inputs[0].dataType,gpuDataType:0}],dispatchGroup:i,programUniforms:k}),getShaderSource:a=>{let b=bB("output_q",j[0].dataType,e),c=bB("output_k",j[0].dataType,e),d=bB("output_v",j[0].dataType,e),f=bA("input",j[0].dataType,j[0].dims),g=bA("weight",j[1].dataType,j[1].dims),h=bA("bias",j[2].dataType,j[2].dims),i=f.type.storage;return`
  const TILE_SIZE = 12u;
  var<workgroup> tileInput: array<${i}, 144>;
  var<workgroup> tileWeightQ: array<${i}, 144>;
  var<workgroup> tileWeightK: array<${i}, 144>;
  var<workgroup> tileWeightV: array<${i}, 144>;
  ${a.registerUniforms([{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}]).declareVariables(f,g,h,b,c,d)}
  ${a.mainStart([12,12,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${i}(0);
    var valueK = ${i}(0);
    var valueV = ${i}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`}},{inputs:j,outputs:[-1,-1,-1]}));return ci(a,m,n,o,a.inputs[4],void 0,void 0,void 0,a.inputs[5],l)}}),fH=P(()=>{ai(),fr(),fu(),fA(),fB(),ck=(a,b)=>{let c,{inputs:d,outputCount:e}=a,f=(c={...b,outputCount:e},bo(c));if(k.webgpu.validateInputContent&&((a,b)=>{if(!a||5!==a.length)throw Error("BatchNormalization requires 5 inputs");let c=(a,b,c)=>{let d=b.length;if(d!==a.length)throw Error(`${c}: num dimensions != ${d}`);b.forEach((b,d)=>{if(b!==a[d])throw Error(`${c}: dim[${d}] do not match`)})};if(a[0].dims.length>1){let d="NHWC"===b.format?b.spatial?a[0].dims.slice(-1):a[0].dims.slice(-1).concat(a[0].dims.slice(1,a[0].dims.length-1)):a[0].dims.slice(1,b.spatial?2:void 0);c(a[1].dims,d,"Invalid input scale"),c(a[2].dims,d,"Invalid input B"),c(a[3].dims,d,"Invalid input mean"),c(a[4].dims,d,"Invalid input var")}else c(a[1].dims,[1],"Invalid input scale"),c(a[2].dims,[1],"Invalid input B"),c(a[3].dims,[1],"Invalid input mean"),c(a[4].dims,[1],"Invalid input var")})(d,f),b.trainingMode)throw Error("BatchNormalization trainingMode is not supported yet.");a.compute(((a,b)=>{let{epsilon:c,spatial:d,format:e}=b,f=a[0].dims,g=d?bu(f[f.length-1]):1,h="NHWC"===e&&f.length>1?g:1,i=aZ.size(f)/g,j=d?f.length:f,k=bA("x",a[0].dataType,a[0].dims,g),l=bA("scale",a[1].dataType,a[1].dims,h),m=bA("bias",a[2].dataType,a[2].dims,h),n=bA("inputMean",a[3].dataType,a[3].dims,h),o=bA("inputVar",a[4].dataType,a[4].dims,h),p=bB("y",a[0].dataType,j,g);return{name:"BatchNormalization",shaderCache:{hint:`${b.epsilon}_${b.format}_${d}_${g}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:a=>`
  const epsilon = ${c};
  ${a.registerUniform("outputSize","u32").declareVariables(k,l,m,n,o,p)}
  ${a.mainStart()}
  ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${p.offsetToIndices(`global_idx * ${g}`)};
    ${(()=>{let a="";if(d)a=`let cOffset = ${1===f.length?"0u":"NHWC"===e?`outputIndices[${f.length-1}] / ${g}`:"outputIndices[1]"};`;else if("NCHW"===e)a=`
            ${p.indicesSet("outputIndices","0","0")}
            let cOffset = ${p.indicesToOffset("outputIndices")};`;else{a=`var cIndices = ${l.type.indices}(0);
                       cIndices[0] = outputIndices[${f.length-1}];`;for(let b=1;b<l.rank;b++)a+=`cIndices[${b}] = outputIndices[${b}];`;a+=`let cOffset = ${l.indicesToOffset("cIndices")};`}return a})()}
    let scale = ${l.getByOffset("cOffset")};
    let bias = ${m.getByOffset("cOffset")};
    let inputMean = ${n.getByOffset("cOffset")};
    let inputVar = ${o.getByOffset("cOffset")};
    let x = ${k.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${p.setByOffset("global_idx","value")}
  }`,getRunData:()=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:d?[{type:12,data:i},...bt(f)]:[{type:12,data:i}]})}})(d,f))}}),fI=P(()=>{fu(),fB(),cl=a=>{var b;let c,d,e,f,g,h,i,j;(a=>{if(3!==a[0].dims.length)throw Error("input should have 3 dimensions");if(![320,640,1280].includes(a[0].dims[2]))throw Error("number of channels should be 320, 640 or 1280");if(1!==a[1].dims.length)throw Error("bias is expected to have 1 dimensions");if(a[0].dims[2]!==a[1].dims[0])throw Error("last dimension of input and bias are not the same")})(a.inputs),a.compute((c=(b=a.inputs)[0].dims,d=b[0].dims[2],e=aZ.size(c)/4,f=b[0].dataType,g=bA("input",f,c,4),h=bA("bias",f,[d],4),i=bA("residual",f,c,4),j=bB("output",f,c,4),{name:"BiasAdd",getRunData:()=>({outputs:[{dims:c,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(e/64)}}),getShaderSource:a=>`
  const channels = ${d}u / 4;
  ${a.declareVariables(g,h,i,j)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes(e)}
    let value = ${g.getByOffset("global_idx")}
      + ${h.getByOffset("global_idx % channels")} + ${i.getByOffset("global_idx")};
    ${j.setByOffset("global_idx","value")}
  }`}))}}),fJ=P(()=>{fr(),fu(),fA(),fB(),cm=(a,b,c,d,e,f=a.dataType,g,h)=>{let i=[{type:12,data:Math.ceil(aZ.size(a.dims)/4)}];return g&&i.push(...g),{name:b,shaderCache:{hint:e,inputDependencies:["type"]},getShaderSource:b=>{var e,g,i,j,k,l,m;let n,o,p,q,r;return e=b,g=aZ.size(a.dims),i=a.dataType,j=f,k=c,l=d,m=h,n=Math.ceil(g/4),o="",o="string"==typeof k?`${k}(a)`:k("a"),p=bA("inputData",i,[n],4),q=bB("outputData",j,[n],4),r=[{name:"vec_size",type:"u32"}],m&&r.push(...m),`
      ${e.registerUniforms(r).declareVariables(p,q)}

  ${l??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${p.getByOffset("global_idx")};
    ${q.setByOffset("global_idx",o)}
  }`},getRunData:b=>({outputs:[{dims:a.dims,dataType:f}],dispatchGroup:{x:Math.ceil(aZ.size(b[0].dims)/64/4)},programUniforms:i})}},cn=a=>{a.compute(cm(a.inputs[0],"Abs","abs"))},co=a=>{a.compute(cm(a.inputs[0],"Acos","acos"))},cp=a=>{a.compute(cm(a.inputs[0],"Acosh","acosh"))},cq=a=>{a.compute(cm(a.inputs[0],"Asin","asin"))},cr=a=>{a.compute(cm(a.inputs[0],"Asinh","asinh"))},cs=a=>{a.compute(cm(a.inputs[0],"Atan","atan"))},ct=a=>{a.compute(cm(a.inputs[0],"Atanh","atanh"))},cu=a=>bo(a),cv=(a,b)=>{let c;switch(b.to){case 10:c="vec4<f16>";break;case 1:c="vec4<f32>";break;case 12:c="vec4<u32>";break;case 6:c="vec4<i32>";break;case 9:c="vec4<bool>";break;default:throw RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${b.to}`)}a.compute(cm(a.inputs[0],"Cast",c,void 0,b.cacheKey,b.to))},cw=(a,b)=>{let c=b||(a=>{let b,c,d=a.length>=2&&0!==a[1].data,e=a.length>=3&&0!==a[2].data;switch(a[0].dataType){case 1:b=d?a[1].getFloat32Array()[0]:-34028234663852886e22,c=e?a[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:b=d?a[1].getUint16Array()[0]:64511,c=e?a[2].getUint16Array()[0]:31743;break;default:throw Error("Unsupport data type")}return bo({min:b,max:c})})(a.inputs),d=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"Clip",a=>`clamp(${a}, vec4<${d}>(uniforms.min), vec4<${d}>(uniforms.max))`,void 0,c.cacheKey,void 0,[{type:a.inputs[0].dataType,data:c.min},{type:a.inputs[0].dataType,data:c.max}],[{name:"min",type:d},{name:"max",type:d}]),{inputs:[0]})},cx=a=>{a.compute(cm(a.inputs[0],"Ceil","ceil"))},cy=a=>{a.compute(cm(a.inputs[0],"Cos","cos"))},cz=a=>{a.compute(cm(a.inputs[0],"Cosh","cosh"))},cA=a=>bo(a),cB=(a,b)=>{let c=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
  const elu_alpha_ = ${c}(${b.alpha});

  fn elu_f32(a: ${c}) -> ${c} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${c}>) -> vec4<${c}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,b.cacheKey))},cC=(a="f32")=>`
const r0: ${a} = 0.3275911;
const r1: ${a} = 0.254829592;
const r2: ${a} = -0.284496736;
const r3: ${a} = 1.421413741;
const r4: ${a} = -1.453152027;
const r5: ${a} = 1.061405429;

fn erf_vf32(v: vec4<${a}>) -> vec4<${a}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,cD=a=>{let b=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"Erf",a=>`erf_vf32(${a})`,cC(b)))},cE=a=>{a.compute(cm(a.inputs[0],"Exp","exp"))},cF=a=>{a.compute(cm(a.inputs[0],"Floor","floor"))},cG=a=>{let b=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"Gelu",a=>`0.5 * ${a} * (1.0 + erf_vf32(${a} * 0.7071067811865475))`,cC(b)))},cH=(a,b)=>{let c=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${c}>(0.0))`,`const leaky_relu_alpha_ = ${c}(${b.alpha});`,b.cacheKey))},cI=a=>{a.compute(cm(a.inputs[0],"Not",a=>`!${a}`))},cJ=a=>{a.compute(cm(a.inputs[0],"Neg",a=>`-${a}`))},cK=a=>{a.compute(cm(a.inputs[0],"Reciprocal",a=>`1.0/${a}`))},cL=a=>{let b=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"Relu",a=>`select(vec4<${b}>(0.0), ${a}, ${a} > vec4<${b}>(0.0))`))},cM=a=>{a.compute(cm(a.inputs[0],"Sigmoid",a=>`(1.0 / (1.0 + exp(-${a})))`))},cN=a=>bo(a),cO=(a,b)=>{let c=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"HardSigmoid",a=>`max(vec4<${c}>(0.0), min(vec4<${c}>(1.0), ${b.alpha} * ${a} + vec4<${c}>(${b.beta})))`,void 0,b.cacheKey))},cP=a=>{let b=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"HardSwish",a=>`${a} * max(vec4<${b}>(0.0), min(vec4<${b}>(1.0), vec4<${b}>(${b}(1.0 / 6.0)) * ${a} + vec4<${b}>(0.5)))`))},cQ=a=>{a.compute(cm(a.inputs[0],"Sin","sin"))},cR=a=>{a.compute(cm(a.inputs[0],"Sinh","sinh"))},cS=a=>{a.compute(cm(a.inputs[0],"Sqrt","sqrt"))},cT=a=>{a.compute(cm(a.inputs[0],"Tan","tan"))},cU=a=>`sign(${a}) * (1 - exp(-2 * abs(${a}))) / (1 + exp(-2 * abs(${a})))`,cV=a=>{a.compute(cm(a.inputs[0],"Tanh",cU))},cW=(a="f32")=>`
const fast_gelu_a: ${a} = 0.5;
const fast_gelu_b: ${a} = 0.7978845608028654;
const fast_gelu_c: ${a} = 0.035677408136300125;

fn tanh_v(v: vec4<${a}>) -> vec4<${a}> {
  return ${cU("v")};
}
`,cX=a=>`(fast_gelu_a + fast_gelu_a * tanh_v(${a} * (fast_gelu_c * ${a} * ${a} + fast_gelu_b))) * ${a}`,cY=a=>{let b=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"FastGelu",cX,cW(b),void 0,a.inputs[0].dataType))},cZ=(a,b)=>{let c=bs(a.inputs[0].dataType);return a.compute(cm(a.inputs[0],"ThresholdedRelu",a=>`select(vec4<${c}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${c}>(${b.alpha});`,b.cacheKey)),0},c$=a=>{a.compute(cm(a.inputs[0],"Log","log"))},c_=a=>`quick_gelu_impl(${a})`,c0=(a,b)=>{let c,d,e=bs(a.inputs[0].dataType);a.compute(cm(a.inputs[0],"QuickGelu",c_,(c=e,d=b.alpha,`
const alpha = vec4<${c}>(${d});
const one = ${c}(1.0);
const zero = ${c}(0.0);

fn quick_gelu_impl(x: vec4<${c}>) -> vec4<${c}> {
  let v = x *alpha;
  var x1 : vec4<${c}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`),b.cacheKey,a.inputs[0].dataType))}}),fK=P(()=>{fu(),fB(),fJ(),c1=a=>{var b;let c,d,e,f,g,h;(a=>{if(3!==a[0].dims.length)throw Error("input should have 3 dimensions");if(![2560,5120,10240].includes(a[0].dims[2]))throw Error("hidden state should be 2560, 5120 or 10240");if(1!==a[1].dims.length)throw Error("bias is expected to have 1 dimensions");if(a[0].dims[2]!==a[1].dims[0])throw Error("last dimension of input and bias are not the same")})(a.inputs),a.compute(((c=(b=a.inputs)[0].dims.slice())[2]=c[2]/2,d=bA("input",b[0].dataType,b[0].dims,4),e=bA("bias",b[0].dataType,[b[0].dims[2]],4),f=bB("output",b[0].dataType,c,4),g=aZ.size(c)/4,h=br(b[0].dataType),{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:c,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)}}),getShaderSource:a=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${b[0].dims[2]/4/2}u;

  ${a.declareVariables(d,e,f)}

  ${cC(h)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes(g)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${f.setByOffset("global_idx","valueLeft * geluRight")}
  }`}))}}),fL=P(()=>{fr(),fu(),fB(),c2=(a,b,c,d,e,f)=>{a.compute(((a,b,c,d,e,f,g=c.dataType)=>{let h=c.dims.map(Number),i=d.dims.map(Number),j=!aZ.areEqual(h,i),k=h,l=aZ.size(h),m=!1,n=!1,o=[j];if(j){let a=aY.calcShape(h,i,!1);if(!a)throw Error("Can't perform binary op on the given tensors");k=a.slice(),l=aZ.size(k);let b=1===aZ.size(h),c=1===aZ.size(i),d=h.length>0&&h[h.length-1]%4==0,e=i.length>0&&i[i.length-1]%4==0;o.push(b),o.push(c),o.push(d),o.push(e);let f=1;for(let a=1;a<k.length;a++){let b=h[h.length-a];if(b===i[i.length-a])f*=b;else break}f%4==0?(n=!0,m=!0):(b||c||d||e)&&(m=!0)}else m=!0;return o.push(m),{name:a,shaderCache:{hint:b+o.map(a=>a.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:a=>((a,b,c,d,e,f,g,h,i,j,k,l)=>{let m,n;"string"==typeof h?m=n=(a,b)=>`${h}((${a}),(${b}))`:"function"==typeof h?m=n=h:(m=h.scalar,n=h.vector);let o=bB("outputData",k,d.length,4),p=bA("aData",i,b.length,4),q=bA("bData",j,c.length,4),r;if(e)if(f){let a=1===aZ.size(b),d=1===aZ.size(c),e=b.length>0&&b[b.length-1]%4==0,f=c.length>0&&c[c.length-1]%4==0;r=a||d?o.setByOffset("global_idx",n(a?`${p.type.value}(${p.getByOffset("0")}.x)`:p.getByOffset("global_idx"),d?`${q.type.value}(${q.getByOffset("0")}.x)`:q.getByOffset("global_idx"))):`
            let outputIndices = ${o.offsetToIndices("global_idx * 4u")};
            let offsetA = ${p.broadcastedIndicesToOffset("outputIndices",o)};
            let offsetB = ${q.broadcastedIndicesToOffset("outputIndices",o)};
            ${o.setByOffset("global_idx",n(g||e?p.getByOffset("offsetA / 4u"):`${p.type.value}(${p.getByOffset("offsetA / 4u")}[offsetA % 4u])`,g||f?q.getByOffset("offsetB / 4u"):`${q.type.value}(${q.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else r=o.setByOffset("global_idx",n(p.getByOffset("global_idx"),q.getByOffset("global_idx")));else{if(!f)throw Error("no necessary to use scalar implementation for element-wise binary op implementation.");let a=(a,b,c="")=>{let d=`aData[indexA${b}][componentA${b}]`,e=`bData[indexB${b}][componentB${b}]`;return`
            let outputIndices${b} = ${o.offsetToIndices(`global_idx * 4u + ${b}u`)};
            let offsetA${b} = ${p.broadcastedIndicesToOffset(`outputIndices${b}`,o)};
            let offsetB${b} = ${q.broadcastedIndicesToOffset(`outputIndices${b}`,o)};
            let indexA${b} = offsetA${b} / 4u;
            let indexB${b} = offsetB${b} / 4u;
            let componentA${b} = offsetA${b} % 4u;
            let componentB${b} = offsetB${b} % 4u;
            ${a}[${b}] = ${c}(${m(d,e)});
          `};r=9===k?`
            var data = vec4<u32>(0);
            ${a("data",0,"u32")}
            ${a("data",1,"u32")}
            ${a("data",2,"u32")}
            ${a("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:`
            ${a("outputData[global_idx]",0)}
            ${a("outputData[global_idx]",1)}
            ${a("outputData[global_idx]",2)}
            ${a("outputData[global_idx]",3)}
          `}return`
        ${a.registerUniform("vec_size","u32").declareVariables(p,q,o)}

        ${l??""}

        ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${r}
      }`})(a,h,i,k,m,j,n,e,c.dataType,d.dataType,g,f),getRunData:()=>({outputs:[{dims:k,dataType:g}],dispatchGroup:{x:Math.ceil(l/64/4)},programUniforms:[{type:12,data:Math.ceil(aZ.size(k)/4)},...bt(h,i,k)]})}})(b,e??"",a.inputs[0],a.inputs[1],c,d,f))},c3=a=>{c2(a,"Add",(a,b)=>`${a}+${b}`)},c4=a=>{c2(a,"Div",(a,b)=>`${a}/${b}`)},c5=a=>{c2(a,"Equal",{scalar:(a,b)=>`u32(${a}==${b})`,vector:(a,b)=>`vec4<u32>(${a}==${b})`},void 0,void 0,9)},c6=a=>{c2(a,"Mul",(a,b)=>`${a}*${b}`)},c7=a=>{let b=bA("input",a.inputs[0].dataType,a.inputs[0].dims).type.value;c2(a,"Pow",{scalar:(a,b)=>`pow_custom(${a},${b})`,vector:(a,b)=>`pow_vector_custom(${a},${b})`},`
    fn pow_custom(a : ${b}, b : ${b}) -> ${b} {
      if (b == ${b}(0.0)) {
        return ${b}(1.0);
      } else if (a < ${b}(0.0) && f32(b) != floor(f32(b))) {
        return ${b}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${b}(1.0), round(f32(abs(b) % ${b}(2.0))) != 1.0) * ${b}(${"i32"===b?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${b}>, b : vec4<${b}>) -> vec4<${b}> {
      // TODO: implement vectorized pow
      return vec4<${b}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},c8=a=>{c2(a,"Sub",(a,b)=>`${a}-${b}`)},c9=a=>{c2(a,"Greater",{scalar:(a,b)=>`u32(${a}>${b})`,vector:(a,b)=>`vec4<u32>(${a}>${b})`},void 0,void 0,9)},da=a=>{c2(a,"Less",{scalar:(a,b)=>`u32(${a}<${b})`,vector:(a,b)=>`vec4<u32>(${a}<${b})`},void 0,void 0,9)},db=a=>{c2(a,"GreaterOrEqual",{scalar:(a,b)=>`u32(${a}>=${b})`,vector:(a,b)=>`vec4<u32>(${a}>=${b})`},void 0,void 0,9)},dc=a=>{c2(a,"LessOrEqual",{scalar:(a,b)=>`u32(${a}<=${b})`,vector:(a,b)=>`vec4<u32>(${a}<=${b})`},void 0,void 0,9)}}),fM=P(()=>{fr(),fu(),fA(),fB(),dd=(a,b)=>{let c=a.inputs,d=c[0].dims,e=aZ.normalizeAxis(b.axis,d.length);var f=c,g=e;if(!f||f.length<1)throw Error("too few inputs");let h=f[0],i=h.dataType,j=h.dims.length;f.forEach((a,b)=>{if(0!==b){if(a.dataType!==i)throw Error("input tensors should be one type");if(a.dims.length!==j)throw Error("input tensors should have the same shape");a.dims.forEach((a,b)=>{if(b!==g&&a!==h.dims[b])throw Error("non concat dimensions must match")})}});let k=d.slice();k[e]=c.reduce((a,b)=>a+(b.dims.length>e?b.dims[e]:0),0);let l=c.filter(a=>aZ.size(a.dims)>0);a.compute(((a,b,c,d)=>{let e=aZ.size(c),f=Array(a.length),g=Array(a.length),h=0,i=[],j=[],k=[{type:12,data:e}];for(let c=0;c<a.length;++c)h+=a[c].dims[b],f[c]=h,j.push(a[c].dims.length),g[c]=bA(`input${c}`,d,j[c]),i.push("rank"),k.push({type:12,data:f[c]});for(let b=0;b<a.length;++b)k.push(...bt(a[b].dims));k.push(...bt(c));let l=bB("output",d,c.length),m=l.indicesGet("indices",b),n=Array.from(Array(f.length).keys()).map(a=>`uniforms.sizeInConcatAxis${a}`).join(",");return{name:"Concat",shaderCache:{hint:`${b}`,inputDependencies:i},getRunData:()=>({outputs:[{dims:c,dataType:d}],dispatchGroup:{x:Math.ceil(e/64)},programUniforms:k}),getShaderSource:b=>{let c,d;return`

  ${(()=>{b.registerUniform("outputSize","u32");for(let c=0;c<a.length;c++)b.registerUniform(`sizeInConcatAxis${c}`,"u32");return b.declareVariables(...g,l)})()}

  ${c=f.length,d=n,`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${c}u>(${d});
    for (var i: u32 = 0u; i < ${c}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${c}u;
  }`}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${l.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${m});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${f.length}u>(${n});
      ${m} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${((a,b)=>{let c=a.length,d=[];for(let e=0;e<c;++e){let f=b.setByOffset("global_idx",a[e].getByIndices("indices"));1===c?d.push(f):0===e?d.push(`if (inputIndex == ${e}u) { ${f} }`):e===c-1?d.push(`else { ${f} }`):d.push(`else if (inputIndex == ${e}) { ${f} }`)}return d.join(`
`)})(g,l)}
  }`}}})(l,e,k,c[0].dataType),{inputs:l})},de=a=>bo({axis:a.axis})}),fN=P(()=>{fr(),fu(),df=(a,b,c="f32")=>{switch(a.activation){case"Relu":return`value = max(value, ${b}(0.0));`;case"Sigmoid":return`value = (${b}(1.0) / (${b}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${b}(${c}(uniforms.clip_min)), ${b}(${c}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${b}(0.0), min(${b}(1.0), ${c}(uniforms.alpha) * value + ${c}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${c}(uniforms.alpha) * value, value, value >= ${b}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw Error(`Unsupported activation ${a.activation}`)}},dg=(a,b)=>{"Clip"===a.activation?b.push({type:1,data:a.clipMax},{type:1,data:a.clipMin}):"HardSigmoid"===a.activation?b.push({type:1,data:a.alpha},{type:1,data:a.beta}):"LeakyRelu"===a.activation&&b.push({type:1,data:a.alpha})},dh=(a,b)=>{"Clip"===a.activation?b.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):"HardSigmoid"===a.activation?b.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):"LeakyRelu"===a.activation&&b.push({name:"alpha",type:"f32"})},di=a=>{let b=a?.activation||"";if("HardSigmoid"===b){let[c,d]=a?.activation_params||[.2,.5];return{activation:b,alpha:c,beta:d}}if("Clip"===b){let[c,d]=a?.activation_params||[a0,a1];return{activation:b,clipMax:d,clipMin:c}}if("LeakyRelu"===b){let[c]=a?.activation_params||[.01];return{activation:b,alpha:c}}return{activation:b}}}),fO=P(()=>{dj=(a,b)=>{switch(a){case 1:return b;case 2:return`vec2<${b}>`;case 3:return`vec3<${b}>`;case 4:return`vec4<${b}>`;default:throw Error(`${a}-component is not supported.`)}},dk=a=>`
      ${a?"value = value + getBiasByOutputCoords(coords);":""}
      `}),fP=P(()=>{dl=a=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${a}.x), i32(${a}.y), i32(${a}.z), 1));
}
`}),fQ=P(()=>{fr(),fu(),fB(),fN(),dm=(a,b,c,d,e)=>{let f=d-c;return`
      ${Array.from({length:c}).map((c,g)=>`
      if (${by(b.shape,g,b.rank)} != 1) {
        ${b.indicesSet(a,g,by(e,g+f,d))}
      } else {
        ${b.indicesSet(a,g,0)}
      }`).join("")}
`},dn=(a,b,c,d,e=!1,f)=>{let g=a[0].dims,h=a[1].dims,i=g[g.length-2],j=h[h.length-1],k=g[g.length-1],l=bu(j),m=bu(k),n=bu(i),o=aZ.size(c)/l/n,p=a.length>2,q=d?d.slice(0,-2):c.slice(0,-2),r=[aZ.size(q),i,j],s=[{type:12,data:o},{type:12,data:i},{type:12,data:j},{type:12,data:k}];return dg(b,s),s.push(...bt(q,g,h)),p&&s.push(...bt(a[2].dims)),s.push(...bt(r)),{name:"MatMulNaive",shaderCache:{hint:`${b.activation};${l};${m};${n};${e}`,inputDependencies:p?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:f?f(c):c,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s}),getShaderSource:d=>{let f=bD("batch_dims",a[0].dataType,q.length),i=bA("a",a[0].dataType,g.length,m),j=bA("b",a[1].dataType,h.length,l),k=bB("output",a[0].dataType,r.length,l),o=br(k.type.tensor),s=df(b,k.type.value,o),t=[i,j],u="";if(p){let b=e?l:1;t.push(bA("bias",a[2].dataType,a[2].dims.length,b)),u=`${e?`value += bias[col / ${b}];`:`value += ${k.type.value}(bias[row + i]);`}`}let v=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];return dh(b,v),`
  ${d.registerUniforms(v).registerInternalVariables(f).declareVariables(...t,k)}
  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${l})) * ${l};
    var index1 = global_idx / (uniforms.N / ${l});
    let stride1 = uniforms.M / ${n};
    let row = (index1 % stride1) * ${n};
    let batch = index1 / stride1;

    ${2===c.length?"":`let batch_indices = ${f.offsetToIndices("batch")};`}

    var a_indices: ${i.type.indices};
    ${dm("a_indices",i,i.rank-2,f.rank,"batch_indices")}
    ${i.indicesSet("a_indices",i.rank-2,0)}
    ${i.indicesSet("a_indices",i.rank-1,0)}
    let a_offset = ${i.indicesToOffset("a_indices")};

    var b_indices: ${j.type.indices};
    ${dm("b_indices",j,j.rank-2,f.rank,"batch_indices")}
    ${j.indicesSet("b_indices",j.rank-2,0)}
    ${j.indicesSet("b_indices",j.rank-1,0)}
    let b_offset = ${j.indicesToOffset("b_indices")};
    var values: array<${k.type.value}, ${n}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${m}) {
      ${(()=>{let a=`var a_data: ${i.type.value};`;for(let b=0;b<m;b++)a+=`
              let b_data${b} = b[(b_offset + (k + ${b}) * uniforms.N + col) / ${l}];`;for(let b=0;b<n;b++){a+=`a_data = a[(a_offset + (row + ${b}) * uniforms.K + k) / ${m}];`;for(let c=0;c<m;c++)a+=`
            values[${b}] = fma(${j.type.value}(a_data${1===m?"":`[${c}]`}), b_data${c}, values[${b}]);
`}return a})()}
    }
    for (var i = 0u; i < ${n}u; i++) {
      var value = values[i];
      ${u}
      ${s}
      let cur_indices = ${k.type.indices}(batch, row + i, col);
      let offset = ${k.indicesToOffset("cur_indices")};
      ${k.setByOffset(`offset / ${l}`,"value")};
    }
  }
  `}}}}),fR=P(()=>{fr(),fu(),fB(),fN(),fQ(),fO(),dp=(a,b,c="f32",d,e=!1,f=32,g=!1,h=32)=>{let i,j,k,l,m=b[1]*a[1],n=b[0]*a[0],o=e?m:f,p=e?f:m,q=o/b[0],r=f/b[1];if(!((e&&4===q&&4===a[1]||!e&&(3===q||4===q))&&o%b[0]==0&&f%b[1]==0&&4===a[0]))throw Error(`If transposeA ${e} is true, innerElementSize ${q} and workPerThread[1] ${a[1]} must be 4.
      Otherwise, innerElementSize ${q} must be 3 or 4.
  tileAWidth ${o} must be divisible by workgroupSize[0]${b[0]}. tileInner ${f} must be divisible by workgroupSize[1] ${b[1]}. colPerThread ${a[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${q}<${c}>, ${o/q}>, ${p}>;
var<workgroup> mm_Bsub: array<array<vec4<${c}>, ${n/a[0]}>, ${f}>;

const rowPerThread = ${a[1]};
const colPerThread = ${a[0]};
const innerElementSize = ${q};
const tileInner = ${f};

@compute @workgroup_size(${b[0]}, ${b[1]}, ${b[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${g?"0":"i32(globalId.z)"};
  ${d?`let batchIndices = ${d.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${m};

  let num_tiles = ${g?`${Math.ceil(h/f)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${g?`i32(globalId.z) * ${h}`:"0"};

  var acc: array<vec4<${c}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${r};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${i=e,j=d,i?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${j?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${j?", batchIndices":""});
        `}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${r}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${d?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${3===q?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${k=e,l=q,k?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${3===l?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${3===l?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${3===l?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},dq=(a,b)=>a?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${b?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${b?", batchIndices":""});
            `,dr=(a,b,c="f32",d,e=!1,f=32,g=!1,h=32,i=!1)=>{let j=a[1]*b[1],k=a[0]*b[0],l=e?j:f,m=e?f:j;if(m%b[1]!=0||l%b[0]!=0||f%b[1]!=0)throw Error(`tileAHight ${m} must be divisible by workgroupSize[1]${b[1]}, tileAWidth ${l} must be divisible by workgroupSize[0]${b[0]}, tileInner ${f} must be divisible by workgroupSize[1]${b[1]}`);let n=m/b[1],o=l/b[0],p=f/b[1],q=i?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${j};
    let globalColStart = i32(workgroupId.x) * ${k};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${m}; inputRow = inputRow + ${b[1]}) {
        for (var inputCol = localCol; inputCol < ${l}; inputCol = inputCol + ${b[0]}) {
          ${dq(e,d)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${f}; inputRow = inputRow + ${b[1]}) {
            for (var inputCol = localCol; inputCol < ${k}; inputCol = inputCol + ${b[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${d?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${c}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${b[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${e?`mm_Asub[k][localRow + innerRow * ${b[1]}];`:`mm_Asub[localRow + innerRow * ${b[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${b[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${b[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${j};

let tileRowA = i32(localId.y) * ${n};
let tileColA = i32(localId.x) * ${o};
let tileRowB = i32(localId.y) * ${p};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${n}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${o}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${dq(e,d)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${p}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${d?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${c}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];"}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${c}, ${l}>, ${m}>;
  var<workgroup> mm_Bsub : array<array<${c}, ${k}>, ${f}>;
  const rowPerThread = ${a[1]};
  const colPerThread = ${a[0]};
  const tileInner = ${f};

@compute @workgroup_size(${b[0]}, ${b[1]}, ${b[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${g?"0":"i32(globalId.z)"};
    ${d?`let batchIndices = ${d.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${g?`${Math.ceil(h/f)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${g?`i32(globalId.z) * ${h}`:"0"};

    var acc : array<array<${c}, colPerThread>, rowPerThread>;
    ${q}
  }
`},ds=(a,b,c,d,e=!1,f)=>{let g=a[0].dims,h=a[1].dims,i=g.slice(0,-2),j=h.slice(0,-2),k=d?d.slice(0,-2):c.slice(0,-2),l=aZ.size(k),m=g[g.length-2],n=g[g.length-1],o=h[h.length-1],p=n%4==0&&o%4==0,q=m<=8?[4,1,1]:[4,4,1],r=[8,8,1],s=[Math.ceil(o/r[0]/q[0]),Math.ceil(m/r[1]/q[1]),Math.ceil(l/r[2]/q[2])],t=p?4:1,u=[...i,m,n/t],v=u.length,w=[...j,n,o/t],x=w.length,y=[l,m,o/t],z=[{type:6,data:m},{type:6,data:o},{type:6,data:n}];dg(b,z),z.push(...bt(k,u,w));let A=["rank","rank"],B=a.length>2;return B&&(z.push(...bt(a[2].dims)),A.push("rank")),z.push(...bt(y)),{name:"MatMul",shaderCache:{hint:`${q};${b.activation};${p};${e}`,inputDependencies:A},getRunData:()=>({outputs:[{dims:f?f(c):c,dataType:a[0].dataType}],dispatchGroup:{x:s[0],y:s[1],z:s[2]},programUniforms:z}),getShaderSource:c=>{let d=k.length,f=bD("batchDims",a[0].dataType,d,1),g=br(a[0].dataType),h=bA("a",a[0].dataType,v,t),i=bA("b",a[1].dataType,x,t),j=bB("result",a[0].dataType,y.length,t),l=[h,i];if(B){let b=e?t:1;l.push(bA("bias",a[2].dataType,a[2].dims.length,b))}let m=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];dh(b,m);let n=br(j.type.tensor),o=((a,b,c,d,e=!1)=>{let[f,g,h,i]=d,j=br(d[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${f.type.indices}) -> ${dj(a,j)} {
      var value = ${dj(a,j)}(0.0);
      let col = colIn * ${a};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${g.type.indices};
        ${dm("aIndices",g,g.rank-2,f.rank,"batchIndices")}
        ${g.indicesSet("aIndices",g.rank-2,"u32(row)")}
        ${g.indicesSet("aIndices",g.rank-1,"u32(colIn)")}
        value = ${g.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${f.type.indices}) -> ${dj(a,j)} {
      var value = ${dj(a,j)}(0.0);
      let col = colIn * ${a};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${h.type.indices};
        ${dm("bIndices",h,h.rank-2,f.rank,"batchIndices")}
        ${h.indicesSet("bIndices",h.rank-2,"u32(row)")}
        ${h.indicesSet("bIndices",h.rank-1,"u32(colIn)")}
        value = ${h.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${dj(a,j)}) {
      let col = colIn * ${a};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${b?`value = value + ${e?"bias[colIn]":`${dj(a,j)}(bias[row])`};`:""}
        ${c}
        ${i.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `})(t,B,df(b,j.type.value,n),[f,h,i,j],e);return`
  ${c.registerUniforms(m).registerInternalVariables(f).declareVariables(...l,j)}
  ${o}
  ${p?dp(q,r,g,f):dr(q,r,g,f)}
                   `}}}}),fS=P(()=>{fr(),ft(),fB(),fN(),fO(),fP(),fR(),dt=(a,b,c,d,e,f,g,h,i)=>{let j="NHWC"===b.format,k=j?a[0].dims[3]:a[0].dims[1],l=c[0],m=j?c[2]:c[3],n=j?c[1]:c[2],o=j?c[3]:c[1],p=j&&(k%4==0||k%3==0)&&o%4==0,q=j?o:m*n,r=j?m*n:o,s=[8,8,1],t=d<=8?[4,1,1]:[4,4,1],u=[Math.ceil(q/s[0]/t[0]),Math.ceil(r/s[1]/t[1]),Math.ceil(l/s[2]/t[2])];aW("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${u}`);let v=p?j&&k%4!=0?3:4:1,w=s[1]*t[1],x=s[0]*t[0],y=Math.max(s[0]*v,s[1]),z=d%w==0,A=e%x==0,B=f%y==0,C=p?[v,4,4]:[1,1,1],D=[{type:6,data:d},{type:6,data:e},{type:6,data:f},{type:6,data:[b.pads[0],b.pads[1]]},{type:6,data:b.strides},{type:6,data:b.dilations}];dg(b,D),D.push(...bt(a[0].dims,a[1].dims));let E=["rank","rank"];return g&&(D.push(...bt(a[2].dims)),E.push("rank")),D.push(...bt(c)),{name:"Conv2DMatMul",shaderCache:{hint:`${b.cacheKey};${v};${p};${z};${A};${B};${w};${x};${y}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:i?i(c):c,dataType:a[0].dataType}],dispatchGroup:{x:u[0],y:u[1],z:u[2]},programUniforms:D}),getShaderSource:d=>{let e=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];dh(b,e);let f=p?4:1,i=br(a[0].dataType),k=`
      fn setOutputAtIndex(flatIndex : i32, value : ${p?`vec4<${i}>`:i}) {
        result[flatIndex] = ${p?`vec4<${i}>`:i}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${p?`vec4<${i}>`:i}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${p?"/ 4":""}, value);
      }`,l=[bA("x",a[0].dataType,a[0].dims.length,3===v?1:v),bA("w",a[1].dataType,a[1].dims.length,f)],m=bB("result",a[0].dataType,c.length,f);if(g){let b=bA("bias",a[2].dataType,a[2].dims.length,f);l.push(b),k+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${p?`vec4<${i}>`:i} {
          return bias[coords.${j?"w":"y"}${p?"/ 4":""}];
        }`}return`
        ${dl("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${d.registerUniforms(e).declareVariables(...l,m)}
        ${k}
        ${((a,b,c,d,e=!1,f,g=4,h=4,i=4,j="f32")=>{let k=a=>{switch(a){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw Error(`innerElementSize ${a} is not supported.`)}},l=a?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,m=a?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,n=a?"row":"col",o=a?"col":"row",p=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${a?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${n} / outWidth;
    let outCol = ${n} % outWidth;

    let WRow = ${o} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${o} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${o} % inChannels;
    var resData = ${dj(g,j)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${a?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])"} && xCol >= 0 && xCol < ${a?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])"}) {
      ${l}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${(a=>{switch(a){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${j}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw Error(`innerElementSize ${a} is not supported.`)}})(g)}
    }
    return resData;`,q=a?b&&d?`
    let col = colIn * ${g};
    ${p}`:`
    let col = colIn * ${g};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${p}
    }
    return ${dj(g,j)}(0.0);`:d&&c?`
    let col = colIn * ${g};
    ${p}`:`
    let col = colIn * ${g};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${p}
    }
    return ${dj(g,j)}(0.0);`,r=a?d&&c?k(h):`
    let col = colIn * ${h};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${k(h)}
    }
    return ${dj(h,j)}(0.0);`:`
    let col = colIn * ${h};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${k(h)}
    }
    return ${dj(h,j)}(0.0);`,s=dj(i,j),t=a?dj(g,j):dj(h,j),u=a?dj(h,j):dj(g,j),v=df(f,s,j);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${t} {
      ${a?q:r}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${u} {
      ${a?r:q}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${s}) {
      let col = colIn * ${i};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${a?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${m}
      ${dk(e)}
      ${v}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`})(j,z,A,B,g,b,C[0],C[1],C[2],i)}
        ${p?dp(t,s,i,void 0,!j,y):dr(t,s,i,void 0,!j,y,!1,void 0,h)}`}}}}),fT=P(()=>{fr(),ft(),fu(),fB(),fN(),fO(),du=a=>"number"==typeof a?[a,a,a]:a,dv=(a,b)=>b<=1?a:a+(a-1)*(b-1),dw=(a,b,c,d,e)=>{null==e&&(e=((a,b,c,d=1)=>{let e=dv(b,d);return Math.floor((a[0]*(c-1)-c+e)/2)})(a,b[0],d[0]));let f=[0,0,0,c];for(let c=0;c<3;c++)a[c]+2*e>=b[c]&&(f[c]=Math.trunc((a[c]-b[c]+2*e)/d[c]+1));return f},dx=(a,b,c,d,e,f=!1,g="channelsLast")=>{let h,i,j,k,l;if("channelsLast"===g)[h,i,j,k,l]=a;else if("channelsFirst"===g)[h,l,i,j,k]=a;else throw Error(`Unknown dataFormat ${g}`);let[m,,n,o,p]=b,[q,r,s]=du(c),[t,u,v]=du(d),w=dv(n,t),x=dv(o,u),y=dv(p,v),{padInfo:z,outDepth:A,outHeight:B,outWidth:C}=((a,b,c,d,e,f,g,h,i,j)=>{let k,l,m,n;if("VALID"===a&&(a=0),"number"==typeof a){k={top:a,bottom:a,left:a,right:a,front:a,back:a};let o=dw([b,c,d,1],[h,i,j],1,[e,f,g],a);l=o[0],m=o[1],n=o[2]}else if(Array.isArray(a)){if(!a.every((a,b,c)=>a===c[0]))throw Error(`Unsupported padding parameter: ${a}`);k={top:a[0],bottom:a[1],left:a[2],right:a[3],front:a[4],back:a[5]};let o=dw([b,c,d,1],[h,i,j],1,[e,f,g],a[0]);l=o[0],m=o[1],n=o[2]}else if("SAME_UPPER"===a){l=Math.ceil(b/e),m=Math.ceil(c/f),n=Math.ceil(d/g);let a=(l-1)*e+h-b,o=(m-1)*f+i-c,p=(n-1)*g+j-d,q=Math.floor(a/2),r=Math.floor(o/2),s=Math.floor(p/2);k={top:r,bottom:o-r,left:s,right:p-s,front:q,back:a-q}}else throw Error(`Unknown padding parameter: ${a}`);return{padInfo:k,outDepth:l,outHeight:m,outWidth:n}})(e,i,j,k,q,r,s,w,x,y),D=f?m*l:m,E=[0,0,0,0,0];return"channelsFirst"===g?E=[h,D,A,B,C]:"channelsLast"===g&&(E=[h,A,B,C,D]),{batchSize:h,dataFormat:g,inDepth:i,inHeight:j,inWidth:k,inChannels:l,outDepth:A,outHeight:B,outWidth:C,outChannels:D,padInfo:z,strideDepth:q,strideHeight:r,strideWidth:s,filterDepth:n,filterHeight:o,filterWidth:p,effectiveFilterDepth:w,effectiveFilterHeight:x,effectiveFilterWidth:y,dilationDepth:t,dilationHeight:u,dilationWidth:v,inShape:a,outShape:E,filterShape:b}},dy=(a,b,c,d,e,f)=>{let g="channelsLast"===f,h=[Math.ceil((a=>{let b=1;for(let c=0;c<a.length;c++)b*=a[c];return b})((g?a[0].dims[3]:a[0].dims[1],{x:c.map((a,b)=>b)}).x.map(a=>c[a]))/64),1,1];aW("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${h}`);let i=[{type:12,data:aZ.size(c)},{type:12,data:d},{type:12,data:e},{type:12,data:b.strides},{type:12,data:b.dilations}];dg(b,i),i.push(...bt(a[0].dims,a[1].dims));let j=["rank","rank"],k=3===a.length;return k&&(i.push(...bt(a[2].dims)),j.push("rank")),i.push(...bt(c)),{name:"Conv3DNaive",shaderCache:{hint:`${b.cacheKey};${g};1;${k}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:c,dataType:a[0].dataType}],dispatchGroup:{x:h[0],y:h[1],z:h[2]},programUniforms:i}),getShaderSource:f=>{let h=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:d.length},{name:"pads",type:"u32",length:e.length},{name:"strides",type:"u32",length:b.strides.length},{name:"dilations",type:"u32",length:b.dilations.length}];dh(b,h);let i=br(a[0].dataType),j=bA("x",a[0].dataType,a[0].dims.length,1),l=bA("W",a[1].dataType,a[1].dims.length,1),m=[j,l],n=bB("result",a[0].dataType,c.length,1),o="";if(k){let b=bA("bias",a[2].dataType,a[2].dims.length,1);m.push(b),o+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${i} {
          return bias[${g?by("coords",4,5):by("coords",1,5)}];
        }`}let p=dj(1,i),q=df(b,p,i);return`
            ${o}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${j.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${l.getByIndices("aIndices")};
            }
          ${f.registerUniforms(h).declareVariables(...m,n)}
          ${f.mainStart()}
          ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${n.offsetToIndices("global_idx")};
              let batch = ${by("coords",0,j.rank)};
              let d2 = ${g?by("coords",j.rank-1,j.rank):by("coords",1,j.rank)};
              let xFRCCorner = vec3<u32>(${g?by("coords",1,j.rank):by("coords",2,j.rank)},
              ${g?by("coords",2,j.rank):by("coords",3,j.rank)},
              ${g?by("coords",3,j.rank):by("coords",4,j.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${g?by("uniforms.x_shape",1,j.rank):by("uniforms.x_shape",2,j.rank)};
              let xShapeZ = ${g?by("uniforms.x_shape",2,j.rank):by("uniforms.x_shape",3,j.rank)};
              let xShapeW = ${g?by("uniforms.x_shape",3,j.rank):by("uniforms.x_shape",4,j.rank)};
              let xShapeU = ${g?by("uniforms.x_shape",4,j.rank):by("uniforms.x_shape",1,j.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${g?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${g?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${g?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${g?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${k?"value = value + getBiasByOutputCoords(coords)":""};
              ${q}
              result[global_idx] = f32(value);
          }`}}}}),fU=P(()=>{fr(),fu(),fB(),fN(),dz=(a,b,c,d)=>{let e=a.length>2,f=e?"value += b[output_channel];":"",g=a[0].dims,h=a[1].dims,i="NHWC"===b.format,j=i?c[3]:c[1],k=j/b.group,l=i&&k>=4?bu(j):1,m=aZ.size(c)/l,n=[{type:12,data:m},{type:12,data:b.dilations},{type:12,data:[b.strides[0],b.strides[1]]},{type:12,data:[b.pads[0],b.pads[1]]},{type:12,data:k}];return dg(b,n),n.push(...bt(g,[h[0],h[1],h[2],h[3]/l])),n.push(...bt([c[0],c[1],c[2],c[3]/l])),{name:"GroupedConv",shaderCache:{hint:`${b.cacheKey}_${l}`,inputDependencies:e?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:d?d(c):c,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:n}),getShaderSource:d=>{let j=bB("output",a[0].dataType,c.length,l),k=br(j.type.tensor),m=df(b,j.type.value,k),n=bA("x",a[0].dataType,g.length),o=bA("w",a[1].dataType,h.length,l),p=[n,o];e&&p.push(bA("b",a[2].dataType,a[2].dims,l));let q=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:b.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];dh(b,q);let r=i?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${n.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${o.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${n.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${o.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${d.registerUniforms(q).declareVariables(...p,j)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${j.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${i?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${i?1:2}], outputIndices[${i?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${l} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${i?2:1}];

    var value: ${j.type.value} = ${j.type.value}(0);
    ${r}
    ${f}
    ${m}
    ${j.setByOffset("global_idx","value")}
  }`}}},dA=(a,b,c,d)=>{let e=a.length>2,f=bu(c[3]),g=bu(c[2]),h=aZ.size(c)/f/g,i=[a[0].dims[0],a[0].dims[1],a[0].dims[2],a[0].dims[3]/f],j=[a[1].dims[0],a[1].dims[1],a[1].dims[2],a[1].dims[3]/f],k=[c[0],c[1],c[2],c[3]/f],l=[{type:12,data:h},{type:6,data:[b.strides[0],b.strides[1]]},{type:6,data:[b.pads[0],b.pads[1]]}];dg(b,l),l.push(...bt(i,j,k));let m=(g-1)*b.strides[1]+j[1];return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${b.cacheKey};${f};${g};${m};${j[0]};${j[1]}`,inputDependencies:e?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:d?d(c):c,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:l}),getShaderSource:c=>{let d=bB("output",a[0].dataType,k.length,f),h=br(d.type.tensor),l=df(b,d.type.value,h),n=bA("x",a[0].dataType,i.length,f),o=bA("w",a[1].dataType,j.length,f),p=[n,o];e&&p.push(bA("b",a[2].dataType,a[2].dims,f));let q=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return dh(b,q),`
  ${c.registerUniforms(q).declareVariables(...p,d)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${g}u;
    let col = (index1 % width1) * ${g}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${n.type.value}, ${m}>;
    var values: array<${d.type.value}, ${g}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${j[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${m}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${n.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${n.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${j[1]}; w_width++) {
          let w_val = ${o.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${g}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${g}u; i++) {
      var value = values[i];
      ${e?"value += b[output_channel];":""}
      ${l}
      ${d.set("batch","row","col + i","output_channel","value")};
    }
  }`}}}}),fV=P(()=>{fu(),fS(),fT(),fR(),fU(),fN(),fQ(),fC(),dB=[2,3,1,0],dC=(a,b)=>{let c=a.kernelShape.slice();c.length<b[1].dims.length-2&&c.push(...Array(b[1].dims.length-2-c.length).fill(0));for(let a=2;a<b[1].dims.length;++a)0===c[a-2]&&(c[a-2]=b[1].dims[a]);let d=a.pads.slice();a$.adjustPadsBasedOnAutoPad(b[0].dims,a.strides,a.dilations,c,d,"NHWC"===a.format,a.autoPad);let e=Object.assign({},a);return Object.assign(e,{kernelShape:c,pads:d}),e},dD=a=>{let b=di(a),c=a.format;return{autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][a.auto_pad],format:c,dilations:a.dilations,group:a.group,kernelShape:a.kernel_shape,pads:a.pads,strides:a.strides,wIsConst:a.w_is_const(),...b,cacheKey:`${a.format};${b.activation};`}},dE=(a,b,c,d)=>{var e,f,g,h,i,j;let k,l,m,n,o,p,q="NHWC"===c.format,r=(e=b[0].dims,f=b[1].dims,g=c.dilations,h=c.pads,i=c.strides,j=q,k=e[0],m=(l=e.slice(j?1:2,j?3:4)).length,n=f[0],o=f.slice(2).map((a,b)=>a+(a-1)*(g[b]-1)),(p=l.map((a,b)=>a+h[b]+h[b+m]).map((a,b)=>Math.floor((a-o[b]+i[b])/i[b]))).splice(0,0,k),p.splice(j?3:1,0,n),p);if(1!==c.group){let e=[b[0]];if(q){let d=a.kernelCustomData.wT??a.compute(bH(b[1],dB),{inputs:[1],outputs:[c.wIsConst?-2:-1]})[0];c.wIsConst&&!a.kernelCustomData.wT&&(a.kernelCustomData.wT=d),e.push(d)}else e.push(b[1]);3===b.length&&e.push(b[2]),!a.adapterInfo.isArchitecture("ampere")&&q&&b[1].dims[0]===c.group&&1===b[1].dims[1]&&1===c.dilations[0]&&1===c.dilations[1]?a.compute(dA(e,c,r,d),{inputs:e}):a.compute(dz(e,c,r,d),{inputs:e});return}let s=3===b.length,t=b[0].dims[q?1:2],u=b[0].dims[q?2:3],v=b[0].dims[q?3:1],w=b[1].dims[2],x=b[1].dims[3],y=r[q?1:2],z=r[q?2:3],A=r[q?3:1],B=q&&w===t&&x===u&&0===c.pads[0]&&0===c.pads[1];if(B||1===w&&1===x&&1===c.dilations[0]&&1===c.dilations[1]&&1===c.strides[0]&&1===c.strides[1]&&0===c.pads[0]&&0===c.pads[1]){let e=r[0],f,g,h,i=[];if(q){let d=a.kernelCustomData.wT??a.compute(bH(b[1],dB),{inputs:[1],outputs:[c.wIsConst?-2:-1]})[0];if(c.wIsConst&&!a.kernelCustomData.wT&&(a.kernelCustomData.wT=d),B){let a=t*u*v;f=b[0].reshape([1,e,a]),g=d.reshape([1,a,A]),h=[1,e,A]}else f=b[0].reshape([e,t*u,v]),g=d.reshape([1,v,A]),h=[e,y*z,A];i.push(f),i.push(g)}else f=b[0].reshape([e,v,t*u]),g=b[1].reshape([1,A,v]),h=[e,A,y*z],i.push(g),i.push(f);s&&i.push(b[2]);let j=h[2],k=i[0].dims[i[0].dims.length-1];j<8&&k<8?a.compute(dn(i,c,r,h,q,d),{inputs:i}):a.compute(ds(i,c,r,h,q,d),{inputs:i});return}let C=a.kernelCustomData.wT??a.compute(bH(b[1],dB),{inputs:[1],outputs:[c.wIsConst?-2:-1]})[0];c.wIsConst&&!a.kernelCustomData.wT&&(a.kernelCustomData.wT=C);let D=[b[0],C];s&&D.push(b[2]);let E=q?y*z:A,F=q?A:y*z,G=w*x*v;a.compute(dt(D,c,r,E,F,G,s,!0,d),{inputs:D})},dF=(a,b)=>{var c,d,e,f,g;if(((a,b)=>{if(!a||2!==a.length&&3!==a.length)throw Error("Conv requires 2 or 3 inputs");if(a[0].dims.length>5)throw Error("greater than 5D is not supported");if(a[0].dims.length!==a[1].dims.length)throw Error("filter does not have same dimension as input");if(a[0].dims["NHWC"===b.format?a[0].dims.length-1:1]!==a[1].dims[1]*b.group)throw Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(3===a.length&&(1!==a[2].dims.length||a[1].dims[0]!==a[2].dims[0]))throw Error("invalid bias");let c=a[0].dims.length-2;if(b.dilations.length!==c)throw Error(`dilations should be ${c}D`);if(b.strides.length!==c)throw Error(`strides should be ${c}D`);if(b.pads.length!==2*c)throw Error(`pads should be ${2*c}D`);if(0!==b.kernelShape.length&&b.kernelShape.length!==a[1].dims.length-2)throw Error("invalid kernel shape")})(a.inputs,b),3===a.inputs[0].dims.length){let e,f,g,h,i,j,k;c=a,e="NHWC"===(d=b).format,f=[c.inputs[0].reshape(e?[c.inputs[0].dims[0],1,c.inputs[0].dims[1],c.inputs[0].dims[2]]:[c.inputs[0].dims[0],c.inputs[0].dims[1],1,c.inputs[0].dims[2]]),c.inputs[1].reshape([c.inputs[1].dims[0],c.inputs[1].dims[1],1,c.inputs[1].dims[2]])],3===c.inputs.length&&f.push(c.inputs[2]),g=[0,d.pads[0],0,d.pads[1]],h=[1].concat(d.strides),i=[1].concat(d.dilations),j=[1].concat(d.kernelShape),k=dC({...d,pads:g,strides:h,dilations:i,kernelShape:j},f),dE(c,f,k,a=>e?[a[0],a[2],a[3]]:[a[0],a[1],a[3]])}else if(5===a.inputs[0].dims.length){let c,d,h,i;e=a,f=a.inputs,c="NHWC"===(g=b).format?"channelsLast":"channelsFirst",d=dC(g,f),h="NOTSET"===g.autoPad?g.pads:g.autoPad,i=dx(f[0].dims,f[1].dims,g.strides,g.dilations,h,!1,c),e.compute(dy(f,d,i.outShape,[i.filterDepth,i.filterHeight,i.filterWidth],[i.padInfo.front,i.padInfo.top,i.padInfo.left],c))}else{let c=dC(b,a.inputs);dE(a,a.inputs,c)}}}),fW=P(()=>{fr(),ft(),fu(),fB(),dG=(a,b,c)=>{let d=a.length>2,e=b.outputShape,f="NHWC"===b.format,g=b.group,h=a[1].dims,i=h[2]/g,j=h[3],k=f?bu(i):1,l=f&&1===j&&i>=4,m=l?4*Math.floor(i/4):Math.floor(i/k)*k,n=i-m,o=f?bu(j):1,p=f?1===j?k:o:1,q=aZ.size(e)/o,r=[Math.ceil(q/64),1,1];aW("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${r}`);let s=["rank","rank"],t=[b.strides[0],b.strides[1]],u=[b.kernelShape[f?1:2],b.kernelShape[f?2:3]],v=[b.dilations[0],b.dilations[1]],w=[u[0]+(b.dilations[0]<=1?0:(b.kernelShape[f?1:2]-1)*(b.dilations[0]-1)),u[1]+(b.dilations[1]<=1?0:(b.kernelShape[f?2:3]-1)*(b.dilations[1]-1))],x=[w[0]-1-Math.floor((b.pads[0]+b.pads[2])/2),w[1]-1-Math.floor((b.pads[1]+b.pads[3])/2)],y=[{type:12,data:q},{type:12,data:t},{type:12,data:u},{type:12,data:v},{type:12,data:w},{type:6,data:x},{type:12,data:m},{type:12,data:i},{type:12,data:j},...bt(a[0].dims,a[1].dims)];return d&&(y.push(...bt(a[2].dims)),s.push("rank")),y.push(...bt(e)),{name:"ConvTranspose2D",shaderCache:{hint:`${b.cacheKey};${k}${p}${o}${l}${n}`,inputDependencies:s},getRunData:()=>({dispatchGroup:{x:r[0],y:r[1],z:r[2]},outputs:[{dims:c?c(e):e,dataType:a[0].dataType}],programUniforms:y}),getShaderSource:b=>{let c=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:t.length},{name:"filter_dims",type:"u32",length:u.length},{name:"dilations",type:"u32",length:u.length},{name:"effective_filter_dims",type:"u32",length:w.length},{name:"pads",type:"i32",length:x.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],g=br(a[0].dataType),h=f?1:2,i=f?2:3,j=f?3:1,m=bA("W",a[1].dataType,a[1].dims.length,p),q=bA("Dy",a[0].dataType,a[0].dims.length,k),r=[q,m];d&&r.push(bA("bias",a[2].dataType,[e[j]].length,o));let s=bB("result",a[0].dataType,e.length,o),v=`
            let outputIndices = ${s.offsetToIndices(`global_idx * ${o}`)};
            let batch = ${s.indicesGet("outputIndices",0)};
            let d1 = ${s.indicesGet("outputIndices",j)};
            let r = ${s.indicesGet("outputIndices",h)};
            let c = ${s.indicesGet("outputIndices",i)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${s.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${g}(dyRCorner) + ${g}(wR)) / ${g}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${g}(uniforms.Dy_shape[${h}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${g}(dyCCorner) + ${g}(wC)) / ${g}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${g}(uniforms.Dy_shape[${i}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${l?`
                var x_offset = ${q.indicesToOffset(`${q.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${k};
                var w_offset = ${m.indicesToOffset(`${m.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${p};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${l?4:k}) {
                  ${(()=>{let a="";if(l)4===k?a+=`
        let xValue = ${q.getByOffset("x_offset")};
        let wValue = ${m.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:2===k?a+=`
          dotProd = dotProd + dot(vec4<${g}>(${q.getByOffset("x_offset")}, ${q.getByOffset("x_offset + 1u")}), vec4<${g}>(${m.getByOffset("w_offset")}, ${m.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:1===k&&(a+=`
          dotProd = dotProd + dot(vec4<${g}>(${q.getByOffset("x_offset")}, ${q.getByOffset("x_offset + 1u")}, ${q.getByOffset("x_offset + 2u")}, ${q.getByOffset("x_offset + 3u")}), vec4<${g}>(${m.getByOffset("w_offset")}, ${m.getByOffset("w_offset + 1u")}, ${m.getByOffset("w_offset + 2u")}, ${m.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(a+=`
                  let xValue = ${f?q.getByOffset(`${q.indicesToOffset(`${q.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${k}`):q.get("batch","inputChannel","idyR","idyC")};
        `,1===k)a+=`
          let w_offset = ${m.indicesToOffset(`${m.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${m.getByOffset(`w_offset / ${p}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let b=0;b<k;b++)a+=`
            let wValue${b} = ${m.getByOffset(`${m.indicesToOffset(`${m.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${b}, wOutChannel)`)} / ${p}`)};
            dotProd = dotProd + xValue[${b}] * wValue${b};`;return a})()}
                  inputChannel = inputChannel + ${l?4:k};
                }
                ${(()=>{if(0===n)return"";if(!l)throw Error(`packInputAs4 ${l} is not true.`);let a="";if(1===k){a+="dotProd = dotProd";for(let b=0;b<n;b++)a+=`
            + ${q.getByOffset(`x_offset + ${b}`)} * ${m.getByOffset(`w_offset + ${b}`)}`;a+=";"}else if(2===k){if(2!==n)throw Error(`Invalid inputChannelsRemainder ${n}.`);a+=`
          let xValue = ${q.getByOffset("x_offset")};
          let wValue = ${m.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return a})()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${d?` + bias[d1 / ${o}]`:""};
            ${s.setByOffset("global_idx","value")};
          `;return`
    ${b.registerUniforms(c).declareVariables(...r,s)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${v}}`}}}}),fX=P(()=>{fW(),fN(),fC(),dH=(a,b,c,d,e,f)=>(a-1)*b+c+(d-1)*e+1-f,dI=(a,b,c,d,e)=>{let f=Math.floor(a/2);"SAME_UPPER"===b?(c[d]=f,c[e]=a-f):"SAME_LOWER"===b&&(c[d]=a-f,c[e]=f)},dJ=(a,b)=>{let c=a.kernelShape.slice();if(0===a.kernelShape.length||0===a.kernelShape.reduce((a,b)=>a*b,1)){c.length=0;for(let a=2;a<b[1].dims.length;++a)c.push(b[1].dims[a])}let d="NHWC"===a.format;c.splice(0,0,b[1].dims[0]),c.splice(d?3:1,0,b[1].dims[1]);let e=a.pads.slice(),f=a.outputShape.slice(),g=a.outputPadding.slice(),h=b[0].dims,i=a.dilations.slice();0===i.reduce((a,b)=>a+b,0)&&(i=Array(b[0].dims.length-2).fill(1));let j=a.strides.slice();0===j.reduce((a,b)=>a+b,0)&&(j=Array(b[0].dims.length-2).fill(1)),((a,b,c,d,e,f,g,h,i,j)=>{let k=a.length-2,l=0===j.length;i.length<k&&i.push(...Array(k-i.length).fill(0));let m=a[0],n=b[h?3:1]*e;for(let e=0,m=a.length-k-!!h;e<k;++e,++m){let h=a[m],n=l?h*g[e]:j[e];dI(dH(h,g[e],f[e],b[m],c[e],n),d,f,e,e+k),l&&j.push(g[e]*(h-1)+i[e]+(b[m]-1)*c[e]+1-f[e]-f[e+k])}j.splice(0,0,m),j.splice(h?3:1,0,n)})(h,c,i,a.autoPad,a.group,e,j,d,g,f);let k=Object.assign({},a);return Object.assign(k,{kernelShape:c,pads:e,outputPadding:g,outputShape:f,dilations:i,strides:j}),k},dK=a=>{let b=di(a),c=a.format,d=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof a.autoPad>"u"?0:a.autoPad],e=a.dilations,f=a.group??1,g=a.kernelShape,h=a.pads,i=a.strides,j=a.wIsConst();return{autoPad:d,format:c,dilations:e,group:f,kernelShape:g,outputPadding:a.outputPadding,outputShape:a.outputShape,pads:h,strides:i,wIsConst:j,...b,cacheKey:`${a.format};${b.activation};`}},dL=(a,b,c,d)=>{let e=a.kernelCustomData.wT??a.compute(bH(b[1],[2,3,0,1]),{inputs:[1],outputs:[c.wIsConst?-2:-1]})[0];c.wIsConst&&!a.kernelCustomData.wT&&(a.kernelCustomData.wT=e);let f=[b[0],e];3===b.length&&f.push(b[2]),a.compute(dG(f,c,d),{inputs:f})},dM=(a,b)=>{if(((a,b)=>{if(!a||2!==a.length&&3!==a.length)throw Error("Conv requires 2 or 3 inputs");if(4!==a[0].dims.length&&3!==a[0].dims.length)throw Error("currently only support 2-dimensional conv");if(a[0].dims.length!==a[1].dims.length)throw Error("filter does not have same dimension as input");if(a[0].dims["NHWC"===b.format?a[0].dims.length-1:1]!==a[1].dims[0])throw Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let c=a[1].dims[1]*b.group;if(3===a.length&&(1!==a[2].dims.length||a[2].dims[0]!==c))throw Error("invalid bias");let d=a[0].dims.length-2;if(b.dilations.reduce((a,b)=>a+b,0)>0&&b.dilations.length!==d)throw Error(`dilations should be ${d}D`);if(b.strides.reduce((a,b)=>a+b,0)>0&&b.strides.length!==d)throw Error(`strides should be ${d}D`);if(b.pads.reduce((a,b)=>a+b,0)>0&&b.pads.length!==2*d)throw Error(`pads should be ${2*d}D`);if(b.outputPadding.length!==d&&0!==b.outputPadding.length)throw Error(`output_padding should be ${d}D`);if(b.kernelShape.reduce((a,b)=>a+b,0)>0&&0!==b.kernelShape.length&&b.kernelShape.length!==a[1].dims.length-2)throw Error("invalid kernel shape");if(0!==b.outputShape.length&&b.outputShape.length!==a[0].dims.length-2)throw Error("invalid output shape")})(a.inputs,b),3===a.inputs[0].dims.length){var c,d;let e,f,g,h,i,j,k,l;c=a,e="NHWC"===(d=b).format,f=[c.inputs[0].reshape(e?[c.inputs[0].dims[0],1,c.inputs[0].dims[1],c.inputs[0].dims[2]]:[c.inputs[0].dims[0],c.inputs[0].dims[1],1,c.inputs[0].dims[2]]),c.inputs[1].reshape([c.inputs[1].dims[0],c.inputs[1].dims[1],1,c.inputs[1].dims[2]])],3===c.inputs.length&&f.push(c.inputs[2]),(0===(g=d.kernelShape).length||0===g[0])&&(g=[c.inputs[1].dims[2]]),(0===(h=d.dilations).length||0===h[0])&&(h=[1]),(0===(i=d.strides).length||0===i[0])&&(i=[1]),0===(j=d.pads).length&&(j=[0,0]),j=[0,j[0],0,j[1]],i=[1].concat(i),h=[1].concat(h),g=[1].concat(g),k=[0].concat(k=d.outputPadding),l=dJ({...d,pads:j,strides:i,dilations:h,kernelShape:g,outputPadding:k},f),dL(c,f,l,a=>e?[a[0],a[2],a[3]]:[a[0],a[1],a[3]])}else{let c=dJ(b,a.inputs);dL(a,a.inputs,c)}}}),fY=P(()=>{fr(),fu(),fA(),fB(),dN=(a,b)=>{var c,d,e,f;let g,h,i,j,k,l,m=a.inputs[0].dims,n=a.inputs[0].dataType,o=a.inputs[1];a.compute((c=n,d=m,e=o,f=b,g=aZ.size(d),h=d.length,i=bA("input",c,h),j=bB("output",c,h),k=6===e.dataType?e.getInt32Array()[0]:Number(e.getBigInt64Array()[0]),l=aZ.normalizeAxis(k,h),{name:"CumSum",shaderCache:{hint:f.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:d,dataType:c}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:12,data:l},...bt(d,d)]}),getShaderSource:a=>{let b=` i32(${i.indicesGet("inputIndices","uniforms.axis")}) `,c=by("uniforms.input_shape","uniforms.axis",h),d=f.reverse?b+(f.exclusive?" + 1":""):"0",e=f.reverse?c:b+(f.exclusive?"":" + 1");return`
                ${a.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(i,j)}
                ${a.mainStart()}
                  ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${j.offsetToIndices("global_idx")};
                  var sum = ${j.type.value}(0);
                  let first : i32 = ${d};
                  let last : i32 = ${e};
                  for (var i : i32 = first; i < last; i++) {
                    ${i.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${i.getByIndices("inputIndices")};
                  }
                  ${j.setByOffset("global_idx","sum")};
                }`}}),{inputs:[0]})},dO=a=>{let b=1===a.exclusive,c=1===a.reverse;return bo({exclusive:b,reverse:c})}}),fZ=P(()=>{fr(),fu(),fA(),fB(),dP=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n,o,p,q,r;(a=>{if(!a||1!==a.length)throw Error("DepthToSpace requires 1 input.");if(4!==a[0].dims.length)throw Error("DepthToSpace requires 4D input.")})(a.inputs),a.compute((c=a.inputs[0],k="NHWC"===(d=b).format,l=d.blocksize,m="DCR"===d.mode,k?([e,f,g,h]=c.dims,i=m?[e,f,g,l,l,h/l**2]:[e,f,g,h/l**2,l,l],j=m?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([e,f,g,h]=[c.dims[0],c.dims[2],c.dims[3],c.dims[1]],i=m?[e,l,l,h/l**2,f,g]:[e,h/l**2,l,l,f,g],j=m?[0,3,4,1,5,2]:[0,1,4,2,5,3]),o=(n=c.reshape(i)).dims.length,p=c.dataType,q=bA("a",p,o),r=bB("output",p,o),{name:"DepthToSpace",shaderCache:{hint:`${c.dims};${d.blocksize};${d.mode}`,inputDependencies:["rank"]},getRunData:a=>{let b=k?[e,f*l,g*l,h/l**2]:[e,h/l**2,f*l,g*l],c=aZ.size(b),d=n.dims,i=aZ.sortBasedOnPerm(d,j);return{outputs:[{dims:b,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},...bt(d,i)]}},getShaderSource:a=>`
  ${a.registerUniform("output_size","u32").declareVariables(q,r)}

  ${((a,b,c,d)=>{let e=[];e.push(`fn perm(i: ${d.type.indices}) -> ${c.type.indices} {
    var a: ${c.type.indices};`);for(let d=0;d<b;++d)e.push(c.indicesSet("a",a[d],`i[${d}]`));return e.push("return a;}"),e.join(`
`)})(j,o,q,r)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${r.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${r.setByOffset("global_idx",q.getByIndices("aIndices"))}
  }`}))},dQ=a=>bo({blocksize:a.blocksize,mode:a.mode,format:a.format})}),f$=P(()=>{fr(),fu(),fA(),fB(),dR=2*Math.PI,dS=a=>{let b=[],c=a;for(let a of[4,2,3,5])for(;c%a==0;)b.push(a),c/=a;return 1===c?b:void 0},dT=a=>{let b=a.toPrecision(9);return/[.eE]/.test(b)?b:`${b}.0`},dU=(a,b,c,d,e)=>{let f=c/a,g=512-d,h=a=>`smem[${g}u + base + ${a*b}u]`,i=`  for (var t = local_idx; t < ${f}u; t += 256u) {
`;i+=`    let twiddleIndex = t % ${b}u;
    let angleUnit = f32(twiddleIndex);
    var leg: array<vec2<f32>, 5>;
`;for(let c=0;c<a;c++){let g=`${d}u + t + ${c*f}u`;if(0===c)i+=`    leg[0] = smem[${g}];
`;else{let d=e*dR*c/(a*b);i+=`    { let a = ${dT(d)} * angleUnit; leg[${c}] = cmul(smem[${g}], vec2<f32>(cos(a), sin(a))); }
`}}if(i+=`    let base = (t / ${b}u) * ${b*a}u + twiddleIndex;
`,2===a)i+=`    ${h(0)} = leg[0] + leg[1];
    ${h(1)} = leg[0] - leg[1];
`;else if(4===a)i+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
    let oddRot = ${e<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)"};
    ${h(0)} = evenSum + oddSum;
    ${h(1)} = evenDiff + oddRot;
    ${h(2)} = evenSum - oddSum;
    ${h(3)} = evenDiff - oddRot;
`;else for(let b=0;b<a;b++){let c=["leg[0]"];for(let d=1;d<a;d++){let f=e*dR*(d*b)/a,g=dT(Math.cos(f)),h=dT(Math.sin(f));c.push(`vec2<f32>(leg[${d}].x*${g} - leg[${d}].y*${h}, leg[${d}].x*${h} + leg[${d}].y*${g})`)}i+=`    ${h(b)} = ${c.join(" + ")};
`}return`${i}  }
  workgroupBarrier();
`},dV=(a,b)=>[b,a.length,a.inputComponents,a.outputComponents,a.inverse,a.onesided].join(";"),dW=a=>[{type:12,data:a.batch},{type:12,data:a.signalLength},{type:12,data:a.inner},{type:12,data:a.outputLength}],dX=(a,b,c)=>a.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(b,c),dY=a=>{if(!a||0===a.dataType)return;if(1!==aZ.size(a.dims))throw Error("DFT optional scalar inputs must have exactly 1 element.");if(6===a.dataType)return a.getInt32Array()[0];let b=Number(a.getBigInt64Array()[0]);if(!Number.isSafeInteger(b))throw Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return b},dZ=(a,b)=>{var c=a.inputs;if(!c||c.length<1)throw Error("DFT requires at least 1 input.");let d=c[0].dims;if(d.length<2)throw Error("DFT input must have at least 2 dimensions.");let e=d[d.length-1];if(1!==e&&2!==e)throw Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).");let f=a.inputs[0],g=f.dims.length,h=0!==b.inverse,i=0!==b.onesided,j=dY(a.inputs[1]);if(void 0!==j&&j<=0)throw Error("dft_length must be greater than zero.");let k=aZ.normalizeAxis(dY(a.inputs[2])??b.axis,g);if(k===g-1)throw Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(h&&i&&2!==f.dims[g-1])throw Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let l=((a,b,c,d,e)=>{let f=a.dims,g=f.length,h=f[g-1],i=f[b],j=c&&d?(i-1)*2:i;void 0!==e&&(j=e);let k=c&&d?1:2,l=d&&!c?Math.floor(j/2)+1:j,m=f.slice();m[b]=l,m[g-1]=k;let n=1;for(let a=b+1;a<g-1;a++)n*=f[a];let o=aZ.size(f)/h/i;return{dataType:a.dataType,outputDims:m,length:j,signalLength:i,inner:n,batch:o,inputComponents:h,outputComponents:k,outputLength:l,inverse:c,onesided:d}})(f,k,h,i,j);if(l.length<=0)throw Error(`Invalid DFT length: ${l.length}`);let m=l.length<=512&&void 0!==dS(l.length)?(a=>{let{dataType:b,length:c,inputComponents:d,outputComponents:e,inverse:f,onesided:g}=a,h=bs(b),i=f?1:-1,j=f?1/c:1,k=dS(c);return{name:"DFT",shaderCache:{hint:dV(a,"fft"),inputDependencies:["type"]},getShaderSource:a=>{let l=bA("x",b,[1]),m=bB("y",b,[1]),n=a=>{let b=`inBase + (${a}) * uniforms.inner * ${d}u`,c=`f32(${l.getByOffset(b)})`,e=2===d?`f32(${l.getByOffset(`${b} + 1u`)})`:"0.0";return`vec2<f32>(${c}, ${e})`},o;if(f&&g){let a=Math.floor(c/2)+1,b=c%2==0?`select(provided, provided - 1u, provided == ${a}u)`:"provided";o=`
    let provided = min(uniforms.signalLength, ${a}u);
    for (var i = local_idx; i < ${c}u; i += 256u) {
      if (i < provided) { smem[i] = ${n("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${b}; k += 256u) {
      let h = smem[k];
      smem[${c}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else o=`
    let loadCount = min(uniforms.signalLength, ${c}u);
    for (var i = local_idx; i < ${c}u; i += 256u) {
      if (i < loadCount) { smem[i] = ${n("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:p,resultOffset:q}=((a,b,c)=>{let d="",e=1,f=0;for(let g of a)d+=dU(g,e,b,f,c),e*=g,f=512-f;return{code:d,resultOffset:f}})(k,c,i),r=1===j?`smem[${q}u + i]`:`smem[${q}u + i] * ${dT(j)}`,s=2===e?m.setByOffset("off + 1u",`${h}(v.y)`):"";return`
  ${dX(a,l,m)}
  var<workgroup> smem: array<vec2<f32>, 1024>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${a.mainStart(256)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${d}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${e}u;
    ${o}
${p}    for (var i = local_idx; i < uniforms.outputLength; i += 256u) {
      let v = ${r};
      let off = outBase + i * uniforms.inner * ${e}u;
      ${m.setByOffset("off",`${h}(v.x)`)}
      ${s}
    }
  }`},getRunData:()=>({outputs:[{dims:a.outputDims,dataType:b}],programUniforms:dW(a),dispatchGroup:{x:a.batch}})}})(l):(a=>{let{dataType:b,length:c,inputComponents:d,outputComponents:e,inverse:f,onesided:g}=a,h=bs(b),i=f?1:-1,j=f?1/c:1;return{name:"DFT",shaderCache:{hint:dV(a,"direct"),inputDependencies:["type"]},getShaderSource:a=>{let k=bA("x",b,[1]),l=bB("y",b,[1]),m=a=>{let b=`inBase + (${a}) * uniforms.inner * ${d}u`,c=`f32(${k.getByOffset(b)})`,e=2===d?`f32(${k.getByOffset(`${b} + 1u`)})`:"0.0";return`vec2<f32>(${c}, ${e})`},n=f&&g?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(c/2)+1}u);
    if (k < provided) { return ${m("k")}; }
    let m = ${c}u - k;
    if (m < provided) {
      let h = ${m("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${m("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,o=`
      let angle = ${dT(i*dR)} * f32(knMod) / ${dT(c)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${c}u) { knMod -= ${c}u; }`,p=2===e?l.setByOffset("off + 1u",`${h}(v.y)`):"",q=1===j?"acc":`acc * ${dT(j)}`;return`
  ${dX(a,k,l)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${n}
  ${a.mainStart(256)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${d}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${e}u;
    for (var k = local_idx; k < uniforms.outputLength; k += 256u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${c}u; n++) {${o}
      }
      let v = ${q};
      let off = outBase + k * uniforms.inner * ${e}u;
      ${l.setByOffset("off",`${h}(v.x)`)}
      ${p}
    }
  }`},getRunData:()=>({outputs:[{dims:a.outputDims,dataType:b}],programUniforms:dW(a),dispatchGroup:{x:a.batch}})}})(l);a.compute(m,{inputs:[0]})},d$=a=>bo({axis:a.axis??1,inverse:a.inverse??0,onesided:a.onesided??0})}),f_=P(()=>{fr(),fu(),fA(),fB(),d1="^"+(d0="("+(d_="[a-zA-Z]|\\.\\.\\.")+")+")+"$",d2="^"+("("+d0+",)*")+d0+"$",d3=class{constructor(a=-1){this.symbolToIndices=new Map,this.inputIndex=a}addSymbol(a,b){let c=this.symbolToIndices.get(a);void 0===c?c=[b]:c.push(b),this.symbolToIndices.set(a,c)}},d4=class{constructor(a,b){this.equation=b,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=[],this.outputDims=[];let[c,d]=b.includes("->")?b.split("->",2):[b,""];if(!c.match(RegExp(d2)))throw Error("Invalid LHS term");if(c.split(",").forEach((b,c)=>{let d=a[c].dims.slice();if(!b.match(RegExp(d1)))throw Error("Invalid LHS term");let e=this.processTerm(b,!0,d,c);this.lhs.push(e)}),""===d)d+=[...this.symbolToInfo.entries()].filter(([a,b])=>1===b.count||"..."===a).map(([a])=>a).join("");else if(!d.match(RegExp(d0)))throw Error("Invalid RHS");d.match(RegExp(d_,"g"))?.forEach(a=>{if("..."===a)this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let b=this.symbolToInfo.get(a);if(void 0===b)throw Error("Invalid RHS symbol");this.outputDims.push(b.dimValue)}}),this.rhs=this.processTerm(d,!1,this.outputDims)}addSymbol(a,b,c){let d=this.symbolToInfo.get(a);if(void 0!==d){if(d.dimValue!==b&&1!==d.count)throw Error("Dimension mismatch");d.count++,d.inputIndices.push(c)}else d={count:1,dimValue:b,inputIndices:[c]};this.symbolToInfo.set(a,d)}processTerm(a,b,c,d=-1){let e=c.length,f=!1,g=[],h=0;if(!a.match(RegExp(d1))&&!b&&""!==a)throw Error("Invalid LHS term");let i=a.match(RegExp(d_,"g")),j=new d3(d);return i?.forEach((a,k)=>{if("..."===a){if(f)throw Error("Only one ellipsis is allowed per input term");f=!0;let a=e-i.length+1;if(a<0)throw Error("Ellipsis out of bounds");if(g=c.slice(h,h+a),this.hasEllipsis){if(this.ellipsisDims.length!==g.length||this.ellipsisDims.toString()!==g.toString())throw Error("Ellipsis dimensions mismatch")}else if(b)this.hasEllipsis=!0,this.ellipsisDims=g;else throw Error("Ellipsis must be specified in the LHS");for(let a=0;a<g.length;a++){let b=String.fromCharCode(48+a);j.addSymbol(b,k+a),this.addSymbol(b,c[h++],d)}}else j.addSymbol(a,k+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(a,c[h++],d)}),j}},d5=(a,b)=>{var c,d,e,f;let g,h,i,j,k=new d4(a.inputs,b.equation),l=k.outputDims,m=a.inputs.map((a,b)=>a.dims);a.compute((c=m,d=a.inputs[0].dataType,e=k,f=l,g=c.map(a=>a.length).map((a,b)=>bA(`input${b}`,d,a)),h=aZ.size(f),i=bB("output",d,f.length),j=[...e.symbolToInfo.keys()].filter(a=>!e.rhs.symbolToIndices.has(a)),{name:"Einsum",shaderCache:{hint:e.equation,inputDependencies:c.map(()=>"rank")},getRunData:()=>{let a=j.filter(a=>e.symbolToInfo.has(a)).map(a=>({type:12,data:e.symbolToInfo.get(a)?.dimValue||0}));a.push({type:12,data:h});let b=c.map((a,b)=>[...bt(a)]).reduce((a,b)=>a.concat(b),a);return b.push(...bt(f)),{outputs:[{dims:f,dataType:d}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:b}},getShaderSource:a=>{let b=[],c=[],d=[],f=[],h=[],k=e.symbolToInfo.size===e.rhs.symbolToIndices.size;e.symbolToInfo.forEach((a,j)=>{if(e.rhs.symbolToIndices.has(j)){let c=e.rhs.symbolToIndices.get(j)?.[0];void 0!==c&&e.lhs.forEach((d,e)=>{if(a.inputIndices.includes(e)){let a=d.symbolToIndices.get(j);if(void 0===a)throw Error("Invalid symbol error");a.forEach(a=>{b.push(`${g[e].indicesSet(`input${e}Indices`,a,i.indicesGet("outputIndices",c))}`)})}})}else e.lhs.forEach((b,d)=>{if(a.inputIndices.includes(d)){let a=b.symbolToIndices.get(j);if(void 0===a)throw Error("Invalid symbol error");a.forEach(a=>{c.push(`${g[d].indicesSet(`input${d}Indices`,a,`${j}`)}`)}),h.push(`prod *= ${g[d].getByIndices(`input${d}Indices`)};`)}}),d.push(`for(var ${j}: u32 = 0; ${j} < uniforms.${j+"_max"}; ${j}++) {`),f.push("}")});let l=k?[...b,`let sum = ${g.map((a,b)=>a.getByIndices(`input${b}Indices`)).join(" * ")};`]:[...b,"var sum = 0.0;",...d,...c,"var prod = 1.0;",...h,"sum += prod;",...f];return`
            ${a.registerUniforms(j.map(a=>({name:`${a+"_max"}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...g,i)}

            ${a.mainStart()}
            ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${i.offsetToIndices("global_idx")};
            ${g.map((a,b)=>`var input${b}Indices: ${g[b].type.indices};`).join(`
`)}
            ${l.join(`
`)};
            ${i.setByOffset("global_idx","sum")};
          }`}}))},d6=a=>{let b=a.equation.replace(/\s+/g,"");return bo({equation:b})}}),f0=P(()=>{fr(),fu(),fB(),d7=(a,b)=>{let c=a.length-b.length,d=[];for(let b=0;b<c;++b)d.push(a[b]);for(let e=0;e<b.length;++e)d.push(1===b[e]?a[e+c]:b[e]);return d},d8=a=>{var b;let c,d,e,f,g,h,i,j,k,l;(a=>{if(!a||2!==a.length)throw Error("Expand requires 2 input.");let b=a[0].dims,c=Array.from(a[1].getBigInt64Array(),Number),d=c.length<b.length?0:c.length-b.length,e=b.length<c.length?0:b.length-c.length;for(;d<c.length&&e<b.length;++d,++e)if(c[d]!==b[e]&&1!==c[d]&&1!==b[e])throw Error("Expand requires shape to be broadcastable to input")})(a.inputs),a.compute((f=(c=e=(b=a.inputs)[0].dims,d=Array.from(b[1].getBigInt64Array(),Number),c.length>d.length?d7(c,d):d7(d,c)),h=9===(g=b[0].dataType)||1===aZ.size(e),i=9===g||e.length>0&&e[e.length-1]%4==0?4:1,j=h||f.length>0&&f[f.length-1]%4==0?4:1,l=[{type:12,data:k=Math.ceil(aZ.size(f)/j)},...bt(e,f)],{name:"Expand",shaderCache:{hint:`${f.length};${i}${j}`,inputDependencies:["rank"]},getShaderSource:a=>{let b=bA("input",g,e.length,i),c=bB("output",g,f.length,j),d;if(9===g){let a=(a,d,e="")=>`
          let outputIndices${d} = ${c.offsetToIndices(`outputOffset + ${d}u`)};
          let offset${d} = ${b.broadcastedIndicesToOffset(`outputIndices${d}`,c)};
          let index${d} = offset${d} / 4u;
          let component${d} = offset${d} % 4u;
          ${a}[${d}] = ${e}(${b.getByOffset(`index${d}`)}[component${d}]);
        `;d=`
        let outputOffset = global_idx * ${j};
        var data = vec4<u32>(0);
        ${a("data",0,"u32")}
        ${a("data",1,"u32")}
        ${a("data",2,"u32")}
        ${a("data",3,"u32")}
        ${c.setByOffset("global_idx","data")}
      }`}else d=`
        let outputIndices = ${c.offsetToIndices(`global_idx * ${j}`)};
        let inputOffset = ${b.broadcastedIndicesToOffset("outputIndices",c)};
        let data = ${c.type.value}(${b.getByOffset(`inputOffset / ${i}`)});
        ${c.setByOffset("global_idx","data")}
      }`;return`
    ${a.registerUniform("vec_size","u32").declareVariables(b,c)}
    ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${d}`},getRunData:()=>({outputs:[{dims:f,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:l})}),{inputs:[0]})}}),f1=P(()=>{fr(),fu(),fB(),fJ(),d9=a=>{var b;let c,d,e,f;a.inputs.length<2||0===aZ.size(a.inputs[1].dims)?cY(a):a.compute((c=(b=a.inputs)[0].dataType,d=aZ.size(b[0].dims),f=(e=aZ.size(b[1].dims))%4==0,{name:"FastGeluWithBias",shaderCache:{hint:`${f}`,inputDependencies:["type","type"]},getShaderSource:a=>{let b=bA("x",c,[1],4),d=bA("bias",c,[1],4),e=bB("y",c,[1],4),g=a=>`
      let bias${a}_offset: u32 = (global_idx * 4 + ${a}) % uniforms.bias_size;
      let bias${a} = ${d.getByOffset(`bias${a}_offset / 4`)}[bias${a}_offset % 4];`,h=f?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${g(0)}${g(1)}${g(2)}${g(3)}
      let bias = ${b.type.value}(bias0, bias1, bias2, bias3);`;return`${a.registerUniforms([{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}]).declareVariables(b,d,e)}

    ${cW(bs(c))}

    ${a.mainStart(bp)}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${b.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${e.setByOffset("global_idx",cX("x_in"))}
    }`},getRunData:a=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],programUniforms:[{type:12,data:Math.ceil(d/4)},{type:12,data:e}],dispatchGroup:{x:Math.ceil(d/bp/4)}})}))}}),f2=P(()=>{fr(),fu(),fA(),fB(),ea=a=>bo({axis:a.axis}),eb=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m;(a=>{if(!a||2!==a.length)throw Error("Gather requires 2 inputs.")})(a.inputs),a.compute((c=a.inputs,d=b,e=c[0].dims,f=c[1].dims,g=e.length,h=aZ.normalizeAxis(d.axis,g),(i=e.slice(0)).splice(h,1,...f),j=e[h],k=9===c[0].dataType?4:1,m=[{type:12,data:l=Math.ceil(aZ.size(i)/k)},{type:6,data:j},{type:12,data:h},...bt(c[0].dims,c[1].dims,i)],{name:"Gather",shaderCache:{hint:d.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:c[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:m}),getShaderSource:a=>{let b=bA("data",c[0].dataType,c[0].dims.length,k),d=bA("inputIndices",c[1].dataType,c[1].dims.length),e=bB("output",c[0].dataType,i.length,k),j=a=>{let c=f.length,e=`var indicesIndices${a}  = ${d.type.indices}(0);`;for(let b=0;b<c;b++)e+=`${c>1?`indicesIndices${a}[${b}]`:`indicesIndices${a}`} = ${i.length>1?`outputIndices${a}[uniforms.axis + ${b}]`:`outputIndices${a}`};`;e+=`
          var idx${a} = ${d.getByIndices(`indicesIndices${a}`)};
          if (idx${a} < 0) {
            idx${a} = idx${a} + uniforms.axisDimLimit;
          }
          var dataIndices${a} : ${b.type.indices};
        `;for(let b=0,d=0;b<g;b++)b===h?(e+=`${g>1?`dataIndices${a}[${b}]`:`dataIndices${a}`} = u32(idx${a});`,d+=c):(e+=`${g>1?`dataIndices${a}[${b}]`:`dataIndices${a}`} = ${i.length>1?`outputIndices${a}[${d}]`:`outputIndices${a}`};`,d++);return e},l;if(9===c[0].dataType){let a=(a,c,d="")=>`
          let outputIndices${c} = ${e.offsetToIndices(`outputOffset + ${c}u`)};
          ${j(c)};
          let offset${c} = ${b.indicesToOffset(`dataIndices${c}`)};
          let index${c} = offset${c} / 4u;
          let component${c} = offset${c} % 4u;
          ${a}[${c}] = ${d}(${b.getByOffset(`index${c}`)}[component${c}]);
        `;l=`
        let outputOffset = global_idx * ${k};
        var value = vec4<u32>(0);
        ${a("value",0,"u32")}
        ${a("value",1,"u32")}
        ${a("value",2,"u32")}
        ${a("value",3,"u32")}
        ${e.setByOffset("global_idx","value")}
      `}else l=`
      let outputIndices = ${e.offsetToIndices("global_idx")};
      ${j("")};
      let value = ${b.getByIndices("dataIndices")};
      ${e.setByOffset("global_idx","value")};
      `;return`
      ${a.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(b,d,e)}
      ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${l}
      }`}}))}}),f3=P(()=>{fr(),fu(),fB(),ec=(a,b)=>{var c,d,e,f,g,h;let i,j,k=a.inputs,l=k[0].dims,m=k[0].dataType,n=k[1].dims,o=n[n.length-1],p=aZ.sizeToDimension(n,n.length-1),q=aZ.sizeFromDimension(l,b.batchDims+o),r=aZ.sizeToDimension(l,b.batchDims),s=aZ.sizeFromDimension(l,b.batchDims),t=Array(o),u=q;for(let a=0;a<o;++a)t[o-1-a]=u,u*=l[b.batchDims+o-1-a];let v=(c=a,d=k[1],e=t,f=b.batchDims,g=l,i=[{type:12,data:h=p},{type:12,data:f},{type:12,data:g},{type:12,data:e},{type:12,data:p/r},{type:12,data:s},{type:12,data:o}],j=[h],i.push(...bt(d.dims,j)),c.compute({name:"computeSliceOffsets",shaderCache:{hint:`${g.length}_${e.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:j,dataType:c.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:i}),getShaderSource:a=>{let b=bA("indices_data",d.dataType,d.dims.length),c=bB("input_slice_offsets_data",12,1,1),f=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:g.length},{name:"sizes_from_slice_dims_data",type:"u32",length:e.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${a.registerUniforms(f).declareVariables(b,c)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${1===g.length?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${1===e.length?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`}},{inputs:[d],outputs:[-1]})[0]),w=b.batchDims+o;if(w>l.length)throw Error("last dimension of indices must not be larger than rank of input tensor");let x=n.slice(0,-1).concat(l.slice(w)),y=aZ.size(x),z=[{type:12,data:y},{type:12,data:q},...bt(k[0].dims,v.dims,x)];a.compute({name:"GatherND",shaderCache:{hint:b.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:m}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:z}),getShaderSource:a=>{let b=bA("data",k[0].dataType,k[0].dims.length),c=bA("slice_offsets",12,v.dims.length),d=bB("output",k[0].dataType,x.length);return`
          ${a.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(b,c,d)}
            ${a.mainStart()}
            ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`}},{inputs:[k[0],v]})},ed=a=>({batchDims:a.batch_dims,cacheKey:""})}),f4=P(()=>{fr(),fu(),fA(),fB(),ee=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n;((a,b)=>{if(a.length<3||a.length>4)throw Error("GatherBlockQuantized requires 3 or 4 inputs.");let c=aZ.normalizeAxis(b.quantizeAxis,a[0].dims.length),d=b.blockSize,e=a[0],f=a[2],g=4===a.length?a[3]:void 0;if(f.dims.length!==e.dims.length||!e.dims.map((a,b)=>b===c?Math.ceil(a/d)===f.dims[b]:a===f.dims[b]).reduce((a,b)=>a&&b,!0))throw Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(g){if(g.dataType!==e.dataType)throw Error("Zero point must have the same data type as the input tensor.");if(g.dims.length!==f.dims.length||!g.dims.map((a,b)=>a===f.dims[b]).reduce((a,b)=>a&&b,!0))throw Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}})(a.inputs,b),a.compute((c=a.inputs,d=b,e=c[0].dims,f=c[1].dims,g=e.length,h=aZ.normalizeAxis(d.gatherAxis,g),i=aZ.normalizeAxis(d.quantizeAxis,g),(j=e.slice(0)).splice(h,1,...f),k=aZ.size(j),l=c[2].dataType,m=22===c[0].dataType,n=[{type:12,data:k},{type:12,data:i},{type:12,data:h},{type:12,data:d.blockSize},...bt(...c.map((a,b)=>a.dims),j)],{name:"GatherBlockQuantized",shaderCache:{hint:`${d.cacheKey};${c.filter((a,b)=>1!==b).map(a=>a.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:c.length},(a,b)=>"rank")},getRunData:()=>({outputs:[{dims:j,dataType:l}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:n}),getShaderSource:a=>{let b=bA("data",c[0].dataType,c[0].dims.length),d=bA("inputIndices",c[1].dataType,c[1].dims.length),g=bA("scales",c[2].dataType,c[2].dims.length),i=c.length>3?bA("zeroPoint",c[3].dataType,c[3].dims.length):void 0,k=bB("output",l,j.length),n=[b,d,g];return i&&n.push(i),`
        ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}]).declareVariables(...n,k)}
        ${a.mainStart()}
        let output_indices = ${k.offsetToIndices("global_idx")};
        var indices_indices = ${d.type.indices}(0);
        ${f.length>1?`
          for (var i: u32 = 0; i < ${f.length}; i++) {
            let index = ${k.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${d.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${k.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${b.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${k.indicesGet("output_indices","i")};
          ${b.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${d.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${e[h]};
        }
        ${b.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${j.length}; i++) {
          let index = ${k.indicesGet("output_indices",`i + ${f.length} - 1`)};
          ${b.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${b.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${b.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${m?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${g.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${g.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${g.getByIndices("scale_indices")};
        ${i?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${i.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${i.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${m?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${bs(l)}(quantized_data - zero_point) * scale;
        ${k.setByOffset("global_idx","dequantized_data")};
    }`}}))},ef=a=>bo({blockSize:a.blockSize,gatherAxis:a.gatherAxis,quantizeAxis:a.quantizeAxis})}),f5=P(()=>{fr(),fu(),fA(),fB(),eg=a=>bo({axis:a.axis}),eh=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n,o,p,q;(a=>{if(!a||2!==a.length)throw Error("GatherElements requires 2 inputs.");if(a[0].dims.length<1)throw Error("GatherElements requires that the data input be rank >= 1.");if(a[0].dims.length!==a[1].dims.length)throw Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)})(a.inputs),a.compute((c=a.inputs,d=b,e=c[0].dims,f=c[0].dataType,g=e.length,h=c[1].dims,i=c[1].dataType,k=e[j=aZ.normalizeAxis(d.axis,g)],l=h.slice(0),m=aZ.size(l),n=bA("input",f,g),o=bA("indicesInput",i,h.length),p=bB("output",f,l.length),(q=[{type:12,data:m},{type:6,data:k},{type:12,data:j}]).push(...bt(e,h,l)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:l,dataType:c[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:q}),getShaderSource:a=>`
      ${a.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(n,o,p)}
      ${a.mainStart()}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${p.offsetToIndices("global_idx")};

      var idx = ${o.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${n.type.indices}(outputIndices);
      ${n.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${n.getByIndices("inputIndices")};

      ${p.setByOffset("global_idx","value")};
  }`}))}}),f6=P(()=>{fr(),fu(),fB(),ei=a=>({transA:a.transA,transB:a.transB,alpha:a.alpha,beta:a.beta,cacheKey:`${a.transA};${a.transB};${1===a.alpha}`}),ej=(a,b)=>{(a=>{if(!a)throw Error("Input is missing");if(a.length<2||a.length>3)throw Error("Invaid input number.");if(3===a.length&&a[2].dims.length>2)throw Error("Invalid input shape of C");if(a[0].dataType!==a[1].dataType||3===a.length&&a[0].dataType!==a[2].dataType)throw Error("Input types are mismatched")})(a.inputs),a.compute(((a,b)=>{let c=a[0].dims.slice(),d=a[1].dims.slice(),[e,f,g]=a_.getShapeOfGemmResult(c,b.transA,d,b.transB,3===a.length?a[2].dims:void 0),h=[e,f],i=Math.ceil(f/16),j=Math.ceil(e/16),k=(aZ.size(h),[{type:12,data:i},{type:12,data:e},{type:12,data:f},{type:12,data:g},{type:1,data:b.alpha},{type:1,data:b.beta}]),l=["type","type"];return 3===a.length&&(k.push(...bt(a[2].dims)),l.push("rank")),k.push(...bt(h)),{name:"GemmShared",shaderCache:{hint:`${b.cacheKey}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:h,dataType:a[0].dataType}],dispatchGroup:{x:i*j},programUniforms:k}),getShaderSource:c=>{let d=bA("a",a[0].dataType,a[0].dims),e=bA("b",a[1].dataType,a[1].dims),f=null,g=[d,e];3===a.length&&(f=bA("c",a[2].dataType,a[2].dims.length),g.push(f));let i=bB("output",a[0].dataType,h.length);g.push(i);let j="",k="";b.transA&&b.transB?(k=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${d.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${e.type.value}(0);
      }
      `,j="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):b.transA&&!b.transB?(k=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${d.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${e.type.value}(0);
      }
      `,j="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!b.transA&&b.transB?(k=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${d.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${e.type.value}(0);
      }
      `,j="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):b.transA||b.transB||(k=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${d.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${e.type.value}(0);
      }
      `,j="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let l=1===b.alpha?"":"value *= uniforms.alpha;";return`
  ${c.registerUniforms([{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}]).declareVariables(...g)}
  var<workgroup> tile_a: array<array<${d.type.storage}, 16>, 16>;
  var<workgroup> tile_b: array<array<${e.type.storage}, 16>, 16>;
  ${c.mainStart([16,16,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * 16;
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * 16;
    let num_tiles = (uniforms.K - 1) / 16 + 1;
    var k_start = 0u;
    var value = ${i.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${k}
      k_start = k_start + 16;
      workgroupBarrier();

      for (var k: u32 = 0u; k < 16; k++) {
        ${j}
      }
      workgroupBarrier();
    }

    ${l}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${null!=f?`let cOffset = ${f.broadcastedIndicesToOffset("vec2(m, n)",i)}; value += ${i.type.value}(uniforms.beta) * ${f.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`}}})(a.inputs,b))}}),f7=P(()=>{fr(),fu(),fA(),fB(),[ek,el,em,en]=[0,1,2,3],eo=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,ep=(a,b)=>{var c,d;let e,f,g,h,i,j,k;(a=>{if(4!==a[0].dims.length)throw Error("only 4-D tensor is supported.");if(a[0].dims.length!==a[1].dims.length)throw Error("input dimensions must be equal to grid dimensions");if(a[0].dims.length-2!==a[1].dims[a[1].dims.length-1])throw Error(`last dimension of grid must be equal to ${a[0].dims.length-2}`);if(a[0].dims[0]!==a[1].dims[0])throw Error("grid batch size must match input batch size")})(a.inputs),a.compute((c=a.inputs,d=b,e=bA("x",c[0].dataType,c[0].dims.length),f=[c[1].dims[0],c[1].dims[1],c[1].dims[2]],g=bA("grid",c[1].dataType,f.length,2),h=[c[0].dims[0],c[0].dims[1],c[1].dims[1],c[1].dims[2]],"NHWC"===d.format&&(h=[c[0].dims[0],c[1].dims[1],c[1].dims[2],c[0].dims[3]],[ek,el,em,en]=[0,3,1,2]),i=bB("output",c[0].dataType,h.length),j=e.type.value,k=[{type:12,data:aZ.size(h)},...bt(c[0].dims,f,h)],{name:"GridSample",shaderCache:{hint:`${d.cacheKey}`,inputDependencies:["type","type"]},getRunData:a=>{let b=aZ.size(h);return{outputs:[{dims:h,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:k}},getShaderSource:a=>{let b,c,f,h,k,l,m,n,o;return`
  ${a.registerUniform("output_size","u32").declareVariables(e,g,i)}
  ${eo}
  ${b=j,`
  fn gs_bicubic_interpolate(p: mat4x4<${b}>, x: f32, y: f32) -> ${b} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${b}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`}
  ${c=d,`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${0===c.alignCorners?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`}
  ${f=d,`
  ${"reflection"===f.paddingMode?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`}
  ${h=e,k=j,l=d,`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${k} {
     var pixel = ${k}(0);
     var indices = vec4<u32>(0);
     indices[${ek}] = batch;
     indices[${el}] = channel;`+(()=>{switch(l.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${em}] = u32(r);
            indices[${en}] = u32(c);
          } else {
            return ${k}(0);
          }
        `;case"border":return`
          indices[${em}] = u32(clamp(r, 0, H - 1));
          indices[${en}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${em}] = gs_reflect(r, border[1], border[3]);
          indices[${en}] = gs_reflect(c, border[0], border[2]);
        `;default:throw Error(`padding mode ${l.paddingMode} is not supported`)}})()+`
    return ${h.getByIndices("indices")};
  }
`}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${em}]);
      let W_in = i32(uniforms.x_shape[${en}]);

      ${0===d.alignCorners?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${i.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${ek}], indices[${em}], indices[${en}]);
      let nxy = ${g.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${m=i,n=j,o=d,(()=>{switch(o.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${ek}], indices[${el}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${ek}], indices[${el}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${ek}], indices[${el}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${ek}], indices[${el}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${ek}], indices[${el}], border);

          let dx2 = ${n}(f32(x2) - x);
          let dx1 = ${n}(x - f32(x1));
          let dy2 = ${n}(f32(y2) - y);
          let dy1 = ${n}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${n}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${ek}], indices[${el}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw Error(`mode ${o.mode} is not supported`)}})()+`${m.setByOffset("global_idx","result")}`}
  }`}}))},eq=a=>bo({alignCorners:a.align_corners,mode:a.mode,paddingMode:a.padding_mode,format:a.format})}),f8=P(()=>{fr(),fu(),fA(),fy(),fG(),fB(),fC(),er=(a,b)=>a.length>b&&a[b].dims.length>0?a[b]:void 0,es=a=>bo({...a}),et=bo({perm:[0,2,1,3]}),eu=(a,b,c,d,e,f,g,h)=>{var i,j,k,l,m,n,o;let p,q,r,s=f;if(!(g&&aZ.size(g.dims)>0))return 3===f.dims.length&&(s=f.reshape([b,d,c,e])),1===c||1===d?s:a.compute(bH(s,et.perm),{inputs:[s],outputs:[-1]})[0];if(1===d)throw Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return s=(i=a,j=f,k=g,l=b,m=d,n=c*e,o=h,p=[l,m,n],r=[{type:12,data:q=aZ.size(p)},{type:12,data:o},{type:12,data:n}],s=i.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:p,dataType:j.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(q/64)},programUniforms:r}),getShaderSource:a=>{let b=bB("qkv_with_bias",j.dataType,p),c=bA("qkv",j.dataType,p),d=bA("bias",k.dataType,p);return`
  ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}]).declareVariables(c,d,b)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`}},{inputs:[j,k],outputs:[-1]})[0]).reshape([b,d,c,e]),1===c||1===d?s:a.compute(bH(s,et.perm),{inputs:[s],outputs:[-1]})[0]},ev=(a,b)=>{let c=((a,b)=>{let c,d=a[0],e=er(a,1),f=er(a,2),g=er(a,3),h=er(a,4),i=er(a,5),j=er(a,6),k=er(a,7);if(3!==d.dims.length&&5!==d.dims.length)throw Error("Input query is expected to have 3 or 5 dimensions");let l=d.dims[0],m=d.dims[1],n=3===d.dims.length?d.dims[2]:b.numHeads*d.dims[4],o=m,p=0,q=0,r=Math.floor(n/b.numHeads);if(j&&k&&aZ.size(j.dims)&&aZ.size(k.dims)){if(4!==j.dims.length)throw Error('Input "past_key" is expected to have 4 dimensions');if(j.dims[0]!==l||j.dims[1]!==b.numHeads||j.dims[3]!==r)throw Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(k.dims[0]!==l||k.dims[1]!==b.numHeads||k.dims[3]!==r)throw Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(j.dims[2]!==k.dims[2])throw Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(4!==k.dims.length)throw Error('Input "past_value" is expected to have 4 dimensions');p=j.dims[2],q=j.dims[2]}else if(j&&aZ.size(j.dims)||k&&aZ.size(k.dims))throw Error('Input "past_key" and "past_value" shall be both present or both absent');if(e&&aZ.size(e.dims)>0){if(3!==d.dims.length)throw Error('Input "query" is expected to have 3 dimensions when key is given');if(e.dims.length<3||e.dims.length>5)throw Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(d.dims[0]!==e.dims[0])throw Error('Input "query" and "key" shall have same dim 0 (batch size)');if(3===e.dims.length){if(e.dims[2]!==d.dims[2])throw Error('Input "query" and "key" shall have same dim 2 (hidden_size)');c=2,o=e.dims[1]}else if(5===e.dims.length){if(e.dims[2]!==b.numHeads||2!==e.dims[3]||e.dims[4]!==r)throw Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(f)throw Error('Expect "value" be none when "key" has packed kv format.');c=5,o=e.dims[1]}else{if(e.dims[1]!==b.numHeads||e.dims[3]!==r)throw Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');c=0,o=e.dims[2]}}else{if(5!==d.dims.length)throw Error('Input "query" is expected to have 5 dimensions when key is empty');if(d.dims[2]!==b.numHeads||3!==d.dims[3])throw Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');c=3}if(g&&aZ.size(g.dims)>0){if(1!==g.dims.length)throw Error('Input "bias" is expected to have 1 dimension');if(e&&5===e.dims.length&&2===e.dims[3])throw Error("bias is not allowed for packed kv.")}let s=p+o,t=0;if(h&&aZ.size(h.dims)>0){t=8;let a=h.dims;throw 1===a.length?a[0]===l?t=1:a[0]===3*l+2&&(t=3):2===a.length&&a[0]===l&&a[1]===s&&(t=5),8===t?Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):Error("Mask not supported")}let u=!1,v=n;if(f&&aZ.size(f.dims)>0){if(3!==f.dims.length&&4!==f.dims.length)throw Error('Input "value" is expected to have 3 or 4 dimensions');if(d.dims[0]!==f.dims[0])throw Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(3===f.dims.length){if(o!==f.dims[1])throw Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');v=f.dims[2]}else{if(o!==f.dims[2])throw Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');v=f.dims[1]*f.dims[3],u=!0}}if(h&&aZ.size(h.dims)>0)throw Error("Key padding mask is not supported");if(i&&aZ.size(i.dims)>0){if(4!==i.dims.length)throw Error('Input "attention_bias" is expected to have 4 dimensions');if(i.dims[0]!==l||i.dims[1]!==b.numHeads||i.dims[2]!==m||i.dims[3]!==s)throw Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:l,sequenceLength:m,pastSequenceLength:p,kvSequenceLength:o,totalSequenceLength:s,maxSequenceLength:q,inputHiddenSize:0,hiddenSize:n,vHiddenSize:v,headSize:r,vHeadSize:Math.floor(v/b.numHeads),numHeads:b.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:b.maskFilterValue,maskType:t,scale:b.scale,broadcastResPosBias:!1,passPastInKv:u,qkvFormat:c}})(a.inputs,b),d=a.inputs[0],e=er(a.inputs,1),f=er(a.inputs,2),g=er(a.inputs,3),h=er(a.inputs,4),i=er(a.inputs,5),j=er(a.inputs,6),k=er(a.inputs,7);if(5===d.dims.length)throw Error("Packed QKV is not implemented");if(e?.dims.length===5)throw Error("Packed KV is not implemented");let l=e&&f&&4===e.dims.length&&4===f.dims.length,m=eu(a,c.batchSize,c.numHeads,c.sequenceLength,c.headSize,d,g,0);if(l)return ci(a,m,e,f,h,void 0,j,k,i,c);if(!e||!f)throw Error("key and value must be provided");let n=eu(a,c.batchSize,c.numHeads,c.kvSequenceLength,c.headSize,e,g,c.hiddenSize),o=eu(a,c.batchSize,c.numHeads,c.kvSequenceLength,c.vHeadSize,f,g,2*c.hiddenSize);ci(a,m,n,o,h,void 0,j,k,i,c)}}),f9=P(()=>{fr(),fu(),fA(),fB(),ew=(a,b)=>{let c=a[0].dims,d=aZ.size(c),e=a[0].dataType,f=aZ.normalizeAxis(b.axis,c.length),g=Array(b.numOutputs),h=bA("input",e,c.length),i=Array(b.numOutputs),j=[],k=[],l=0,m=[{type:12,data:d}];for(let d=0;d<b.numOutputs;d++){l+=b.splitSizes[d],i[d]=l;let h=c.slice();h[f]=b.splitSizes[d],k.push(h),g[d]=bB(`output${d}`,e,h.length),j.push({dims:k[d],dataType:a[0].dataType})}return m.push({type:12,data:i},...bt(c,...k)),{name:"Split",shaderCache:{hint:b.cacheKey,inputDependencies:["rank"]},getShaderSource:a=>{let b;return`
  ${a.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",i.length).declareVariables(h,...g)}
  ${b=i.length,`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${b}u; i += 1u ) {
    if (index < ${by("uniforms.size_in_split_axis","i",b)}) {
        return i;
    }
    }
    return ${b}u;
}`}
  ${(a=>{let b=a.length,c=[];for(let d=0;d<b;++d){let e=a[d].setByIndices("indices","input[global_idx]");1===b?c.push(e):0===d?c.push(`if (output_number == ${d}u) { ${e} }`):d===b-1?c.push(`else { ${e} }`):c.push(`else if (output_number == ${d}) { ${e} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${a[0].type.indices}, global_idx: u32) {
        ${c.join(`
`)}
      }`})(g)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${h.offsetToIndices("global_idx")};
    var index = ${h.indicesGet("indices",f)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${by("uniforms.size_in_split_axis","output_number - 1u",i.length)};
      ${h.indicesSet("indices",f,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`},getRunData:()=>({outputs:j,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:m})}},ex=(a,b)=>{let c,d;var e,f,g=a.inputs;if(!g||g.length<1)throw Error("too few inputs");let h=1===a.inputs.length?b:(e=a.inputs,c=[],d=(f=b).numOutputs,e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(a=>c.push(Number(a))),d=c.length),bo({numOutputs:d,axis:f.axis,splitSizes:c}));a.compute(ew(a.inputs,h),{inputs:[0]})},ey=a=>{let b=a.axis,c=a.splitSizes,d=a.numOutputs<0?c.length:a.numOutputs;if(d!==c.length)throw Error("numOutputs and splitSizes length must be equal");return bo({axis:b,numOutputs:d,splitSizes:c})}}),ga=P(()=>{fr(),fu(),fA(),fB(),ez=(a,b)=>{let{interleaved:c,numHeads:d,rotaryEmbeddingDim:e,scale:f}=b,g=a[0].dims[0],h=aZ.sizeFromDimension(a[0].dims,1),i=a[0].dims[a[0].dims.length-2],j=h/i,k=a[2].dims[1],l=0===e?2*k:j/d,m=[g,i,j/l,l-k],n=aZ.computeStrides(m),o=[{type:1,data:f},{type:12,data:m},{type:12,data:n},...3===a[0].dims.length?Array({type:12,data:[h,j,l,1]}):[],...4===a[0].dims.length?Array({type:12,data:[h,l,i*l,1]}):[],...bt(a[0].dims,a[1].dims,a[2].dims,a[3].dims,a[0].dims)];return{name:"RotaryEmbedding",shaderCache:{hint:bo({interleaved:c}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b=>{let d=bA("input",a[0].dataType,a[0].dims.length),e=bA("position_ids",a[1].dataType,a[1].dims.length),f=bA("cos_cache",a[2].dataType,a[2].dims.length),g=bA("sin_cache",a[3].dataType,a[3].dims.length),h=bB("output",a[0].dataType,a[0].dims.length);return b.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:m.length},{name:"global_strides",type:"u32",length:n.length},{name:"input_output_strides",type:"u32",length:n.length}]),`
        ${b.declareVariables(d,e,f,g,h)}

        ${b.mainStart(bp)}
          let half_rotary_emb_dim = uniforms.${f.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${e.broadcastedIndicesToOffset("bsnh.xy",bB("",e.type.tensor,2))};
            let position_id =
                u32(${e.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${c});
            let j = i + select(half_rotary_emb_dim, 1, ${c});
            let re = ${d.getByOffset("i")} * ${f.get("position_id","bsnh[3]")} -
                ${d.getByOffset("j")} * ${g.get("position_id","bsnh[3]")};
            ${h.setByOffset("i","re")}
            let im = ${d.getByOffset("i")} * ${g.get("position_id","bsnh[3]")} +
                ${d.getByOffset("j")} * ${f.get("position_id","bsnh[3]")};
            ${h.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${h.setByOffset("k",d.getByOffset("k"))}
          }
        }`},getRunData:()=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(aZ.size(m)/bp)},programUniforms:o})}},eA=(a,b)=>{((a,b)=>{let[c,d,e,f]=a,{numHeads:g,rotaryEmbeddingDim:h}=b;if(3!==c.dims.length&&4!==c.dims.length)throw Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${c.dims.length}`);if(!aZ.areEqual(d.dims,[])&&!aZ.areEqual(d.dims,[1])&&2!==d.dims.length)throw Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${d.dims.length}`);if(2!==e.dims.length)throw Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${e.dims.length}`);if(2!==f.dims.length)throw Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${f.dims.length}`);if(!aZ.areEqual(e.dims,f.dims))throw Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(h>0&&0===g)throw Error("num_heads must be provided if rotary_embedding_dim is specified");let i=c.dims[0],j=c.dims[c.dims.length-2],k=e.dims[0],l=aZ.sizeFromDimension(c.dims,1)/j,m=0===h?2*e.dims[1]:l/g;if(h>m)throw Error("rotary_embedding_dim must be less than or equal to head_size");if(2===d.dims.length){if(i!==d.dims[0])throw Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${d.dims[0]}`);if(j!==d.dims[1])throw Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${d.dims[1]}`)}if(j>k)throw Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(m/2!==e.dims[1]&&h/2!==e.dims[1])throw Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${e.dims[1]}`)})(a.inputs,b),a.compute(ez(a.inputs,b))}}),gb=P(()=>{fA(),fr(),fG(),f8(),f9(),fC(),ga(),fB(),eB=bo({perm:[0,2,1,3]}),eC=(a,b,c)=>{let d=b,e=c.kvNumHeads;return 3===b.dims.length&&0!==c.kvSequenceLength&&(d=b.reshape([c.batchSize,c.kvSequenceLength,e,c.headSize]),d=a.compute(bH(d,eB.perm),{inputs:[d],outputs:[-1]})[0]),d},eD=(a,b)=>{if(a.inputs.length>14&&a.inputs[14]||a.inputs.length>15&&a.inputs[15])throw Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let c=((a,b)=>{if(b.doRotary&&a.length<=7)throw Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let c=a[0],d=a[1],e=a[2],f=a[3],g=a[4];if(0!==b.doRotary&&a.length<=7)throw Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(-1!==b.localWindowSize)throw Error("Local attention is not supported");if(0!==b.softcap)throw Error("Softcap is not supported");if(0!==b.rotaryInterleaved)throw Error("Rotary interleaved is not supported");if(b.smoothSoftmax)throw Error("Smooth softmax is not supported");if(3!==c.dims.length&&5!==c.dims.length)throw Error("Input query is expected to have 3 or 5 dimensions");let h=c.dims[0],i=c.dims[1],j=3===c.dims.length?c.dims[2]:b.numHeads*c.dims[4],k=i,l=0,m=!d||0===d.dims.length,n=Math.floor(m?j/(b.numHeads+2*b.kvNumHeads):j/b.numHeads);m&&(j=n*b.numHeads);let o=f&&0!==f.dims.length,p=g&&0!==g.dims.length;if(o&&4===f.dims.length&&f.dims[0]===h&&f.dims[1]!==b.kvNumHeads&&f.dims[2]===b.kvNumHeads&&f.dims[3]===n)throw Error("BSNH pastKey/pastValue is not supported");if(o&&p){if(4!==f.dims.length)throw Error('Input "past_key" is expected to have 4 dimensions');if(4!==g.dims.length)throw Error('Input "past_value" is expected to have 4 dimensions');l=f.dims[2]}else if(o||p)throw Error('Input "past_key" and "past_value" shall be both present or both absent');let q=1;if(d&&d.dims.length>0){if(3!==c.dims.length)throw Error('Input "query" is expected to have 3 dimensions when key is given');if(d.dims.length<3||d.dims.length>5)throw Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(c.dims[0]!==d.dims[0])throw Error('Input "query" and "key" shall have same dim 0 (batch size)');if(3===d.dims.length){if(c.dims[2]%d.dims[2]!=0)throw Error('Dimension 2 of "query" should be a multiple of "key"');k=d.dims[1]}else if(5===d.dims.length){if(d.dims[2]!==b.numHeads||2!==d.dims[3]||d.dims[4]!==n)throw Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(e)throw Error('Expect "value" be none when "key" has packed kv format.');k=d.dims[1]}else{if(d.dims[1]!==b.numHeads||d.dims[3]!==n)throw Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');k=d.dims[2]}}else{if(3!==c.dims.length&&5!==c.dims.length)throw Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(5===c.dims.length&&(c.dims[2]!==b.numHeads||3!==c.dims[3]))throw Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');q=3}let r=!1,s=b.kvNumHeads?n*b.kvNumHeads:j;if(e&&e.dims.length>0){if(3!==e.dims.length&&4!==e.dims.length)throw Error('Input "value" is expected to have 3 or 4 dimensions');if(c.dims[0]!==e.dims[0])throw Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(3===e.dims.length){if(k!==e.dims[1])throw Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');s=e.dims[2]}else{if(k!==e.dims[2])throw Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');s=e.dims[1]*e.dims[3],r=!0}}let t=a.length>4?a[5]:void 0;if(t){if(0===t.dims.length)throw Error("seqlens_k must be at least 1D, got scalar.");let a=t.dims.reduce((a,b)=>a*b,1);if(a!==h)throw Error(`seqlens_k must have batch_size (${h}) elements, got ${a}.`);for(let a=0;a<t.dims.length;a++)if(1!==t.dims[a]&&t.dims[a]!==h)throw Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${h}), got dims[${a}] = ${t.dims[a]}.`)}return{batchSize:h,sequenceLength:i,pastSequenceLength:l,kvSequenceLength:k,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:j,vHiddenSize:s,headSize:n,vHeadSize:Math.floor(s/b.kvNumHeads),numHeads:b.numHeads,kvNumHeads:b.kvNumHeads,nReps:b.numHeads/b.kvNumHeads,pastPresentShareBuffer:!1,maskType:0,scale:b.scale,broadcastResPosBias:!1,passPastInKv:r,qkvFormat:q}})(a.inputs,b);if(5===a.inputs[0].dims.length)throw Error("Packed QKV is not implemented");if(a.inputs[1]?.dims.length===5)throw Error("Packed KV is not implemented");let d=a.inputs[0],e=a.inputs[1]&&a.inputs[1].dims.length>0?a.inputs[1]:void 0,f=a.inputs[2]&&a.inputs[2].dims.length>0?a.inputs[2]:void 0,g=a.inputs[3]&&0!==a.inputs[3].dims.length?a.inputs[3]:void 0,h=a.inputs[4]&&0!==a.inputs[4].dims.length?a.inputs[4]:void 0,i=a.inputs.length>4?a.inputs[5]:void 0,j=a.inputs.length>5?a.inputs[6]:void 0,k=c.kvNumHeads?c.kvNumHeads:c.numHeads,l=bo({axis:2,numOutputs:3,splitSizes:[c.numHeads*c.headSize,k*c.headSize,k*c.headSize]}),[m,n,o]=e||f?[d,e,f]:a.compute(ew([d],l),{inputs:[d],outputs:[-1,-1,-1]}),p,q;if(b.doRotary){var r,s,t,u;let d,e,f,g=a.compute((r=c.batchSize,s=c.sequenceLength,t=i,u=j,d=[r*s],f=[{type:12,data:e=r*s},{type:12,data:s},{type:12,data:r}],{name:"GeneratePositionIds",shaderCache:{hint:`${r};${s}`,inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:d,dataType:7}],dispatchGroup:{x:Math.ceil(e/64)},programUniforms:f}),getShaderSource:a=>{let b=bA("seq_lens",t.dataType,t.dims),c=bA("total_seq_lens",u.dataType,u.dims),e=bB("pos_ids",7,d);return`
  ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}]).declareVariables(b,c,e)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${c.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${b.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${e.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${e.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${e.setByOffset("global_idx","seqlen")}
    };
  }
  `}}),{inputs:[i,j],outputs:[-1]})[0],h=a.inputs[7],k=a.inputs[8],l=bo({interleaved:0!==b.rotaryInterleaved,numHeads:c.numHeads,rotaryEmbeddingDim:0,scale:b.scale}),o=[m,g,h,k],v=[-1];p=a.compute(ez(o,l),{inputs:o,outputs:v})[0],o.splice(0,1,n);let w=bo({interleaved:0!==b.rotaryInterleaved,numHeads:c.kvNumHeads,rotaryEmbeddingDim:0,scale:b.scale});q=a.compute(ez(o,w),{inputs:o,outputs:v})[0]}let v=eu(a,c.batchSize,c.numHeads,c.sequenceLength,c.headSize,b.doRotary?p:m,void 0,0),w=eC(a,b.doRotary?q:n,c),x=eC(a,o,c);ci(a,v,w,x,void 0,void 0,g,h,void 0,c,i,j)}}),gc=P(()=>{fr(),fu(),fC(),fB(),eE=(a,b,c,d,e,f,g,h)=>{let i=bu(f),j=1===i?"f32":`vec${i}f`,k=1===i?"vec2f":`mat2x${i}f`,l=e*g,m=64;1===l&&(m=256);let n=[e,g,f/i],o=[e,g,2],p=[];return p.push(...bt(n,o)),a.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${i};${h};${m}`,inputDependencies:["rank","type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:1}],dispatchGroup:{x:l},programUniforms:p}),getShaderSource:a=>{let e=bA("x",b.dataType,3,i),f=[e,bA("scale",c.dataType,c.dims),bA("bias",d.dataType,d.dims),bB("output",1,3,2)];return`
  var<workgroup> workgroup_shared : array<${k}, ${m}>;
  const workgroup_size = ${m}u;
  ${a.declareVariables(...f)}
  ${a.mainStart(m)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${j}(0);
    var squared_sum = ${j}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${j}(${e.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${k}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${bx("workgroup_shared[0][0]",i)} / f32(hight * ${i});
      let squared_sum_final = ${bx("workgroup_shared[0][1]",i)} / f32(hight * ${i});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${h}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`}},{inputs:[b,c,d],outputs:[-1]})[0]},eF=(a,b)=>{var c,d,e;let f,g,h,i,j,k,l,m,n;"NHWC"===b.format?((a,b,c)=>{let d=b[0].dims,e=d[0],f=d[d.length-1],g=aZ.sizeFromDimension(d,1)/f,h=bu(f),i=aZ.size(d)/h,j=[{type:12,data:g},{type:12,data:Math.floor(f/h)}],k=!1,l=[0,d.length-1];for(let a=0;a<d.length-2;a++)k=k||1!==d[a+1],l.push(a+1);let m=(k=k&&1!==d[d.length-1])?a.compute(bH(a.inputs[0],l),{inputs:[a.inputs[0]],outputs:[-1]})[0]:a.inputs[0].reshape(Array.from({length:d.length},(a,b)=>d[l[b]])),n=eE(a,m,b[1],b[2],e,g,f,c.epsilon);a.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${h}`,inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:d,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:j}),getShaderSource:a=>{let c=br(b[0].dataType),e=1===h?"vec2f":`mat${h}x2f`,f=a=>{let b=0===a?"x":"y",d=1===h?"f32":`vec${h}f`;switch(h){case 1:return`${c}(${d}(scale.${b}))`;case 2:return`vec2<${c}>(${d}(scale[0].${b}, scale[1].${b}))`;case 4:return`vec4<${c}>(${d}(scale[0].${b}, scale[1].${b}, scale[2].${b}, scale[3].${b}))`;default:throw Error(`Not supported compoents ${h}`)}},g=bA("input",b[0].dataType,b[0].dims,h),i=bB("output",b[0].dataType,d,h);return`
  @group(0) @binding(0) var<storage, read> input : array<${g.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${e}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${i.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${a.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${f(0)}, ${f(1)});
  }`}},{inputs:[b[0],n]})})(a,a.inputs,b):(c=a,d=a.inputs,e=b,g=(f=d[0].dims)[0],h=f[1],i=aZ.sizeFromDimension(f,2),j=bu(i),k=aZ.size(f)/j,l=eE(c,d[0],d[1],d[2],g,i,h,e.epsilon),m=[g,h,i/j],n=[g,h],c.compute({name:"InstanceNormalization",shaderCache:{hint:`${j}`,inputDependencies:["type","none"]},getRunData:()=>({outputs:[{dims:f,dataType:d[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...bt(m,n,m)]}),getShaderSource:a=>{let b=bA("x",d[0].dataType,m.length,j),c=bA("scale_shift",1,n.length,2),e=bB("output",d[0].dataType,m.length,j),f=[b,c,e];return`
  ${a.registerUniform("output_size","u32").declareVariables(...f)}
  ${a.mainStart()}
  ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${e.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${c.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${b.getByOffset("global_idx")} * ${e.type.value}(scale_shift.x) + ${e.type.value}(scale_shift.y);
      ${e.setByOffset("global_idx","value")};
  }`}},{inputs:[d[0],l]}))}}),gd=P(()=>{fr(),fu(),fB(),eG=(a,b)=>{(a=>{if(!a||a.length<2)throw Error("layerNorm requires at least 2 inputs.")})(a.inputs),a.compute(((a,b,c)=>{let d=b.simplified,e=a[0].dims,f=a[1],g=!d&&a[2],h=aZ.normalizeAxis(b.axis,e.length),i=aZ.sizeToDimension(e,h),j=aZ.sizeFromDimension(e,h),k=aZ.size(f.dims),l=g?aZ.size(g.dims):0;if(k!==j||g&&l!==j)throw Error(`Size of X.shape()[axis:] == ${j}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${k} and bias size of ${l}`);let m=[];for(let a=0;a<e.length;++a)a<h?m.push(e[a]):m.push(1);let n=bu(j),o=["type","type"],p=[{type:12,data:i},{type:1,data:j},{type:12,data:Math.floor(j/n)},{type:1,data:b.epsilon}];g&&o.push("type");let q=c>1,r=c>2,s=[{dims:e,dataType:a[0].dataType}];return q&&s.push({dims:m,dataType:1}),r&&s.push({dims:m,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${n};${c};${d}`,inputDependencies:o},getRunData:()=>({outputs:s,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:p}),getShaderSource:b=>{let c=br(a[0].dataType),h=[bA("x",a[0].dataType,a[0].dims,n),bA("scale",f.dataType,f.dims,n)];return g&&h.push(bA("bias",g.dataType,g.dims,n)),h.push(bB("output",a[0].dataType,e,n)),q&&h.push(bB("mean_data_output",1,m)),r&&h.push(bB("inv_std_output",1,m)),`
  ${b.registerUniforms([{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}]).declareVariables(...h)}
  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${bv("f32",n)};
    var mean_square_vector = ${bv("f32",n)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${bw(c,n,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${bx("mean_vector",n)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${bx("mean_square_vector",n)} / uniforms.norm_size ${d?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${bw(c,n,"x[j + offset]")};
      let f32scale = ${bw(c,n,"scale[j]")};
      output[j + offset] = ${h[0].type.value}((f32input ${d?"":"- mean"}) * inv_std_dev * f32scale
        ${g?`+ ${bw(c,n,"bias[j]")}`:""}
      );
    }

    ${q?"mean_data_output[global_idx] = mean":""};
    ${r?"inv_std_output[global_idx] = inv_std_dev":""};
  }`}}})(a.inputs,b,a.outputCount))}}),ge=P(()=>{fu(),fQ(),fR(),eH=a=>{var b=a.inputs;if(!b||2!==b.length)throw Error("MatMul requires 2 inputs.");if(b[0].dims[b[0].dims.length-1]!==b[1].dims[b[1].dims.length-2])throw Error("shared dimension does not match.");let c=aY.calcShape(a.inputs[0].dims,a.inputs[1].dims,!0);if(!c)throw Error("Can't use matmul on the given tensors");let d=c[c.length-1],e=a.inputs[0].dims[a.inputs[0].dims.length-1];if(d<8&&e<8)a.compute(dn(a.inputs,{activation:""},c));else{let b=c[c.length-2],f=aZ.size(a.inputs[0].dims.slice(0,-2)),g=aZ.size(a.inputs[1].dims.slice(0,-2));if(1!==f&&1===b&&1===g){let b=a.inputs[0].reshape([1,f,e]),g=a.inputs[1].reshape([1,e,d]),h=[1,f,d],i=[b,g];a.compute(ds(i,{activation:""},c,h),{inputs:i})}else a.compute(ds(a.inputs,{activation:""},c))}}}),gf=P(()=>{fr(),fu(),fA(),fB(),eI=(a,b)=>{var c,d,e,f;let g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V;((a,b)=>{if(a.length<3||a.length>4)throw Error("MatMulNBits requires 3 or 4 inputs");let c=a[0],d=c.dims.length;if(c.dims[d-1]!==b.k)throw Error("The last dim of input shape does not match the k value");let e=Math.floor((b.k+b.blockSize-1)/b.blockSize),f=b.blockSize/8*b.bits,g=a[1];if(!aZ.areEqual(g.dims,[b.n,e,f]))throw Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let h=a[2].dims;if(aZ.size(h)!==b.n*e)throw Error("scales input size error.");if(4===a.length){let c=a[3].dims,d=b.n*(8===b.bits?e:Math.floor((e*b.bits+7)/8));if(aZ.size(c)!==d)throw Error("zeroPoints input size error.")}})(a.inputs,b),32===b.blockSize&&a.adapterInfo.isVendor("intel")&&a.adapterInfo.isArchitecture("gen-12lp")?a.compute((c=a.inputs,d=b,h=(g=c[0].dims).length,i=g[h-2],j=d.k,k=d.n,l=g.slice(0,h-2),m=aZ.size(l),n=c[1].dims[2]/4,o=c[0].dataType,p=bu(d.k),q=bu(n),r=l.concat([i,k]),t=128/(s=k%8==0?8:k%4==0?4:1),w=(v=t*q*(u=Math.floor(32/d.bits)))/p,x=v/d.blockSize,y=aZ.size(r)/s,z=[],A=[m,i,j/p],(B=aZ.convertShape(c[1].dims).slice()).splice(-1,1,n/q),z.push(...bt(A)),z.push(...bt(B)),z.push(...bt(c[2].dims)),4===c.length&&z.push(...bt(aZ.convertShape(c[3].dims))),C=[m,i,k],z.push(...bt(C)),{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${d.blockSize};${p};${q};${t};${s}`,inputDependencies:Array(c.length).fill("rank")},getRunData:()=>({outputs:[{dims:r,dataType:o}],dispatchGroup:{x:y},programUniforms:z}),getShaderSource:a=>{let b=A.length,e=bA("a",c[0].dataType,b,p),f=bA("b",12,B.length,q),g=bA("scales",c[2].dataType,c[2].dims.length),h=[e,f,g],i=4===c.length?bA("zero_points",12,c[3].dims.length):void 0;i&&h.push(i);let j=C.length,k=bB("output",c[0].dataType,j),l=br(c[0].dataType),m=()=>{switch(p){case 1:return`
          let a_data0 = vec4<${l}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${l}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${l}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${l}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw Error(`${p}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${e.type.value}, ${w}>;
        var<workgroup> inter_results: array<array<${k.type.value}, ${t}>, ${s}>;
        ${a.declareVariables(...h,k)}
        ${a.mainStart([t,s,1])}
          let output_indices = ${k.offsetToIndices(`workgroup_index * ${s}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${x} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${w};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${w}; a_offset += 128)
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${e.getByIndices(`${e.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${e.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${x} + local_id.x;
            ${i?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/d.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${d.bits}u);
            let zero_point_word = ${i.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${l}((zero_point_word) & ${2===d.bits?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,d.bits-1)} for unsigned ${d.bits}-bit quantization.
            let zero_point = ${l}(${Math.pow(2,d.bits-1).toFixed(1)});`}
            let scale = ${g.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${f.getByIndices(`${f.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${d.blockSize/p};
            for (var i: u32 = 0; i < ${q}; i++) {
              let b_value = ${1===q?"b_data":"b_data[i]"};
              ${(()=>{let a=Math.floor(u/8),b="";for(let c=0;c<a;c++){let a=c*d.bits*4,e=a+d.bits;b+=`
              ${m()}
              {${2===d.bits?`
                let half_word = b_value >> ${16*c}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${a}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${e}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${l}>(${Array.from({length:4},(a,b)=>`${l}(b_value_lower[${b}]), ${l}(b_value_upper[${b}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${l}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(a,b)=>`dot(a_data${b}, b_dequantized_values[${b}])`).join(" + ")};
              }
              word_offset += ${8/p};`}return b})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${s}) {
            var output_value: ${k.type.value} = ${k.type.value}(0);
            for (var b = 0u; b < ${t}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${k.setByIndices(`${k.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`}})):a.compute((e=a.inputs,f=b,E=(D=e[0].dims).length,F=D[E-2],G=f.k,H=f.n,I=D.slice(0,E-2),J=aZ.size(I),K=e[1].dims[2]/4,L=e[0].dataType,M=bu(f.k),N=bu(K),O=bu(H),P=I.concat([F,H]),Q=F>1&&H/O%2==0?2:1,R=aZ.size(P)/O/Q,S=[],T=[J,F,G/M],(U=aZ.convertShape(e[1].dims).slice()).splice(-1,1,K/N),S.push(...bt(T)),S.push(...bt(U)),S.push(...bt(e[2].dims)),4===e.length&&S.push(...bt(aZ.convertShape(e[3].dims))),V=[J,F,H/O],S.push(...bt(V)),{name:"MatMulNBits",shaderCache:{hint:`${f.blockSize};${f.bits};${M};${N};${O};${Q};64`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:P,dataType:L}],dispatchGroup:{x:R},programUniforms:S}),getShaderSource:a=>{let b=T.length,c=bA("a",e[0].dataType,b,M),d=bA("b",12,U.length,N),g=bA("scales",e[2].dataType,e[2].dims.length),h=[c,d,g],i=4===e.length?bA("zero_points",12,e[3].dims.length):void 0;i&&h.push(i);let j=V.length,k=bB("output",e[0].dataType,j,O),l=br(e[0].dataType),m=(()=>{switch(M){case 1:return`array<${l}, 8>`;case 2:return`mat4x2<${l}>`;case 4:return`mat2x4<${l}>`;default:throw Error(`${M}-component is not supported.`)}})(),n=Math.floor(32/f.bits),o=Math.floor(n/8);return`
        var<workgroup> workgroup_shared: array<${k.type.value}, ${64*Q}>;
        ${a.declareVariables(...h,k)}
        ${a.mainStart([64,1,1])}
          let output_indices = ${k.offsetToIndices(`(global_idx / 64) * ${Q}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += 64) {
            //process one block
            var word_offset: u32 = block * ${f.blockSize/M};
            ${(()=>{let a=`
            var col_index = col * ${O};
            ${i?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/f.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,f.bits-1)} for unsigned ${f.bits}-bit quantization.
            let zero_point = ${l}(${Math.pow(2,f.bits-1).toFixed(1)});`}
            `;for(let b=0;b<O*Q;b++)a+=`
            let scale${b} = ${g.getByOffset("col_index * nBlocksPerCol + block")};
            ${i?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${f.bits}u);
            zero_point_word = ${i.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${b} = ${l}((zero_point_word) & ${2===f.bits?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return a})()}
            for (var word: u32 = 0; word < ${K}; word += ${N}) {
              ${(()=>{let a=`col_index = col * ${O};`;for(let b=0;b<O*Q;b++)a+=`
            let b${b}_data = ${d.getByIndices(`${d.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return a+`
            var b_value: u32;
            let b_mask: u32 = ${2===f.bits?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${m};
            var b_dequantized_values: ${m};`})()}
              for (var i: u32 = 0; i < ${N}; i++) {
                ${(()=>{let a="";for(let b=0;b<o;b++){let d=b*f.bits*4,e=d+f.bits;a+=`
          // reuse a data (pass ${b})
            var input_offset${b>0?b:""} = ${0===b?c.indicesToOffset(`${c.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${b>0?b:""}: ${m};
            for (var j${b>0?b:""}: u32 = 0; j${b>0?b:""} < ${8/M}; j${b>0?b:""}++) {
              a_data${b>0?b:""}[j${b>0?b:""}] = ${c.getByOffset(`input_offset${b>0?b:""}`)};
              input_offset${b>0?b:""}++;
            }
          `;for(let c=0;c<O*Q;c++)a+=`
            b_value = ${1===N?`b${c}_data`:`b${c}_data[i]`};
            ${2===f.bits?`{
              let half_word = b_value >> ${16*b}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${d}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${e}u) & b_mask);`}
            b_quantized_values = ${m}(${Array.from({length:4},(a,b)=>`${l}(b_value_lower[${b}]), ${l}(b_value_upper[${b}])`).join(", ")});
            b_dequantized_values = ${1===M?`${m}(${Array.from({length:8},(a,b)=>`(b_quantized_values[${b}] - ${i?`zero_point${c}`:"zero_point"}) * scale${c}`).join(", ")});`:`(b_quantized_values - ${m}(${Array(8).fill(`${i?`zero_point${c}`:"zero_point"}`).join(",")})) * scale${c};`};
            workgroup_shared[local_id.x * ${Q} + ${Math.floor(c/O)}]${O>1?`[${c%O}]`:""} += ${Array.from({length:8/M},(a,c)=>`${1===M?`a_data${b>0?b:""}[${c}] * b_dequantized_values[${c}]`:`dot(a_data${b>0?b:""}[${c}], b_dequantized_values[${c}])`}`).join(" + ")};
          `}return a})()}
                word_offset += ${n/M};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${Q}) {
            var output_value: ${k.type.value} = ${k.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < 64u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${Q};
            }
            ${k.setByIndices(`${k.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`}}))},eJ=a=>bo(a)}),gg=P(()=>{fr(),fu(),fB(),eK=(a,b)=>{let c,d,e,f;var g,h,i=a.inputs;if(!i||i.length<1)throw Error("Too few inputs");if(1!==i[0].dataType&&10!==i[0].dataType)throw Error("Input type must be float or float16.");if(i.length>=2){let a=2*i[0].dims.length===i[1].dims[0];if(4===i.length&&(a=2*i[3].dims[0]===i[1].dims[0]),!a)throw Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}let j=((a,b)=>{if(!(a.length>1))return b;{let c=a[1].getBigInt64Array(),d=a.length>=3&&a[2].data?10===a[2].dataType?a[2].getUint16Array()[0]:a[2].getFloat32Array()[0]:0,e=a[0].dims.length,f=new Int32Array(2*e).fill(0);if(a.length>=4){let b=a[3].getBigInt64Array();for(let a=0;a<b.length;a++)f[Number(b[a])]=Number(c[a]),f[Number(b[a])+e]=Number(c[a+b.length])}else c.forEach((a,b)=>f[Number(b)]=Number(a));let g=[];return f.forEach(a=>g.push(a)),{mode:b.mode,value:d,pads:g}}})(a.inputs,b);a.compute((g=a.inputs,h=j,c=aZ.padShape(g[0].dims.slice(),h.pads),d=g[0].dims,e=[{type:12,data:aZ.size(c)},{type:6,data:h.pads}],f=g.length>=3&&g[2].data,0===h.mode&&e.push({type:f?g[2].dataType:1,data:h.value}),e.push(...bt(g[0].dims,c)),{name:"Pad",shaderCache:{hint:`${h.mode}${f}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:c,dataType:g[0].dataType}],dispatchGroup:{x:Math.ceil(aZ.size(c)/64)},programUniforms:e}),getShaderSource:a=>{let b=bB("output",g[0].dataType,c.length),e=bA("x",g[0].dataType,d.length),i=e.type.value,j=((a,b,c)=>{switch(c.mode){case 0:var d=a,e=b,f=c.pads.length;let g="";for(let a=e-1;a>=0;--a)g+=`
            k = i32(${d.indicesGet("indices",a)}) - ${by("uniforms.pads",a,f)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${by("uniforms.x_shape",a,e)})) {
              break;
            }
            offset += k * i32(${by("uniforms.x_strides",a,e)});
        `;return`
          value = ${d.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${g}
            value = x[offset];
          }
      `;case 1:var h=a,i=b,j=c.pads.length;let k="";for(let a=i-1;a>=0;--a)k+=`
                k = i32(${h.indicesGet("indices",a)}) - ${by("uniforms.pads",a,j)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${by("uniforms.x_shape",a,i)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${by("uniforms.x_shape",a,i)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${by("uniforms.x_strides",a,i)});
            `;return`
              var offset = 0;
              var k = 0;
              ${k}
              value = x[offset];
          `;case 2:var l=a,m=b,n=c.pads.length;let o="";for(let a=m-1;a>=0;--a)o+=`
                k = i32(${l.indicesGet("indices",a)}) - ${by("uniforms.pads",a,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${by("uniforms.x_shape",a,m)})) {
                  k = i32(${by("uniforms.x_shape",a,m)}) - 1;
                }
                offset += k * i32(${by("uniforms.x_strides",a,m)});
            `;return`
              var offset = 0;
              var k = 0;
              ${o}
              value = x[offset];
          `;case 3:var p=a,q=b,r=c.pads.length;let s="";for(let a=q-1;a>=0;--a)s+=`
                k = i32(${p.indicesGet("indices",a)}) - ${by("uniforms.pads",a,r)};
                if (k < 0)  {
                  k += i32(${by("uniforms.x_shape",a,q)}]);
                }
                if (k >= i32(${by("uniforms.x_shape",a,q)})) {
                  k -= i32(${by("uniforms.x_shape",a,q)});
                }
                offset += k * i32(${by("uniforms.x_strides",a,q)});
            `;return`
              var offset = 0;
              var k = 0;
              ${s}
              value = x[offset];
          `;default:throw Error("Invalid mode")}})(b,d.length,h),k=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:h.pads.length}];return 0===h.mode&&k.push({name:"constant_value",type:f?i:"f32"}),`
            ${a.registerUniforms(k).declareVariables(e,b)}
            ${a.mainStart()}
            ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${b.offsetToIndices("global_idx")};

            var value = ${i}(0);
            ${j}
            output[global_idx] = value;
        }`}}),{inputs:[0]})}}),gh=P(()=>{ai(),fr(),fu(),fB(),eL=a=>{if(k.webgpu.validateInputContent&&(!a||1!==a.length))throw Error("Pool ops requires 1 input.")},eM=(a,b,c)=>{let d="NHWC"===b.format,e=a.dims.slice();d&&e.splice(1,0,e.pop());let f=Object.hasOwnProperty.call(b,"dilations"),g=b.kernelShape.slice(),h=b.strides.slice(),i=f?b.dilations.slice():[],j=b.pads.slice();a$.adjustPoolAttributes(c,e,g,h,i,j);let k=a$.computePoolOutputShape(c,e,h,i,g,j,b.autoPad,b.ceilMode),l=Object.assign({},b);f?Object.assign(l,{kernelShape:g,strides:h,pads:j,dilations:i,cacheKey:b.cacheKey}):Object.assign(l,{kernelShape:g,strides:h,pads:j,cacheKey:b.cacheKey});let m=k.slice();return m.push(m.splice(1,1)[0]),[l,d?m:k]},eN=(a,b)=>{let c="NHWC"===b.format,d=[{type:12,data:aZ.size(a)},{type:12,data:aZ.size(b.kernelShape)}],e=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(b.kernelShape.length<=2){let a=b.kernelShape[b.kernelShape.length-1],c=b.strides[b.strides.length-1],f=b.pads[b.pads.length/2-1],g=b.pads[b.pads.length-1],h=!!(f+g);d.push({type:12,data:a},{type:12,data:c},{type:12,data:f},{type:12,data:g}),e.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let i=!1;if(2===b.kernelShape.length){let a=b.kernelShape[b.kernelShape.length-2],c=b.strides[b.strides.length-2],f=b.pads[b.pads.length/2-2],g=b.pads[b.pads.length-2];i=!!(f+g),d.push({type:12,data:a},{type:12,data:c},{type:12,data:f},{type:12,data:g}),e.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[d,e,!0,h,i]}{if(c)throw Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let a=aZ.computeStrides(b.kernelShape);return d.push({type:12,data:a},{type:12,data:b.pads},{type:12,data:b.strides}),e.push({name:"kernelStrides",type:"u32",length:a.length},{name:"pads",type:"u32",length:b.pads.length},{name:"strides",type:"u32",length:b.strides.length}),[d,e,!!b.pads.reduce((a,b)=>a+b),!1,!1]}},eO=(a,b,c,d,e,f,g,h,i,j,k,l)=>{let m="NHWC"===e.format,n=b.type.value,o=bB("output",b.type.tensor,d);if(e.kernelShape.length<=2){let d="",j="",p="",q=c-(m?2:1);if(d=k?`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${q}] = indices[${q}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${q}] < 0 || xIndices[${q}]
                      >= uniforms.x_shape[${q}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${b.indicesToOffset("xIndices")}];
                  ${f}
                }`:`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${q}] = indices[${q}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${b.indicesToOffset("xIndices")}];
                  ${f}
                }`,2===e.kernelShape.length){let a=c-(m?3:2);j=l?`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${a}] = indices[${a}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${a}] < 0 || xIndices[${a}] >= uniforms.x_shape[${a}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${a}] = indices[${a}] * uniforms.sh - uniforms.phStart + j;
                `,p=`
              }
            `}return`
            ${a.registerUniforms(i).declareVariables(b,o)}

            ${a.mainStart()}
              ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${o.offsetToIndices("global_idx")};
              var xIndices = ${o.offsetToIndices("global_idx")};

              var value = ${n}(${h});
              var pad = 0;
              ${j}
              ${d}
              ${p}
              ${g}

              output[global_idx] = value;
            }`}{if(m)throw Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let d=e.kernelShape.length,k=e.pads.length,l="";return l=j?`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${b.indicesToOffset("xIndices")}];
                ${f}
              }`:`
              }
              let x_val = x[${b.indicesToOffset("xIndices")}];
              ${f}
            `,`
            ${a.registerUniforms(i).declareVariables(b,o)}

            ${a.mainStart()}
              ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${o.offsetToIndices("global_idx")};
              var xIndices = ${o.offsetToIndices("global_idx")};

              var offsets: array<u32, ${d}>;

              var value = ${n}(${h});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${d-1}u; j++) {
                  offsets[j] = offset / ${by("uniforms.kernelStrides","j",d)};
                  offset -= offsets[j] * ${by("uniforms.kernelStrides","j",d)};
                }
                offsets[${d-1}] = offset;

                isPad = false;
                for (var j = ${c-d}u; j < ${c}u; j++) {
                  xIndices[j] = indices[j] * ${by("uniforms.strides",`j - ${c-d}u`,d)}
                    + offsets[j - ${c-d}u] - ${by("uniforms.pads","j - 2u",k)};
                  ${l}
              }
              ${g}

              output[global_idx] = value;
            }`}},eP=a=>`${a.format};${a.ceilMode};${a.autoPad};${a.kernelShape.length}`,eQ=a=>({format:a.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][a.auto_pad],ceilMode:a.ceil_mode,kernelShape:a.kernel_shape,strides:a.strides,pads:a.pads}),eR=(a,b,c,d)=>{let[e,f]=eM(b,d,c),g=bA("x",b.dataType,b.dims.length),h=g.type.value,i="";e.countIncludePad?i+=`value /= ${h}(uniforms.kernelSize);`:i+=`value /= ${h}(i32(uniforms.kernelSize) - pad);`;let[j,k,l,m,n]=eN(f,e);return j.push(...bt(b.dims,f)),{name:a,shaderCache:{hint:`${d.cacheKey};${l};${m};${n}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:b.dataType}],dispatchGroup:{x:Math.ceil(aZ.size(f)/64)},programUniforms:j}),getShaderSource:a=>eO(a,g,b.dims.length,f.length,e,"value += x_val;",i,0,k,l,m,n)}},eS=a=>{let b,c=0!==a.count_include_pad,d=eQ(a);if(0!==d.ceilMode)throw Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let e={countIncludePad:c,...d,cacheKey:""};return{...e,cacheKey:(b=e,`${eP(b)};${b.countIncludePad}`)}},eT=(a,b)=>{eL(a.inputs),a.compute(eR("AveragePool",a.inputs[0],!1,b))},eU={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},eV=a=>{let b=a.format;return{format:b,...eU,cacheKey:b}},eW=(a,b)=>{eL(a.inputs),a.compute(eR("GlobalAveragePool",a.inputs[0],!0,b))},eX=(a,b,c,d)=>{let[e,f]=eM(b,d,c),g=`
      value = max(x_val, value);
    `,h=bA("x",b.dataType,b.dims.length),[i,j,k,l,m]=eN(f,e);return i.push(...bt(b.dims,f)),{name:a,shaderCache:{hint:`${d.cacheKey};${k};${l};${m}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:b.dataType}],dispatchGroup:{x:Math.ceil(aZ.size(f)/64)},programUniforms:i}),getShaderSource:a=>eO(a,h,b.dims.length,f.length,e,g,"",10===b.dataType?-65504:-1e5,j,k,l,m)}},eY=(a,b)=>{eL(a.inputs),a.compute(eX("MaxPool",a.inputs[0],!1,b))},eZ=a=>{let b,c=a.storage_order,d=a.dilations,e=eQ(a);if(0!==c)throw Error("column major storage order is not yet supported for MaxPool");if(0!==e.ceilMode)throw Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let f={storageOrder:c,dilations:d,...e,cacheKey:""};return{...f,cacheKey:(b=f,`${eP(b)};${b.storageOrder};${b.dilations}`)}},e$=a=>{let b=a.format;return{format:b,...eU,cacheKey:b}},e_=(a,b)=>{eL(a.inputs),a.compute(eX("GlobalMaxPool",a.inputs[0],!0,b))}}),gi=P(()=>{fr(),fu(),fA(),fB(),e0=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A;((a,b)=>{if(a.length<2||a.length>3)throw Error("DequantizeLinear requires 2 or 3 inputs.");if(3===a.length&&a[1].dims===a[2].dims)throw Error("x-scale and x-zero-point must have the same shape.");if(3===a.length&&a[0].dataType!==a[2].dataType)throw Error("x and x-zero-point must have the same data type.");if(0!==a[1].dims.length&&1!==a[1].dims.length&&a[1].dims.length!==a[0].dims.length)throw Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(a.length>2){if(a[0].dataType!==a[2].dataType)throw Error("x and x-zero-point must have the same data type.");if(a[1].dims.length!==a[2].dims.length)throw Error("scale and zero-point inputs must have the same rank.");if(!a[1].dims.map((b,c)=>b===a[2].dims[c]).reduce((a,b)=>a&&b,!0))throw Error("scale and zero-point inputs must have the same shape.")}if(b.blockSize>0){if(0===a[1].dims.length||1===a[1].dims.length&&1===a[1].dims[0])throw Error("blockSize must be set only for block quantization.");if(!a[1].dims.map((c,d)=>d===b.axis||c===a[0].dims[d]).reduce((a,b)=>a&&b,!0))throw Error("For block qunatization, scale input shape to match the input shape except for the axis");if(a[1].dims.length!==a[0].dims.length)throw Error("For block qunatization the scale input rank must be the same as the x rank.");let c=a[0].dims[b.axis],d=a[1].dims[b.axis];if(b.blockSize<Math.ceil(c/d)||b.blockSize>Math.ceil(c/(d-1)-1))throw Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}})(a.inputs,b),a.compute((c=a.inputs,d=b,e=aZ.normalizeAxis(d.axis,c[0].dims.length),g=3===(f=c[0].dataType),h=c[0].dims,i=c[1].dataType,j=aZ.size(h),l=(k=3===f||2===f)?[Math.ceil(aZ.size(c[0].dims)/4)]:c[0].dims,m=c[1].dims,o=(n=c.length>2?c[2]:void 0)?k?[Math.ceil(aZ.size(n.dims)/4)]:n.dims:void 0,q=!1==(p=0===m.length||1===m.length&&1===m[0])&&1===m.length,r=bu(j),t=(s=p&&(!k||4===r))?r:1,u=bA("input",k?12:f,l.length,s&&!k?r:1),v=bA("scale",i,m.length),w=n?bA("zero_point",k?12:f,o.length):void 0,x=bB("output",i,h.length,t),y=[u,v],w&&y.push(w),z=[l,m],n&&z.push(o),A=[{type:12,data:j/t},{type:12,data:e},{type:12,data:d.blockSize},...bt(...z,h)],{name:"DequantizeLinear",shaderCache:{hint:d.cacheKey,inputDependencies:w?["rank","rank","rank"]:["rank","rank"]},getShaderSource:a=>`
      ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}]).declareVariables(...y,x)}
      ${a.mainStart()}
          ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${x.offsetToIndices("global_idx")};

          // Set input x
          ${k?`
            let input = ${u.getByOffset("global_idx / 4")};
            let x_vec = ${g?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${1===t?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${u.getByOffset("global_idx")};`};

          // Set scale input
          ${p?`let scale_value= ${v.getByOffset("0")}`:q?`
            let scale_index = ${x.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${v.getByOffset("scale_index")};`:`
            var scale_indices: ${v.type.indices} = output_indices;
            let index = ${v.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${v.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${v.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${w?p?k?`
                let zero_point_input = ${w.getByOffset("0")};
                let zero_point_vec =  ${g?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${w.getByOffset("0")}`:q?k?`
                let zero_point_index = ${x.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${w.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${g?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${x.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${w.getByOffset("zero_point_index")};`:k?`
                let zero_point_offset = ${v.indicesToOffset("scale_indices")};
                let zero_point_input = ${w.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${g?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${w.getByIndices("scale_indices")};`:`let zero_point_value = ${k?g?"i32":"u32":u.type.value}(0);`};
      // Compute and write output
      ${x.setByOffset("global_idx",`${x.type.value}(x_value - zero_point_value) * scale_value`)};
      }`,getRunData:()=>({outputs:[{dims:h,dataType:i}],dispatchGroup:{x:Math.ceil(j/t/64),y:1,z:1},programUniforms:A})}))},e1=a=>bo({axis:a.axis,blockSize:a.blockSize})}),gj=P(()=>{ai(),fr(),fB(),e2=a=>{var b,c,d,e;let f,g,h,i=0,j=0,l=0;6===a.inputs[0].dataType?(i=a.inputs[0].getInt32Array()[0],j=a.inputs[1].getInt32Array()[0],l=a.inputs[2].getInt32Array()[0]):1===a.inputs[0].dataType&&(i=a.inputs[0].getFloat32Array()[0],j=a.inputs[1].getFloat32Array()[0],l=a.inputs[2].getFloat32Array()[0]),k.webgpu.validateInputContent&&((a,b,c)=>{if(a===b||a<b&&c<0||a>b&&c>0)throw Error("Range these inputs' contents are invalid.")})(i,j,l),a.compute((b=i,c=j,d=l,e=a.inputs[0].dataType,g=[f=Math.abs(Math.ceil((c-b)/d))],h=[{type:12,data:f},{type:e,data:b},{type:e,data:d},...bt(g)],{name:"Range",shaderCache:{hint:`${e}`},getShaderSource:a=>{let b=bB("output",e,g.length),c=b.type.value;return`
        ${a.registerUniforms([{name:"outputSize",type:"u32"},{name:"start",type:c},{name:"delta",type:c}]).declareVariables(b)}
        ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${c}(global_idx) * uniforms.delta;
      }`},getRunData:()=>({outputs:[{dims:g,dataType:e}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:h})}),{inputs:[]})}}),gk=P(()=>{fr(),fu(),fA(),fB(),e3=a=>bo({reduction:a.reduction}),e4=(a,b)=>{var c,d;let e,f,g,h,i,j;a.compute((c=a.inputs,d=b,e=c[0].dims,f=c[1].dims,g=Math.ceil(aZ.sizeToDimension(f,f.length-1)/1),h=f[f.length-1],i=aZ.sizeFromDimension(e,h),j=[{type:12,data:g},{type:12,data:h},{type:12,data:i},...bt(c[1].dims,c[2].dims,e)],{name:"ScatterND",shaderCache:{hint:`${d.cacheKey}_${d.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:e,dataType:c[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:j}),getShaderSource:a=>{let b=bA("indices",c[1].dataType,c[1].dims.length),f=bA("updates",c[2].dataType,c[2].dims.length,1),g="none"!==d.reduction&&""!==d.reduction?bC("output",c[0].dataType,e.length):bB("output",c[0].dataType,e.length,1);return`
      ${a.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(b,f,g)}
      ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${1===c[0].dims.length?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${((a,b,c,d)=>{if("none"!==a&&"i32"!==d&&"u32"!==d&&"f32"!==d)throw Error(`Input ${d} is not supported with reduction ${a}.`);let e=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,f=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${b}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(a){case"none":return`${b}=${c};`;case"add":return"i32"===d||"u32"===d?`atomicAdd(&${b}, bitcast<${d}>(${c}));`:`
              ${e}bitcast<${d}>(oldValue) + (${c})${f}`;case"max":return"i32"===d||"u32"===d?`atomicMax(&${b}, bitcast<${d}>(${c}));`:`
                ${e}max(bitcast<f32>(oldValue), (${c}))${f}`;case"min":return"i32"===d||"u32"===d?`atomicMin(&${b}, bitcast<${d}>(${c}));`:`${e}min(bitcast<${d}>(oldValue), (${c}))${f}`;case"mul":return`${e}(bitcast<${d}>(oldValue) * (${c}))${f}`;default:throw Error(`Reduction ${a} is not supported.`)}})(d.reduction,"output[data_offset + i]","value",g.type.value)}
  }

      }`}}),{inputs:[a.inputs[1],a.inputs[2]],outputs:[]})}}),gl=P(()=>{fr(),fu(),fA(),fB(),e5=(a,b,c,d)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${a}) * (${b});
  let whole = ${d}(big / (${c}));
  let fract = ${d}(big % (${c})) / ${d}(${c});
  return whole + fract;
`,e6=(a,b,c,d)=>a.rank>d?`
    ${a.indicesSet("input_indices",b,"channel")};
    ${a.indicesSet("input_indices",c,"batch")};
`:"",e7=(a,b)=>{var c,d,e,f,g,h,i,j,k,l,m,n;let o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E=[],F=[],G=[],H=new Uint32Array((o=a.customDataBuffer).buffer,o.byteOffset,1)[0];if(0!==b.antialias)throw Error("Only default value (0) for Antialias attribute is supported");((a,b,c,d,e,f)=>{let[g,h,i]=c>10?[1,2,3]:[-1,a.length>1?1:-1,-1],j=a[0].dims.length;if(g>0&&a.length>g&&a[g].dims.length>0)a[g].getFloat32Array().forEach(a=>f.push(a));else if("tf_crop_and_resize"===b.coordinateTransformMode)throw Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(h>0&&a.length>h&&1===a[h].dims.length&&a[h].dims[0]>0){var k,l,m;let e;if(a[h].getFloat32Array().forEach(a=>d.push(a)),0!==d.length&&d.length!==j&&c>=18&&d.length!==b.axes.length)throw Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");((a,b)=>{if(a.every(a=>a>0||(()=>{throw Error("Resize requires scales input values to be positive")})),a.length>0){if("linear"===b.mode){if(2!==a.length&&3!==a.length&&(4!==a.length||1!==a[0]||1!==a[1])&&(4!==a.length||1!==a[0]||1!==a[3])&&(5!==a.length||1!==a[0]||1!==a[1]))throw Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if("cubic"===b.mode&&2!==a.length&&(4!==a.length||1!==a[0]||1!==a[1])&&(4!==a.length||1!==a[0]||1!==a[3]))throw Error("Resize requires scales input size to be 2 or 4 for cubic mode")}})(d,b),b.axes.length>0&&(k=d,l=b.axes,m=j,l.every(a=>a>=0&&a<m||(()=>{throw Error("Resize requires axes input values to be positive and less than rank")})),e=Array(m).fill(1),l.forEach((a,b)=>e[a]=k[b]),e).forEach((a,b)=>d[b]=a)}if(i>0&&a.length>i&&1===a[i].dims.length&&a[i].dims[0]>0&&(a[i].getBigInt64Array().forEach(a=>e.push(Number(a))),0!==e.length&&e.length!==j&&c>=18&&e.length!==b.axes.length))throw Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(b.axes.length>0){if(0!==d.length&&d.length!==b.axes.length)throw Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(0!==e.length&&e.length!==b.axes.length)throw Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if("u">typeof d&&"u">typeof e&&d.length>0&&e.length>j)throw Error("Resize requires only of scales or sizes to be specified")})(a.inputs,b,H,E,F,G),a.compute((c=a.inputs[0],d=b,e=H,f=E,g=F,h=G,r=c.dims,s=(i=h,j=d.axes,p=Array(k=r.length).fill(0).concat(Array(k).fill(1)),q=0===i.length?p:i.slice(),j.length>0?(j.forEach((a,b)=>{p[a]=q[b],p[b+k]=q[j.length+b]}),p):q),t=((a,b,c,d)=>{let e=[];if(c.length>0)if(d.length>0){if(a.forEach(a=>e.push(a)),Math.max(...d)>a.length)throw Error("axes is out of bound");d.forEach((a,b)=>e[a]=c[b])}else c.forEach(a=>e.push(a));else{if(0===b.length)throw Error("Resize requires either scales or sizes.");e=a.map((a,c)=>Math.round(a*b[c]))}return e})(r,f,g,d.axes),u=f.slice(),0===f.length&&(u=r.map((a,b)=>0===a?1:t[b]/a),"stretch"!==d.keepAspectRatioPolicy&&(l=r,m=u,n=d,v=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(a=>m[a]),Number.MAX_VALUE):Math.min(...m,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(a=>m[a]),5e-324):Math.max(...m,5e-324);default:throw Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})(),m.fill(1,0,m.length),w=l.slice(),n.axes.length>0?(n.axes.forEach(a=>m[a]=v),n.axes.forEach(a=>w[a]=Math.round(l[a]*m[a]))):(m.fill(v,0,m.length),w.forEach((a,b)=>w[b]=Math.round(a*m[b]))),t=w)),x=bB("output",c.dataType,t.length),y=bA("input",c.dataType,r.length),z=aZ.size(t),A=r.length===t.length&&r.every((a,b)=>a===t[b]),B="tf_crop_and_resize"===d.coordinateTransformMode,C=d.extrapolationValue,D=y.type.value,{name:"Resize",shaderCache:{hint:`${d.cacheKey}|${e}|${u.length>0?"cubic"===d.mode?u:u.length:""}|${g.length>0?g:""}|${s.length>0?s:""}|${A}|${"nearest"===d.mode?r.length:r}`,inputDependencies:["rank"]},getShaderSource:a=>{let b,c;return`
      ${A?"":`
      ${b=d.coordinateTransformMode,c=D,`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${c} { `+(()=>{switch(b){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${c}(xResized) / ${c}(xScale);
          } else {
            ${e5("xResized","lengthOriginal","lengthResized",c)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${c}(xResized) + 0.5) / ${c}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${c}(xResized) + 0.5) / ${c}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${e5("xResized","lengthOriginal - 1","lengthResized - 1",c)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${c}(roiStart) * ${c}(lengthOriginal - 1) +
                        (${c}(xResized) * ${c}(roiEnd - roiStart) * ${c}(lengthOriginal - 1)) /
                        ${c}(lengthResized - 1);
                  } else {
                    return 0.5 * ${c}(roiStart + roiEnd) * ${c}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${c}xScale * ${c}(lengthResized);
                  const adjustment = ${c}(lengthResized) / outputWidth;
                  const center = ${c}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${c}(xResized) + 0.5) / ${c}(xScale)) - 0.5;`;case"half_pixel":return`return ((${c}(xResized) + 0.5) / ${c}(xScale)) - 0.5;`;default:throw Error(`Coordinate transform mode ${b} is not supported`)}})()+"}"};
      ${(()=>{switch(d.mode){case"nearest":let a,b,c,f,g,h,i,j,k,l,m,n;return`
              ${a=y,b=r,`
    fn checkInputIndices(input_indices: ${a.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${b.length}; i++) {
        var input_index = ${a.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${by("uniforms.input_shape","i",b.length)}) {
          return false;
        }
      }
      return true;
    }`};
              ${c=d.nearestMode,f=e,g=D,`fn getNearestPixelFromOriginal(xOriginal: ${g}, isDownSample: bool) -> ${g} {`+(()=>{switch(c){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(f<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw Error(`Nearest mode ${c} is not supported`)}})()+"}"};
              ${h=y,i=x,j=r,k=t,l=u.length,m=s.length,n=B,`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${i.type.indices}) -> ${h.type.indices} {
      var input_indices: ${h.type.indices};
      for (var i:u32 = 0; i < ${k.length}; i++) {
        var output_index = ${i.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${by("uniforms.scales","i",l)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${by("uniforms.roi","i",m)};
          var roi_hi = ${by("uniforms.roi",`i + ${j.length}`,m)};
          var input_shape_i = ${by("uniforms.input_shape","i",j.length)};
          var output_shape_i = ${by("uniforms.output_shape","i",k.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${n} || (original_idx >= 0 && original_idx < ${i.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${i.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${h.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`};
              `;case"linear":let o,p,q,v,w;return`
              ${o=x,p=r,q=t,v=u.length,w=s.length,`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${o.type.indices}) -> array<${o.type.value}, ${q.length}> {
      var original_indices: array<${o.type.value}, ${q.length}>;
      for (var i:u32 = 0; i < ${q.length}; i++) {
        var output_index = ${o.indicesGet("output_indices","i")};
        var scale = ${by("uniforms.scales","i",v)};
        var roi_low = ${by("uniforms.roi","i",w)};
        var roi_hi = ${by("uniforms.roi",`i + ${p.length}`,w)};
        if (scale == 1.0) {
          original_indices[i] = ${o.type.value}(output_index);
        } else {
          var input_shape_i = ${by("uniforms.input_shape","i",p.length)};
          var output_shape_i = ${by("uniforms.output_shape","i",q.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`};
              ${(()=>{if(2===r.length||4===r.length)return`${((a,b,c,d,e)=>{let[f,g,h,i]=2===c.length?[-1,0,1,-1]:[0,2,3,1],j=a.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${j} {
      var input_indices: ${a.type.indices};
      ${a.indicesSet("input_indices",g,`max(0, min(row, ${c[g]} - 1))`)};
      ${a.indicesSet("input_indices",h,`max(0, min(col, ${c[h]} - 1))`)};
      ${e6(a,i,f,2)}
      return ${a.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${b.type.indices}) -> ${j} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${j} = originalIndices[${g}];
      var col:${j} = originalIndices[${h}];
      ${d?`if (row < 0 || row > (${c[g]} - 1) || col < 0 || col > (${c[h]} - 1)) {
        return ${e};
      }`:""};
      row = max(0, min(row, ${c[g]} - 1));
      col = max(0, min(col, ${c[h]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${c.length>2?`u32(originalIndices[${i}])`:"0"};
      var batch: u32 =  ${c.length>2?`u32(originalIndices[${f}])`:"0"};
      var x11: ${j} = getInputValue(batch, channel, row1, col1);
      var x12: ${j} = getInputValue(batch, channel, row1, col2);
      var x21: ${j} = getInputValue(batch, channel, row2, col1);
      var x22: ${j} = getInputValue(batch, channel, row2, col2);
      var dx1: ${j} = abs(row - ${j}(row1));
      var dx2: ${j} = abs(${j}(row2) - row);
      var dy1: ${j} = abs(col - ${j}(col1));
      var dy2: ${j} = abs(${j}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`})(y,x,r,B,C)}`;if(3===r.length||5===r.length)return`${((a,b,c,d,e)=>{let[f,g,h,i,j]=3===c.length?[-1,0,1,2,-1]:[0,2,3,4,1],k=a.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${k} {
      var input_indices: ${a.type.indices};
      ${a.indicesSet("input_indices",g,`max(0, min(depth, ${c[g]} - 1))`)};
      ${a.indicesSet("input_indices",h,`max(0, min(height, ${c[h]} - 1))`)};
      ${a.indicesSet("input_indices",i,`max(0, min(width, ${c[i]} - 1))`)};
      ${e6(a,j,f,3)}
      return ${a.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${b.type.indices}) -> ${k} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${k} = originalIndices[${g}];
      var height:${k} = originalIndices[${h}];
      var width:${k} = originalIndices[${i}];
      ${d?`if (depth < 0 || depth > (${c[g]} - 1) || height < 0 || height > (${c[h]} - 1) || width < 0 || (width > ${c[i]} - 1)) {
      return ${e};
        }`:""};

    depth = max(0, min(depth, ${c[g]} - 1));
      height = max(0, min(height, ${c[h]} - 1));
      width = max(0, min(width, ${c[i]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${c.length>3?`u32(originalIndices[${j}])`:"0"};
      var batch: u32 =  ${c.length>3?`u32(originalIndices[${f}])`:"0"};

      var x111: ${k} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${k} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${k} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${k} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${k} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${k} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${k} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${k} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${k} = abs(depth - ${k}(depth1));
      var dx2: ${k} = abs(${k}(depth2) - depth);
      var dy1: ${k} = abs(height - ${k}(height1));
      var dy2: ${k} = abs(${k}(height2) - height);
      var dz1: ${k} = abs(width - ${k}(width1));
      var dz2: ${k} = abs(${k}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`})(y,x,r,B,C)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(2===r.length||4===r.length)return`${((a,b,c,d,e,f,g,h,i,j)=>{let[k,l]=2===c.length?[0,1]:[2,3],m=a.type.value,n=g=>{let l=g===k?"row":"col";return`
      fn ${l}CubicInterpolation(input_indices: ${a.type.indices}, output_indices: ${b.type.indices}) -> ${m} {
        var output_index = ${b.indicesGet("output_indices",g)};
        var originalIdx: ${m} = getOriginalCoordinateFromResizedCoordinate(output_index, ${e[g]},
        ${d[g]}, ${c[g]}, ${f[g]}, ${f[g]} + ${c.length});
        var fractOriginalIdx: ${m} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${h} && (originalIdx < 0 || originalIdx > (${c[g]} - 1))) {
          return ${i};
        }
        var data: array<${m}, 4> = array<${m}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${l}: ${m} = originalIdx + ${m}(i);
          if (${l} < 0 || ${l} >= ${c[g]}) {
            ${j?`coefs[i + 1] = 0.0;
                        continue;`:h?`return ${i};`:`${l} = max(0, min(${l}, ${c[g]} - 1));`};
          }
        var input_indices_copy: ${a.type.indices} = input_indices;
          ${a.indicesSet("input_indices_copy",g,`u32(${l})`)};
          data[i + 1] = ${g===k?a.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${n(k)};
    ${n(l)};
  fn getCubicInterpolationCoefs(s: ${m}) -> array<${m}, 4> {
    var absS = abs(s);
    var coeffs: array<${m}, 4> = array<${m}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${m} = 1.0 - absS;
    var twoMinusAbsS: ${m} = 2.0 - absS;
    var onePlusAbsS: ${m} = 1.0 + absS;
    coeffs[0] = ((${g} * onePlusAbsS - 5 * ${g}) * onePlusAbsS + 8 * ${g}) * onePlusAbsS - 4 * ${g};
    coeffs[1] = ((${g} + 2) * absS - (${g} + 3)) * absS * absS + 1;
    coeffs[2] = ((${g} + 2) * oneMinusAbsS - (${g} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${g} * twoMinusAbsS - 5 * ${g}) * twoMinusAbsS + 8 * ${g}) * twoMinusAbsS - 4 * ${g};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${m}, 4>, coefs: array<${m}, 4>) -> ${m} {
    var coefsSum: ${m} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${b.type.indices}) -> ${m} {
    var input_indices: ${a.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `})(y,x,r,t,u,s,d.cubicCoeffA,B,d.extrapolationValue,d.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${a.registerUniform("output_size","u32").registerUniform("scales","f32",u.length).registerUniform("roi","f32",s.length).declareVariables(y,x)}
      ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${A?"output[global_idx] = input[global_idx];":`
        let output_indices = ${x.offsetToIndices("global_idx")};
        var input_indices: ${y.type.indices};
        ${(()=>{switch(d.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${y.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${d.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${2===r.length||4===r.length?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${d.mode}`)}})()};
`}
      }`},getRunData:()=>({outputs:[{dims:t,dataType:c.dataType}],dispatchGroup:{x:Math.ceil(z/64)},programUniforms:[{type:12,data:z},{type:1,data:u},{type:1,data:s},...bt(r,t)]})}),{inputs:[0]})},e8=a=>{let b=a.antialias,c=a.axes,d=a.coordinateTransformMode,e=a.cubicCoeffA,f=0!==a.excludeOutside,g=a.extrapolationValue,h=a.keepAspectRatioPolicy,i=a.mode,j=""===a.nearestMode?"simple":a.nearestMode;return bo({antialias:b,axes:c,coordinateTransformMode:d,cubicCoeffA:e,excludeOutside:f,extrapolationValue:g,keepAspectRatioPolicy:h,mode:i,nearestMode:j})}}),gm=P(()=>{fr(),fu(),fB(),e9=(a,b)=>{var c,d,e,f;let g,h,i,j,k,l,m,n,o,p,q,r,s;(a=>{if(!a||a.length<3)throw Error("layerNorm requires at least 3 inputs.");let b=a[0],c=a[1],d=a[2];if(b.dataType!==c.dataType||b.dataType!==d.dataType)throw Error("All inputs must have the same data type");if(3!==b.dims.length&&2!==b.dims.length)throw Error("Input must be 2D or 3D");if(3!==c.dims.length&&2!==c.dims.length)throw Error("Skip must be 2D or 3D");let e=b.dims[b.dims.length-1],f=b.dims[b.dims.length-2];if(c.dims[c.dims.length-1]!==e)throw Error("Skip must have the same hidden size as input");if(c.dims[c.dims.length-2]!==f)throw Error("Skip must have the same sequence length as input");if(1!==d.dims.length)throw Error("Gamma must be 1D");if(d.dims[d.dims.length-1]!==e)throw Error("Gamma must have the same hidden size as input");if(a.length>3){let b=a[3];if(1!==b.dims.length)throw Error("Beta must be 1D");if(b.dims[b.dims.length-1]!==e)throw Error("Beta must have the same hidden size as input")}if(a.length>4){let b=a[4];if(1!==b.dims.length)throw Error("Bias must be 1D");if(b.dims[b.dims.length-1]!==e)throw Error("Bias must have the same hidden size as input")}})(a.inputs);let t=[0];a.outputCount>1&&t.push(-3),a.outputCount>2&&t.push(-3),a.outputCount>3&&t.push(3),a.compute((c=a.inputs,d=b,e=a.outputCount,f=!1,g=d.simplified,h=c[0].dims,i=aZ.size(h),j=h.slice(-1)[0],k=f?h.slice(0,-1).concat(1):[],l=!g&&c.length>3,m=c.length>4,n=f&&e>1,o=f&&e>2,p=e>3,r=[{type:12,data:i},{type:12,data:q=bu(j)},{type:12,data:j},{type:1,data:d.epsilon}],s=[{dims:h,dataType:c[0].dataType}],e>1&&s.push({dims:k,dataType:1}),e>2&&s.push({dims:k,dataType:1}),e>3&&s.push({dims:h,dataType:c[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${q};${n};${o};${p}`,inputDependencies:c.map((a,b)=>"type")},getShaderSource:a=>{let b=[bA("x",c[0].dataType,c[0].dims,q),bA("skip",c[1].dataType,c[1].dims,q),bA("gamma",c[2].dataType,c[2].dims,q)];l&&b.push(bA("beta",c[3].dataType,c[3].dims,q)),m&&b.push(bA("bias",c[4].dataType,c[4].dims,q)),b.push(bB("output",c[0].dataType,h,q)),n&&b.push(bB("mean_output",1,k)),o&&b.push(bB("inv_std_output",1,k)),p&&b.push(bB("input_skip_bias_sum",c[0].dataType,h,q));let d=br(c[0].dataType),e=br(1,q);return`

      ${a.registerUniforms([{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}]).declareVariables(...b)}
      var<workgroup> sum_shared : array<${e}, 64>;
      var<workgroup> sum_squared_shared : array<${e}, 64>;

      ${a.mainStart([64,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / 64;

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / 64;
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == 63) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${m?"bias[offset1d + i]":d+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${p?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${bw(d,q,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = 64;
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${bx("sum",q)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${bx("square_sum",q)} / f32(uniforms.hidden_size) ${g?"":"- mean * mean"} + uniforms.epsilon);
        ${n?"mean_output[global_idx] = mean;":""}
        ${o?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${g?"":`- ${d}(mean)`}) *
            ${d}(inv_std_dev) * gamma[offset1d + i]
            ${l?"+ beta[offset1d + i]":""};
        }
      }`},getRunData:()=>({outputs:s,dispatchGroup:{x:Math.ceil(i/j)},programUniforms:r})}),{outputs:t})}}),gn=P(()=>{fr(),fu(),fA(),fB(),fa=(a,b)=>{let c=[];if(a.length>b)if(7===a[b].dataType)a[b].getBigInt64Array().forEach(a=>c.push(Number(a)));else if(6===a[b].dataType)a[b].getInt32Array().forEach(a=>c.push(Number(a)));else throw Error(`Input ${b} must be an array of int32 or int64`);return c},fb=(a,b,c,d,e)=>{let f=a;return a<0&&(f+=c[d[b]]),e[b]<0?Math.max(0,Math.min(f,c[d[b]]-1)):Math.max(0,Math.min(f,c[d[b]]))},fc=(a,b)=>{var c=a.inputs,d=b;if(!c||c.length<1)throw Error("too few inputs");if(0!==d.axes.length){if(d.axes.length!==d.starts.length||d.axes.length!==d.ends.length)throw Error("axes, starts and ends must have the same length")}else if(d.starts.length!==d.ends.length)throw Error("starts and ends must have the same length");c.slice(1).forEach((a,b)=>{if(6!==c[b+1].dataType&&7!==c[b+1].dataType)throw Error(`Input ${b} must be an array of int32 or int64`)});let e=((a,b)=>{if(!(a.length>1))return b;{let b=fa(a,1),c=fa(a,2),d=fa(a,3);return 0===d.length&&(d=[...Array(a[0].dims.length).keys()]),bo({starts:b,ends:c,axes:d})}})(a.inputs,b);a.compute(((a,b)=>{let c=a[0].dims,d=aZ.size(c),e=b.axes.length>0?aZ.normalizeAxes(b.axes,c.length):[...Array(c.length).keys()],f=fa(a,4);f.forEach(a=>0!==a||(()=>{throw Error("step cannot be 0")})),0===f.length&&(f=Array(e.length).fill(1));let g=b.starts.map((a,b)=>fb(a,b,c,e,f)),h=b.ends.map((a,b)=>fb(a,b,c,e,f));if(e.length!==g.length||e.length!==h.length)throw Error("start, ends and axes should have the same number of elements");if(e.length!==c.length)for(let a=0;a<c.length;++a)e.includes(a)||(g.splice(a,0,0),h.splice(a,0,c[a]),f.splice(a,0,1));let i=f.map(a=>Math.sign(a));f.forEach((a,b,c)=>{if(a<0){let d=(h[b]-g[b])/a,e=g[b],i=e+d*f[b];g[b]=i,h[b]=e,c[b]=-a}});let j=c.slice(0);e.forEach((a,b)=>{j[a]=Math.ceil((h[a]-g[a])/f[a])});let k={dims:j,dataType:a[0].dataType},l=bB("output",a[0].dataType,j.length),m=bA("input",a[0].dataType,a[0].dims.length),n=aZ.size(j),o=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:g.length},{name:"signs",type:"i32",length:i.length},{name:"steps",type:"u32",length:f.length}],p=[{type:12,data:n},{type:12,data:g},{type:6,data:i},{type:12,data:f},...bt(a[0].dims,j)];return{name:"Slice",shaderCache:{hint:`${i.length}_${g.length}_${f.length}`,inputDependencies:["rank"]},getShaderSource:a=>{let b,d,e;return`
      ${a.registerUniforms(o).declareVariables(m,l)}
        ${b=m,d=l,e=c,`fn calculateInputIndices(output_indices: ${d.type.indices}) -> ${b.type.indices} {
          var input_indices: ${b.type.indices};
          var carry = 0u;
          for (var i = ${e.length-1}; i >= 0; i--) {
            let input_shape_i = ${by("uniforms.input_shape","i",e.length)};
            let steps_i = ${by("uniforms.steps","i",e.length)};
            let signs_i = ${by("uniforms.signs","i",e.length)};
            let starts_i = ${by("uniforms.starts","i",e.length)};
            var output_index = ${d.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${b.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`}
        ${a.mainStart()}
          ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${l.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${l.setByOffset("global_idx",m.getByIndices("input_indices"))}
      }`},getRunData:()=>({outputs:[k],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p})}})(a.inputs,e),{inputs:[0]})},fd=a=>{let b=a.starts,c=a.ends,d=a.axes;return bo({starts:b,ends:c,axes:d})}}),go=P(()=>{fr(),fu(),fA(),fC(),fB(),fe=(a,b)=>{var c,d;let e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w;(a=>{if(!a||1!==a.length)throw Error("Softmax op requires 1 input.")})(a.inputs),c=a,d=b,f=(e=c.inputs[0]).dims,g=aZ.size(f),h=f.length,j=(i=aZ.normalizeAxis(d.axis,h))<f.length-1,l=[],j?((l=Array.from({length:h},(a,b)=>b))[i]=h-1,l[h-1]=i,k=c.compute(bH(e,l),{inputs:[e],outputs:[-1]})[0]):k=e,o=g/(n=(m=k.dims)[h-1]),p=bu(n),q=n/p,r=64,1===o&&(r=256),s=bA("x",k.dataType,k.dims,p),t=bB("result",k.dataType,k.dims,p),u=s.type.value,v="f32"===br(k.dataType)?`var threadMax = ${u}(-3.4028234663852886e+38f);`:`var threadMax = ${u}(-65504.0h);`,w=c.compute({name:"Softmax",shaderCache:{hint:`${p};${r}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:m,dataType:k.dataType}],dispatchGroup:{x:o},programUniforms:[{type:6,data:q}]}),getShaderSource:a=>{let b;return`
      var<workgroup> rowMaxShared : ${u};
      var<workgroup> rowSumShared : ${u};
      var<workgroup> threadShared : array<${u}, ${r}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${u} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${u}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${a.registerUniform("packedCols","i32").declareVariables(s,t)}
      ${a.mainStart(r)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${r};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${v}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${u}(${b="threadShared[0]",4===p?`max(max(${b}.x, ${b}.y), max(${b}.z, ${b}.w))`:2===p?`max(${b}.x, ${b}.y)`:3===p?`max(max(${b}.x, ${b}.y), ${b}.z)`:b});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${u}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${u}(${bx("threadShared[0]",p)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${u}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`}},{inputs:[k],outputs:[j?-1:0]})[0],j&&c.compute(bH(w,l),{inputs:[w]})},ff=a=>bo({axis:a.axis})}),gp=P(()=>{fr(),fu(),fB(),fg=a=>Array.from(a.getBigInt64Array(),Number),fh=a=>{var b;let c,d,e,f,g,h,i;(a=>{if(!a||2!==a.length)throw Error("Tile requires 2 inputs.");if(1!==a[0].dataType&&10!==a[0].dataType&&6!==a[0].dataType&&12!==a[0].dataType)throw Error("Tile only support float, float16, int32, and uint32 data types");if(7!==a[1].dataType)throw Error("Tile `repeats` input should be of int64 data type");if(1!==a[1].dims.length)throw Error("Tile `repeats` input should be 1-D");if(fg(a[1]).length!==a[0].dims.length)throw Error("Tile `repeats` input should have same number of elements as rank of input data tensor")})(a.inputs),a.compute((c=(b=a.inputs)[0].dims,e=((a,b)=>{let c=[];for(let d=0;d<a.length;++d)c.push(a[d]*b[d]);return c})(c,d=fg(b[1])),f=aZ.size(e),g=b[0].dataType,h=bA("input",g,c.length),i=bB("output",g,e.length),{name:"Tile",shaderCache:{hint:`${d}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:e,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...bt(b[0].dims,e)]}),getShaderSource:a=>`
      const inputShape = ${h.indices(...c)};
      ${a.registerUniform("output_size","u32").declareVariables(h,i)}
      ${a.mainStart()}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${i.offsetToIndices("global_idx")};
      var input_indices: ${h.type.indices};
      for (var i = 0; i < ${c.length}; i++) {
        let input_dim_i = ${h.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${i.indicesGet("output_indices","i")}  % input_dim_i;

        ${h.indicesSet("input_indices","i","input_dim_value")}
      }
      ${i.setByOffset("global_idx",h.getByIndices("input_indices"))}
    }`}),{inputs:[0]})}}),gq=P(()=>{fr(),fu(),fB(),fi=a=>{a.compute((a=>{let b=a[1].dims,c=a[2].dims,d=a[0].dims,e=a[1].dataType,f=!(aZ.areEqual(b,c)&&aZ.areEqual(c,d)),g=b,h=aZ.size(b);if(f){let a=aY.calcShape(aY.calcShape(b,c,!1),d,!1);if(!a)throw Error("Can't perform where op on the given tensors");g=a,h=aZ.size(g)}let i=Math.ceil(h/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:b=>((a,b,c,d,e)=>{let f=bB("output_data",e,c.length,4),g=bA("a_data",b[1].dataType,b[1].dims.length,4),h=bA("b_data",b[2].dataType,b[2].dims.length,4),i=bA("c_data",b[0].dataType,b[0].dims.length,4),j,k=(a,b,c)=>`select(${b}, ${a}, ${c})`;if(d){let a=(a,b,c="")=>{let d=`a_data[index_a${b}][component_a${b}]`,e=`b_data[index_b${b}][component_b${b}]`,j=`bool(c_data[index_c${b}] & (0xffu << (component_c${b} * 8)))`;return`
            let output_indices${b} = ${f.offsetToIndices(`global_idx * 4u + ${b}u`)};
            let offset_a${b} = ${g.broadcastedIndicesToOffset(`output_indices${b}`,f)};
            let offset_b${b} = ${h.broadcastedIndicesToOffset(`output_indices${b}`,f)};
            let offset_c${b} = ${i.broadcastedIndicesToOffset(`output_indices${b}`,f)};
            let index_a${b} = offset_a${b} / 4u;
            let index_b${b} = offset_b${b} / 4u;
            let index_c${b} = offset_c${b} / 4u;
            let component_a${b} = offset_a${b} % 4u;
            let component_b${b} = offset_b${b} % 4u;
            let component_c${b} = offset_c${b} % 4u;
            ${a}[${b}] = ${c}(${k(d,e,j)});
          `};j=9===e?`
            var data = vec4<u32>(0);
            ${a("data",0,"u32")}
            ${a("data",1,"u32")}
            ${a("data",2,"u32")}
            ${a("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:`
            ${a("output_data[global_idx]",0)}
            ${a("output_data[global_idx]",1)}
            ${a("output_data[global_idx]",2)}
            ${a("output_data[global_idx]",3)}
          `}else j=f.setByOffset("global_idx",k(g.getByOffset("global_idx"),h.getByOffset("global_idx"),i.getByOffset("global_idx")));return`
        ${a.registerUniform("vec_size","u32").declareVariables(i,g,h,f)}
        ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${j}
      }`})(b,a,g,f,e),getRunData:()=>({outputs:[{dims:g,dataType:e}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:i},...bt(d,b,c,g)]})}})(a.inputs))}}),gr=P(()=>{fF(),fG(),fH(),fI(),fK(),fL(),fM(),fV(),fX(),fY(),fZ(),f$(),f_(),f0(),f1(),f2(),f3(),f4(),f5(),f6(),f7(),gb(),gc(),gd(),ge(),gf(),f8(),gg(),gh(),gi(),gj(),gk(),fE(),gl(),ga(),gm(),gn(),go(),f9(),gp(),fC(),fJ(),gq(),fj=new Map([["Abs",[cn]],["Acos",[co]],["Acosh",[cp]],["Add",[c3]],["ArgMax",[cf,cg]],["ArgMin",[ce,cg]],["Asin",[cq]],["Asinh",[cr]],["Atan",[cs]],["Atanh",[ct]],["Attention",[cj]],["AveragePool",[eT,eS]],["BatchNormalization",[ck]],["BiasAdd",[cl]],["BiasSplitGelu",[c1]],["Cast",[cv,cu]],["Ceil",[cx]],["Clip",[cw]],["Concat",[dd,de]],["Conv",[dF,dD]],["ConvTranspose",[dM,dK]],["Cos",[cy]],["Cosh",[cz]],["CumSum",[dN,dO]],["DepthToSpace",[dP,dQ]],["DequantizeLinear",[e0,e1]],["DFT",[dZ,d$]],["Div",[c4]],["Einsum",[d5,d6]],["Elu",[cB,cA]],["Equal",[c5]],["Erf",[cD]],["Exp",[cE]],["Expand",[d8]],["FastGelu",[d9]],["Floor",[cF]],["FusedConv",[dF,dD]],["Gather",[eb,ea]],["GatherElements",[eh,eg]],["GatherBlockQuantized",[ee,ef]],["GatherND",[ec,ed]],["Gelu",[cG]],["Gemm",[ej,ei]],["GlobalAveragePool",[eW,eV]],["GlobalMaxPool",[e_,e$]],["Greater",[c9]],["GreaterOrEqual",[db]],["GridSample",[ep,eq]],["GroupQueryAttention",[eD]],["HardSigmoid",[cO,cN]],["HardSwish",[cP]],["InstanceNormalization",[eF]],["LayerNormalization",[eG]],["LeakyRelu",[cH,cA]],["Less",[da]],["LessOrEqual",[dc]],["Log",[c$]],["MatMul",[eH]],["MatMulNBits",[eI,eJ]],["MaxPool",[eY,eZ]],["Mul",[c6]],["MultiHeadAttention",[ev,es]],["Neg",[cJ]],["Not",[cI]],["Pad",[eK]],["Pow",[c7]],["QuickGelu",[c0,cA]],["Range",[e2]],["Reciprocal",[cK]],["ReduceMin",[b8]],["ReduceMean",[b3]],["ReduceMax",[b7]],["ReduceSum",[ca]],["ReduceProd",[b9]],["ReduceL1",[b4]],["ReduceL2",[b5]],["ReduceLogSum",[cc]],["ReduceLogSumExp",[b6]],["ReduceSumSquare",[cb]],["Relu",[cL]],["Resize",[e7,e8]],["RotaryEmbedding",[eA]],["ScatterND",[e4,e3]],["Sigmoid",[cM]],["Sin",[cQ]],["Sinh",[cR]],["Slice",[fc,fd]],["SkipLayerNormalization",[e9]],["Split",[ex,ey]],["Sqrt",[cS]],["Softmax",[fe,ff]],["Sub",[c8]],["Tan",[cT]],["Tanh",[cV]],["ThresholdedRelu",[cZ,cA]],["Tile",[fh]],["Transpose",[bI,bJ]],["Where",[fi]]])}),gs=P(()=>{ai(),ft(),fB(),fk=class{constructor(a){this.backend=a,this.repo=new Map,this.attributesBound=!1}getArtifact(a){return this.repo.get(a)}setArtifact(a,b){this.repo.set(a,b)}run(a,b,c,d,e){D(a.programInfo.name);let f=this.backend.device,g=this.backend.getComputePassEncoder();this.backend.writeTimestamp(2*this.backend.pendingDispatchNumber);let h=[];for(let a of b)h.push({binding:h.length,resource:{buffer:a.buffer}});for(let a of c)h.push({binding:h.length,resource:{buffer:a.buffer}});e&&h.push({binding:h.length,resource:e});let i=f.createBindGroup({layout:a.computePipeline.getBindGroupLayout(0),entries:h,label:a.programInfo.name});if("capturing"===this.backend.sessionStatus){let b={kernelId:this.backend.currentKernelId,computePipeline:a.computePipeline,bindGroup:i,dispatchGroup:d};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(b)}g.setPipeline(a.computePipeline),g.setBindGroup(0,i),g.dispatchWorkgroups(...d),this.backend.writeTimestamp(2*this.backend.pendingDispatchNumber+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||"at-passes"===this.backend.queryType)&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),E(a.programInfo.name)}dispose(){}build(a,b){D(a.name);let c=this.backend.device,d=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(a=>{c.features.has(a.feature)&&d.push(`enable ${a.extension};`)});let e=bF(b,this.backend.device.limits),f=a.getShaderSource(e),g=`${d.join(`
`)}
${e.additionalImplementations}
${f}`,h=c.createShaderModule({code:g,label:a.name});aW("verbose",()=>`[WebGPU] ${a.name} shader code: ${g}`);let i=c.createComputePipeline({compute:{module:h,entryPoint:"main"},layout:"auto",label:a.name});return E(a.name),{programInfo:a,computePipeline:i,uniformVariablesInfo:e.variablesInfo}}normalizeDispatchGroupSize(a){let b="number"==typeof a?a:a.x,c="number"==typeof a?1:a.y||1,d="number"==typeof a?1:a.z||1,e=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(b<=e&&c<=e&&d<=e)return[b,c,d];let f=b*c*d,g=Math.ceil(Math.sqrt(f));if(!(g>e))return[g,g,1];if((g=Math.ceil(Math.cbrt(f)))>e)throw Error("Total dispatch size exceeds WebGPU maximum.");return[g,g,g]}}}),gt={};Q(gt,{WebGpuBackend:()=>gv});var gu,gv,gw=P(()=>{ai(),fr(),ft(),fv(),fz(),gr(),gs(),gu=class{constructor(a){a&&(this.architecture=a.architecture,this.vendor=a.vendor)}isArchitecture(a){return this.architecture===a}isVendor(a){return this.vendor===a}},gv=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(null===this.currentKernelId)throw Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let a=this.kernelCustomData.get(this.currentKernelId);return a||(a={},this.kernelCustomData.set(this.currentKernelId,a)),a}async initialize(a,b){this.env=a;let c=[],d={requiredLimits:{maxComputeWorkgroupStorageSize:b.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:b.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:b.limits.maxStorageBufferBindingSize,maxBufferSize:b.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:b.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:b.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:b.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:b.limits.maxComputeWorkgroupSizeZ},requiredFeatures:c},e=a=>b.features.has(a)&&c.push(a)&&!0;e("chromium-experimental-timestamp-query-inside-passes")||e("timestamp-query"),e("shader-f16"),e("subgroups"),this.device=await b.requestDevice(d);let f=b.info??("function"==typeof b.requestAdapterInfo?await b.requestAdapterInfo():void 0);this.adapterInfo=new gu(f),this.gpuDataManager=bm(this),this.programManager=new fk(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,aV(a.logLevel,!!a.debug),this.device.onuncapturederror=a=>{a.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${a.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:b,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){"u">typeof this.querySet&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let a=this.getCommandEncoder(),b={};"at-passes"===this.queryType&&(b.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:2*this.pendingDispatchNumber,endOfPassWriteIndex:2*this.pendingDispatchNumber+1}),this.computePassEncoder=a.beginComputePass(b)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){let a;this.commandEncoder&&(D(),this.endComputePass(),"none"!==this.queryType&&(this.commandEncoder.resolveQuerySet(this.querySet,0,2*this.pendingDispatchNumber,this.queryResolveBuffer,0),a=this.device.createBuffer({size:2*this.pendingDispatchNumber*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(a,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,a,0,2*this.pendingDispatchNumber*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,"none"!==this.queryType&&a.mapAsync(GPUMapMode.READ).then(()=>{let b=new BigUint64Array(a.getMappedRange()),c=this.pendingQueries.get(a);for(let a=0;a<b.length/2;a++){let d=c[a],e=d.kernelId,f=this.kernels.get(e),g=f.kernelType,h=f.kernelName,i=d.programName,j=d.inputTensorViews,k=d.outputTensorViews,l=b[2*a],m=b[2*a+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=l);let n=Number(l-this.queryTimeBase),o=Number(m-this.queryTimeBase);if(!Number.isSafeInteger(n)||!Number.isSafeInteger(o))throw RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:j.map(a=>({dims:a.dims,dataType:aK(a.dataType)})),outputsMetadata:k.map(a=>({dims:a.dims,dataType:aK(a.dataType)})),kernelId:e,kernelType:g,kernelName:h,programName:i,startTime:n,endTime:o});else{let a="";j.forEach((b,c)=>{a+=`input[${c}]: [${b.dims}] | ${aK(b.dataType)}, `});let b="";k.forEach((a,c)=>{b+=`output[${c}]: [${a.dims}] | ${aK(a.dataType)}, `}),console.log(`[profiling] kernel "${e}|${g}|${h}|${i}" ${a}${b}start time: ${n} ns, execution time: ${o-n} ns`)}B("GPU",`${i}::${l}::${m}`)}a.unmap(),this.pendingQueries.delete(a)}),E())}run(a,b,c,d,e,f){var g,h,i;let j,k;D(a.name);let l=[];for(let a=0;a<b.length;++a){let c=b[a].data;if(0===c)continue;let d=this.gpuDataManager.get(c);if(!d)throw Error(`no GPU data for input: ${c}`);l.push(d)}let{outputs:m,dispatchGroup:n,programUniforms:o}=a.getRunData(b),p=0===c.length?m.map((a,b)=>b):c;if(p.length!==m.length)throw Error(`Output size ${p.length} must be equal to ${m.length}.`);let q=[],r=[];for(let a=0;a<m.length;++a){if(!Number.isInteger(p[a])||p[a]<-3||p[a]>=f)throw Error(`Invalid output index: ${p[a]}`);if(-3===p[a])continue;let b=-1===p[a],c=-2===p[a],g=b||c?e(m[a].dataType,m[a].dims):d(p[a],m[a].dataType,m[a].dims);if(q.push(g),0===g.data)continue;let h=this.gpuDataManager.get(g.data);if(!h)throw Error(`no GPU data for output: ${g.data}`);if(b&&this.temporaryData.push(h),c){let a=this.kernelPersistentData.get(this.currentKernelId);a||(a=[],this.kernelPersistentData.set(this.currentKernelId,a)),a.push(h)}r.push(h)}if(l.length!==b.length||r.length!==q.length){if(0===r.length)return E(a.name),q;throw Error(`Program ${a.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}if(o){let a=0,b=[];o.forEach(c=>{let d="number"==typeof c.data?[c.data]:c.data;if(0===d.length)return;let e=10===c.type?2:4,f,g;10===c.type?(g=d.length>4?16:d.length>2?8:d.length*e,f=d.length>4?16:e*d.length):(g=d.length<=2?d.length*e:16,f=16),a=Math.ceil(a/g)*g,b.push(a);let h=10===c.type?8:4;a+=d.length>4?Math.ceil(d.length/h)*f:d.length*e});let c=new ArrayBuffer(a=16*Math.ceil(a/16));o.forEach((a,d)=>{let e=b[d],f="number"==typeof a.data?[a.data]:a.data;if(6===a.type)new Int32Array(c,e,f.length).set(f);else if(12===a.type)new Uint32Array(c,e,f.length).set(f);else if(10===a.type)new Uint16Array(c,e,f.length).set(f);else if(1===a.type)new Float32Array(c,e,f.length).set(f);else throw Error(`Unsupported uniform type: ${aK(a.type)}`)});let d=this.gpuDataManager.create(a,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(d.buffer,0,c,0,a),this.gpuDataManager.release(d.id),j={offset:0,size:a,buffer:d.buffer}}let s=this.programManager.normalizeDispatchGroupSize(n),t=(g=a,h=b,i=1===s[1]&&1===s[2],k=g.name,g.shaderCache?.hint&&(k+="["+g.shaderCache.hint+"]"),k+=":"+i+`:${((a,b)=>{if(b.length!==a.length)throw Error(`inputDependencies length ${b.length} is not equal to inputTensors length ${a.length}.`);let c=[];for(let d=0;d<a.length;++d){let e=a[d].dataType;switch(b[d]){case"none":c.push("");break;case"type":c.push(`${e}`);break;case"rank":{let b=a[d].dims.length;c.push(`${e};${b}`);break}case"dims":{let b=a[d].dims.join(",");c.push(`${e};${b}`);break}default:throw Error(`unsupported input dependency: ${b[d]}`)}}return c.join("|")})(h,g.shaderCache?.inputDependencies??Array(h.length).fill("dims"))}`),u=this.programManager.getArtifact(t);if(u||(u=this.programManager.build(a,s),this.programManager.setArtifact(t,u),aW("info",()=>`[artifact] key: ${t}, programName: ${a.name}`)),o&&u.uniformVariablesInfo){if(o.length!==u.uniformVariablesInfo.length)throw Error(`Uniform variables count mismatch: expect ${u.uniformVariablesInfo.length}, got ${o.length} in program "${u.programInfo.name}".`);for(let a=0;a<o.length;a++){let b=o[a],c=b.type,d="number"==typeof b.data?1:b.data.length,[e,f]=u.uniformVariablesInfo[a];if(c!==e||d!==f)throw Error(`Uniform variable ${a} mismatch: expect type ${e} with size ${f}, got type ${c} with size ${d} in program "${u.programInfo.name}".`)}}if(aW("info",()=>`[ProgramManager] run "${a.name}" (key=${t}) with ${s[0]}x${s[1]}x${s[2]}`),"none"!==this.queryType||"capturing"===this.sessionStatus){let a={kernelId:this.currentKernelId,programName:u.programInfo.name,inputTensorViews:b,outputTensorViews:q};this.pendingKernels.push(a),"capturing"===this.sessionStatus&&this.capturedPendingKernels.get(this.currentSessionId).push(a)}return this.programManager.run(u,l,r,s,j),E(a.name),q}upload(a,b){this.gpuDataManager.upload(a,b)}memcpy(a,b){this.gpuDataManager.memcpy(a,b)}async download(a,b){await this.gpuDataManager.download(a,b)}alloc(a){return this.gpuDataManager.create(a).id}free(a){return this.gpuDataManager.release(a)}createKernel(a,b,c,d){let e=fj.get(a);if(!e)throw Error(`kernel not implemented: ${a}`);let f={kernelType:a,kernelName:d,kernelEntry:e[0],attributes:[e[1],c]};this.kernels.set(b,f)}releaseKernel(a){let b=this.kernelPersistentData.get(a);if(b){for(let a of b)this.gpuDataManager.release(a.id);this.kernelPersistentData.delete(a)}this.kernelCustomData.delete(a),this.kernels.delete(a)}computeKernel(a,b,c){let d=this.kernels.get(a);if(!d)throw Error(`kernel not created: ${a}`);let e=d.kernelType,f=d.kernelName,g=d.kernelEntry,h=d.attributes;if(null!==this.currentKernelId)throw Error(`kernel "[${e}] ${f}" is not allowed to be called recursively`);this.currentKernelId=a,h[0]&&(h[1]=h[0](h[1]),h[0]=void 0),aW("info",()=>`[WebGPU] Start to run kernel "[${e}] ${f}"...`);let i=this.env.debug;this.temporaryData=[];try{return i&&this.device.pushErrorScope("validation"),g(b,h[1]),0}catch(a){return c.push(Promise.resolve(`[WebGPU] Kernel "[${e}] ${f}" failed. ${a}`)),1}finally{for(let a of(i&&c.push(this.device.popErrorScope().then(a=>a?`GPU validation error for kernel "[${e}] ${f}": ${a.message}`:null)),this.temporaryData))this.gpuDataManager.release(a.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(a,b,c,d){let e=this.sessionExternalDataMapping.get(a);e||(e=new Map,this.sessionExternalDataMapping.set(a,e));let f=e.get(b),g=this.gpuDataManager.registerExternalBuffer(c,d,f);return e.set(b,[g,c]),g}unregisterBuffers(a){let b=this.sessionExternalDataMapping.get(a);b&&(b.forEach(a=>this.gpuDataManager.unregisterExternalBuffer(a[0])),this.sessionExternalDataMapping.delete(a))}getBuffer(a){let b=this.gpuDataManager.get(a);if(!b)throw Error(`no GPU data for buffer: ${a}`);return b.buffer}createDownloader(a,b,c){return async()=>{let d=await bk(this,a,b);return a2(d.buffer,c)}}writeTimestamp(a){"inside-passes"===this.queryType&&this.computePassEncoder.writeTimestamp(this.querySet,a)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),"none"!==this.queryType&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:2*this.maxDispatchNumber}),this.queryResolveBuffer=this.device.createBuffer({size:2*this.maxDispatchNumber*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){aW("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){aW("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){aW("info","replay"),this.sessionStatus="replaying";let a=this.capturedCommandList.get(this.currentSessionId),b=this.capturedPendingKernels.get(this.currentSessionId),c=a.length;this.pendingKernels=[];for(let d=0;d<c;d++){let c=this.getComputePassEncoder(),e=a[d];this.writeTimestamp(2*this.pendingDispatchNumber),c.setPipeline(e.computePipeline),c.setBindGroup(0,e.bindGroup),c.dispatchWorkgroups(...e.dispatchGroup),this.writeTimestamp(2*this.pendingDispatchNumber+1),this.pendingDispatchNumber++,"none"!==this.queryType&&this.pendingKernels.push(b[d]),(this.pendingDispatchNumber>=this.maxDispatchNumber||"at-passes"===this.queryType)&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(a){this.unregisterBuffers(a),this.capturedCommandList.has(a)&&this.capturedCommandList.delete(a),this.capturedPendingKernels.has(a)&&this.capturedPendingKernels.delete(a),this.gpuDataManager.onReleaseSession(a)}onRunStart(a){this.currentSessionId=a,this.setQueryType()}}}),gx={};Q(gx,{init:()=>gA});var gy,gz,gA,gB,gC,gD,gE,gF,gG,gH,gI,gJ,gK,gL,gM,gN,gO,gP,gQ,gR,gS,gT,gU,gV,gW,gX,gY,gZ,g$,g_,g0,g1,g2,g3,g4,g5=P(()=>{fr(),ft(),fu(),fx(),gy=class a{constructor(a,b,c,d){this.module=a,this.dataType=b,this.data=c,this.dims=d}getFloat32Array(){if(1!==this.dataType)throw Error("Invalid data type");let a=aZ.size(this.dims);return 0===a?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,a)}getBigInt64Array(){if(7!==this.dataType)throw Error("Invalid data type");let a=aZ.size(this.dims);return 0===a?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,a)}getInt32Array(){if(6!==this.dataType)throw Error("Invalid data type");let a=aZ.size(this.dims);return 0===a?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,a)}getUint16Array(){if(10!==this.dataType&&4!==this.dataType)throw Error("Invalid data type");let a=aZ.size(this.dims);return 0===a?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,a)}reshape(b){if(aZ.size(b)!==aZ.size(this.dims))throw Error("Invalid new shape");return new a(this.module,this.dataType,this.data,b)}},gz=class{constructor(a,b,c){this.module=a,this.backend=b,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=b.adapterInfo;let d=a.PTR_SIZE,e=c/a.PTR_SIZE,f=4===d?"i32":"i64";this.opKernelContext=Number(a.getValue(d*e++,f));let g=Number(a.getValue(d*e++,f));this.outputCount=Number(a.getValue(d*e++,f)),this.customDataOffset=Number(a.getValue(d*e++,"*")),this.customDataSize=Number(a.getValue(d*e++,f));let h=[];for(let b=0;b<g;b++){let b=Number(a.getValue(d*e++,f)),c=Number(a.getValue(d*e++,"*")),g=Number(a.getValue(d*e++,f)),i=[];for(let b=0;b<g;b++)i.push(Number(a.getValue(d*e++,f)));h.push(new gy(a,b,c,i))}this.inputs=h}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(a,b){let c=b?.inputs?.map(a=>"number"==typeof a?this.inputs[a]:a)??this.inputs,d=b?.outputs??[],e=(a,b,c)=>new gy(this.module,b,this.output(a,c),c),f=(a,b)=>{let c=aL(a,b);if(!c)throw Error(`Unsupported data type: ${a}`);let d=c>0?this.backend.gpuDataManager.create(c).id:0;return new gy(this.module,a,d,b)};return this.backend.run(a,c,d,e,f,this.outputCount)}output(a,b){let c=this.module.stackSave();try{let c=this.module.PTR_SIZE,d=4===c?"i32":"i64",e=this.module.stackAlloc((1+b.length)*c);this.module.setValue(e,b.length,d);for(let a=0;a<b.length;a++)this.module.setValue(e+c*(a+1),b[a],d);return this.module._JsepOutput(this.opKernelContext,a,e)}catch(c){throw Error(`Failed to generate kernel's output[${a}] with dims [${b}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${c}`)}finally{this.module.stackRestore(c)}}},gA=async(a,b,c,d)=>{let e=b.jsepInit;if(!e)throw Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if("webgpu"===a){let a=new(gw(),R(gt)).WebGpuBackend;await a.initialize(c,d),e("webgpu",[a,b=>a.alloc(Number(b)),b=>a.free(b),(c,d,e,f=!1)=>{if(f)aW("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(c)}, dst=${Number(d)}, size=${Number(e)}`),a.memcpy(Number(c),Number(d));else{aW("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(c)}, gpuDataId=${Number(d)}, size=${Number(e)}`);let f=b.HEAPU8.subarray(Number(c>>>0),Number(c>>>0)+Number(e));a.upload(Number(d),f)}},async(c,d,e)=>{aW("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${c}, dataOffset=${d}, size=${e}`),await a.download(Number(c),()=>b.HEAPU8.subarray(Number(d)>>>0,Number(d+e)>>>0))},(c,d,e)=>a.createKernel(c,Number(d),e,b.UTF8ToString(b._JsepGetNodeName(Number(d)))),b=>a.releaseKernel(b),(c,d,e,f)=>{aW("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${e}, kernel=${c}, contextDataOffset=${d}`);let g=new gz(b,a,Number(d));return a.computeKernel(Number(c),g,f)},()=>a.captureBegin(),()=>a.captureEnd(),()=>a.replay()])}else{let a=new be(c);e("webnn",[a,()=>a.reserveTensorId(),b=>a.releaseTensorId(b),async(b,c,d,e,f)=>a.ensureTensor(b,c,d,e,f),(b,c)=>{a.uploadTensor(b,c)},async(b,c)=>a.downloadTensor(b,c),(b,c)=>a.registerMLContext(b,c),!!c.trace])}}}),g6=P(()=>{ai(),fp(),fq(),fr(),fn(),fo(),fs(),gB=async a=>{var b,c;b=a.wasm.numThreads,c=aN(a.logLevel),0!==aC()._OrtInit(b,c)&&aF("Can't initialize onnxruntime.")},gC=async(a,b)=>{aC().asyncInit?.();let c=a.webgpu.adapter;if("webgpu"===b){if(typeof navigator>"u"||!navigator.gpu)throw Error("WebGPU is not supported in current environment");if(c){if("object"!=typeof c.limits||"object"!=typeof c.features||"function"!=typeof c.requestDevice)throw Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let b=a.webgpu.powerPreference;if(void 0!==b&&"low-power"!==b&&"high-performance"!==b)throw Error(`Invalid powerPreference setting: "${b}"`);let d=a.webgpu.forceFallbackAdapter;if(void 0!==d&&"boolean"!=typeof d)throw Error(`Invalid forceFallbackAdapter setting: "${d}"`);if(!(c=await navigator.gpu.requestAdapter({powerPreference:b,forceFallbackAdapter:d})))throw Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if("webnn"===b&&(typeof navigator>"u"||!navigator.ml))throw Error("WebNN is not supported in current environment");{let d=(g5(),R(gx)).init;"webgpu"===b&&await d("webgpu",aC(),a,c),"webnn"===b&&await d("webnn",aC(),a)}},gD=new Map,gE=(a,b)=>{let c=aC(),d=c.stackSave(),e=0;try{let d=c.PTR_SIZE,f=c.stackAlloc(2*d);0!==c._OrtGetInputOutputMetadata(a,b,f,f+d)&&aF("Can't get session input/output metadata.");let g=Number(c.getValue(f,"*"));e=Number(c.getValue(f+d,"*"));let h=c.HEAP32[e/4];if(0===h)return[g,0];let i=c.HEAPU32[e/4+1],j=[];for(let a=0;a<i;a++){let b=Number(c.getValue(e+8+a*d,"*"));j.push(0!==b?c.UTF8ToString(b):Number(c.getValue(e+8+(a+i)*d,"*")))}return[g,h,j]}finally{c.stackRestore(d),0!==e&&c._OrtFree(e)}},gF=a=>{let b=aC(),c=b._malloc(a.byteLength);if(0===c)throw Error(`Can't create a session. failed to allocate a buffer of size ${a.byteLength}.`);return b.HEAPU8.set(a,c),[c,a.byteLength]},gG=async(a,b)=>{let c,d,e=aC();Array.isArray(a)?[c,d]=a:a.buffer===e.HEAPU8.buffer?[c,d]=[a.byteOffset,a.byteLength]:[c,d]=gF(a);let f=0,g=0,h=0,i=[],j=[],k=[];try{if([g,i]=await aI(b),b?.externalData&&e.mountExternalData){let a=[];for(let c of b.externalData){let b="string"==typeof c?c:c.path,d="string"==typeof c?c:c.data;a.push(aR(d).then(a=>{e.mountExternalData(b,a)}))}await Promise.all(a)}for(let a of b?.executionProviders??[])if(("string"==typeof a?a:a.name)==="webnn"){if(e.shouldTransferToMLTensor=!1,"string"!=typeof a){let b=a?.context,c=a?.gpuDevice,d=a?.deviceType,f=a?.powerPreference;b?e.currentContext=b:c?e.currentContext=await e.webnnCreateMLContext(c):e.currentContext=await e.webnnCreateMLContext({deviceType:d,powerPreference:f})}else e.currentContext=await e.webnnCreateMLContext();break}f=await e._OrtCreateSession(c,d,g),e.webgpuOnCreateSession?.(f),0===f&&aF("Can't create a session."),e.jsepOnCreateSession?.(),e.currentContext&&(e.webnnRegisterMLContext(f,e.currentContext),e.currentContext=void 0,e.shouldTransferToMLTensor=!0);let[a,l]=(a=>{let b=aC(),c=b.stackSave();try{let c=b.PTR_SIZE,d=b.stackAlloc(2*c);0!==b._OrtGetInputOutputCount(a,d,d+c)&&aF("Can't get session input/output count.");let e=4===c?"i32":"i64";return[Number(b.getValue(d,e)),Number(b.getValue(d+c,e))]}finally{b.stackRestore(c)}})(f),m=!!b?.enableGraphCapture,n=[],o=[],p=[],q=[],r=[];for(let b=0;b<a;b++){let[a,c,d]=gE(f,b);0===a&&aF("Can't get an input name."),j.push(a);let g=e.UTF8ToString(a);n.push(g),p.push(0===c?{name:g,isTensor:!1}:{name:g,isTensor:!0,type:aK(c),shape:d})}for(let c=0;c<l;c++){let[d,g,h]=gE(f,c+a);0===d&&aF("Can't get an output name."),k.push(d);let i=e.UTF8ToString(d);o.push(i),q.push(0===g?{name:i,isTensor:!1}:{name:i,isTensor:!0,type:aK(g),shape:h});{if(m&&b?.preferredOutputLocation===void 0){r.push("gpu-buffer");continue}let a="string"==typeof b?.preferredOutputLocation?b.preferredOutputLocation:b?.preferredOutputLocation?.[i]??"cpu",c=e.webnnIsGraphOutput;if("cpu"===a&&c&&c(f,i)){r.push("ml-tensor-cpu-output");continue}if("cpu"!==a&&"cpu-pinned"!==a&&"gpu-buffer"!==a&&"ml-tensor"!==a)throw Error(`Not supported preferred output location: ${a}.`);if(m&&"gpu-buffer"!==a)throw Error(`Not supported preferred output location: ${a}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);r.push(a)}}let s=null;return r.some(a=>"gpu-buffer"===a||"ml-tensor"===a||"ml-tensor-cpu-output"===a)&&(h=e._OrtCreateBinding(f),0===h&&aF("Can't create IO binding."),s={handle:h,outputPreferredLocations:r,outputPreferredLocationsEncoded:r.map(a=>"ml-tensor-cpu-output"===a?"ml-tensor":a).map(a=>aQ(a))}),gD.set(f,[f,j,k,s,m,!1]),[f,n,o,p,q]}catch(a){throw j.forEach(a=>e._OrtFree(a)),k.forEach(a=>e._OrtFree(a)),0!==h&&0!==e._OrtReleaseBinding(h)&&aF("Can't release IO binding."),0!==f&&0!==e._OrtReleaseSession(f)&&aF("Can't release session."),a}finally{e._free(c),0!==g&&0!==e._OrtReleaseSessionOptions(g)&&aF("Can't release session options."),i.forEach(a=>e._free(a)),e.unmountExternalData?.()}},gH=a=>{let b=aC(),c=gD.get(a);if(!c)throw Error(`cannot release session. invalid session id: ${a}`);let[d,e,f,g,h]=c;g&&(h&&0!==b._OrtClearBoundOutputs(g.handle)&&aF("Can't clear bound outputs."),0!==b._OrtReleaseBinding(g.handle)&&aF("Can't release IO binding.")),b.jsepOnReleaseSession?.(a),b.webnnOnReleaseSession?.(a),b.webgpuOnReleaseSession?.(a),e.forEach(a=>b._OrtFree(a)),f.forEach(a=>b._OrtFree(a)),0!==b._OrtReleaseSession(d)&&aF("Can't release session."),gD.delete(a)},gI=async(a,b,c,d,e,f,g=!1)=>{if(!a)return void b.push(0);let h=aC(),i=h.PTR_SIZE,j=a[0],k=a[1],l=a[3],m=l,n,o;if("string"===j&&("gpu-buffer"===l||"ml-tensor"===l))throw Error("String tensor is not supported on GPU.");if(g&&"gpu-buffer"!==l)throw Error(`External buffer must be provided for input/output index ${f} when enableGraphCapture is true.`);if("gpu-buffer"===l){let b=a[2].gpuBuffer;o=aL(aJ(j),k);{let a=h.jsepRegisterBuffer;if(!a)throw Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');n=a(d,f,b,o)}}else if("ml-tensor"===l){let b=a[2].mlTensor;o=aL(aJ(j),k);let c=h.webnnRegisterMLTensor;if(!c)throw Error('Tensor location "ml-tensor" is not supported without using WebNN.');n=c(d,b,aJ(j),k)}else{let b=a[2];if(Array.isArray(b)){o=i*b.length,n=h._malloc(o),c.push(n);for(let a=0;a<b.length;a++){if("string"!=typeof b[a])throw TypeError(`tensor data at index ${a} is not a string`);h.setValue(n+a*i,aD(b[a],c),"*")}}else{let a=h.webnnIsGraphInput,f=h.webnnIsGraphOutput;if("string"!==j&&a&&f){let g=h.UTF8ToString(e);if(a(d,g)||f(d,g)){let a=aJ(j);o=aL(a,k),m="ml-tensor";let c=h.webnnCreateTemporaryTensor,e=h.webnnUploadTensor;if(!c||!e)throw Error('Tensor location "ml-tensor" is not supported without using WebNN.');let f=await c(d,a,k);e(f,new Uint8Array(b.buffer,b.byteOffset,b.byteLength)),n=f}else o=b.byteLength,n=h._malloc(o),c.push(n),h.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,o),n)}else o=b.byteLength,n=h._malloc(o),c.push(n),h.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,o),n)}}let p=h.stackSave(),q=h.stackAlloc(4*k.length);try{k.forEach((a,b)=>h.setValue(q+b*i,a,4===i?"i32":"i64"));let a=h._OrtCreateTensor(aJ(j),n,o,q,k.length,aQ(m));0===a&&aF(`Can't create tensor for input/output. session=${d}, index=${f}.`),b.push(a)}finally{h.stackRestore(p)}},gJ=async(a,b,c,d,e,f)=>{let g=aC(),h=g.PTR_SIZE,i=gD.get(a);if(!i)throw Error(`cannot run inference. invalid session id: ${a}`);let j=i[0],k=i[1],l=i[2],m=i[3],n=i[4],o=i[5],p=b.length,q=d.length,r=0,s=[],t=[],u=[],v=[],w=[],x=g.stackSave(),y=g.stackAlloc(p*h),z=g.stackAlloc(p*h),A=g.stackAlloc(q*h),B=g.stackAlloc(q*h);try{let i;[r,s]=aG(f),F("wasm prepareInputOutputTensor");for(let d=0;d<p;d++)await gI(c[d],t,v,a,k[b[d]],b[d],n);for(let b=0;b<q;b++)await gI(e[b],u,v,a,l[d[b]],p+d[b],n);G("wasm prepareInputOutputTensor");for(let a=0;a<p;a++)g.setValue(y+a*h,t[a],"*"),g.setValue(z+a*h,k[b[a]],"*");for(let a=0;a<q;a++)g.setValue(A+a*h,u[a],"*"),g.setValue(B+a*h,l[d[a]],"*");if(m&&!o){let{handle:c,outputPreferredLocations:f,outputPreferredLocationsEncoded:h}=m;if(k.length!==p)throw Error(`input count from feeds (${p}) is expected to be always equal to model's input count (${k.length}).`);F("wasm bindInputsOutputs");for(let d=0;d<p;d++){let e=b[d];await g._OrtBindInput(c,k[e],t[d])!==0&&aF(`Can't bind input[${d}] for session=${a}.`)}for(let b=0;b<q;b++){let i=d[b];e[b]?.[3]?(w.push(u[b]),0!==g._OrtBindOutput(c,l[i],u[b],0)&&aF(`Can't bind pre-allocated output[${b}] for session=${a}.`)):0!==g._OrtBindOutput(c,l[i],0,h[i])&&aF(`Can't bind output[${b}] to ${f[b]} for session=${a}.`)}G("wasm bindInputsOutputs"),gD.set(a,[j,k,l,m,n,!0])}g.jsepOnRunStart?.(j),g.webnnOnRunStart?.(j),i=m?await g._OrtRunWithBinding(j,m.handle,q,A,r):await g._OrtRun(j,z,y,p,B,q,A,r),0!==i&&aF("failed to call OrtRun().");let x=[],C=[];F("wasm ProcessOutputTensor");for(let b=0;b<q;b++){let c=Number(g.getValue(A+b*h,"*"));if(c===u[b]||w.includes(u[b])){x.push(e[b]),c!==u[b]&&0!==g._OrtReleaseTensor(c)&&aF("Can't release tensor.");continue}let f=g.stackSave(),i=g.stackAlloc(4*h),j=!1,k,l=0;try{0!==g._OrtGetTensorData(c,i,i+h,i+2*h,i+3*h)&&aF(`Can't access output tensor data on index ${b}.`);let e=4===h?"i32":"i64",f=Number(g.getValue(i,e));l=g.getValue(i+h,"*");let n=g.getValue(i+2*h,"*"),o=Number(g.getValue(i+3*h,e)),p=[];for(let a=0;a<o;a++)p.push(Number(g.getValue(n+a*h,e)));0!==g._OrtFree(n)&&aF("Can't free memory for tensor dims.");let q=p.reduce((a,b)=>a*b,1);k=aK(f);let r=m?.outputPreferredLocations[d[b]];if("string"===k){if("gpu-buffer"===r||"ml-tensor"===r)throw Error("String tensor is not supported on GPU.");let a=[];for(let b=0;b<q;b++){let c=g.getValue(l+b*h,"*"),d=g.getValue(l+(b+1)*h,"*"),e=b===q-1?void 0:d-c;a.push(g.UTF8ToString(c,e))}x.push([k,p,a,"cpu"])}else if("gpu-buffer"===r&&q>0){let a=g.jsepGetBuffer;if(!a)throw Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let b=a(l),d=aL(f,q);if(void 0===d||!aO(k))throw Error(`Unsupported data type: ${k}`);j=!0,x.push([k,p,{gpuBuffer:b,download:g.jsepCreateDownloader(b,d,k),dispose:()=>{0!==g._OrtReleaseTensor(c)&&aF("Can't release tensor.")}},"gpu-buffer"])}else if("ml-tensor"===r&&q>0){let b=g.webnnEnsureTensor,d=g.webnnIsGraphInputOutputTypeSupported;if(!b||!d)throw Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(void 0===aL(f,q)||!aP(k))throw Error(`Unsupported data type: ${k}`);if(!d(a,k,!1))throw Error(`preferredLocation "ml-tensor" for ${k} output is not supported by current WebNN Context.`);let e=await b(a,l,f,p,!1);j=!0,x.push([k,p,{mlTensor:e,download:g.webnnCreateMLTensorDownloader(l,k),dispose:()=>{g.webnnReleaseTensorId(l),g._OrtReleaseTensor(c)}},"ml-tensor"])}else if("ml-tensor-cpu-output"===r&&q>0){let a=g.webnnCreateMLTensorDownloader(l,k)(),b=x.length;j=!0,C.push((async()=>{let d=[b,await a];return g.webnnReleaseTensorId(l),g._OrtReleaseTensor(c),d})()),x.push([k,p,[],"cpu"])}else{let a=new(aM(k))(q);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(g.HEAPU8.subarray(l,l+a.byteLength)),x.push([k,p,a,"cpu"])}}finally{g.stackRestore(f),"string"===k&&l&&g._free(l),j||g._OrtReleaseTensor(c)}}for(let[b,c]of(m&&!n&&(0!==g._OrtClearBoundOutputs(m.handle)&&aF("Can't clear bound outputs."),gD.set(a,[j,k,l,m,n,!1])),await Promise.all(C)))x[b][2]=c;return G("wasm ProcessOutputTensor"),x}finally{g.webnnOnRunEnd?.(j),g.stackRestore(x),t.forEach(a=>g._OrtReleaseTensor(a)),u.forEach(a=>g._OrtReleaseTensor(a)),v.forEach(a=>g._free(a)),0!==r&&g._OrtReleaseRunOptions(r),s.forEach(a=>g._free(a))}},gK=a=>{let b=aC(),c=gD.get(a);if(!c)throw Error("invalid session id");let d=c[0],e=b._OrtEndProfiling(d);0===e&&aF("Can't get an profile file name."),b._OrtFree(e)},gL=a=>{let b=[];for(let c of a){let a=c[2];!Array.isArray(a)&&"buffer"in a&&b.push(a.buffer)}return b}}),g7=P(()=>{ai(),g6(),fn(),fm(),gM=()=>!!k.wasm.proxy&&"u">typeof document,gO=!1,gP=!1,gQ=!1,gT=new Map,gU=(a,b)=>{let c=gT.get(a);c?c.push(b):gT.set(a,[b])},gV=()=>{if(gO||!gP||gQ||!gN)throw Error("worker not ready")},gW=a=>{switch(a.data.type){case"init-wasm":gO=!1,a.data.err?(gQ=!0,gS[1](a.data.err)):(gP=!0,gS[0]()),gR&&(URL.revokeObjectURL(gR),gR=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let b=gT.get(a.data.type);a.data.err?b.shift()[1](a.data.err):b.shift()[0](a.data.out)}}},gX=async()=>{if(!gP){if(gO)throw Error("multiple calls to 'initWasm()' detected.");if(gQ)throw Error("previous call to 'initWasm()' failed.");if(gO=!0,gM())return new Promise((a,b)=>{gN?.terminate(),au().then(([c,d])=>{try{(gN=d).onerror=a=>b(a),gN.onmessage=gW,gS=[a,b];let e={type:"init-wasm",in:k};if(!e.in.wasm.wasmPaths&&c){let a=aq();a&&(e.in.wasm.wasmPaths=a)}gN.postMessage(e),gR=c}catch(a){b(a)}},b)});try{await aB(k.wasm),await gB(k),gP=!0}catch(a){throw gQ=!0,a}finally{gO=!1}}},gY=async a=>{if(gM())return gV(),new Promise((b,c)=>{gU("init-ep",[b,c]);let d={type:"init-ep",in:{epName:a,env:k}};gN.postMessage(d)});await gC(k,a)},gZ=async a=>gM()?(gV(),new Promise((b,c)=>{gU("copy-from",[b,c]),gN.postMessage({type:"copy-from",in:{buffer:a}},[a.buffer])})):gF(a),g$=async(a,b)=>{if(!gM())return gG(a,b);if(b?.preferredOutputLocation)throw Error('session option "preferredOutputLocation" is not supported for proxy.');return gV(),new Promise((c,d)=>{gU("create",[c,d]);let e={type:"create",in:{model:a,options:{...b}}},f=[];a instanceof Uint8Array&&f.push(a.buffer),gN.postMessage(e,f)})},g_=async a=>{if(gM())return gV(),new Promise((b,c)=>{gU("release",[b,c]),gN.postMessage({type:"release",in:a})});gH(a)},g0=async(a,b,c,d,e,f)=>{if(!gM())return gJ(a,b,c,d,e,f);if(c.some(a=>"cpu"!==a[3]))throw Error("input tensor on GPU is not supported for proxy.");if(e.some(a=>a))throw Error("pre-allocated output tensor is not supported for proxy.");return gV(),new Promise((e,g)=>{gU("run",[e,g]),gN.postMessage({type:"run",in:{sessionId:a,inputIndices:b,inputs:c,outputIndices:d,options:f}},gL(c))})},g1=async a=>{if(gM())return gV(),new Promise((b,c)=>{gU("end-profiling",[b,c]),gN.postMessage({type:"end-profiling",in:a})});gK(a)}}),g8=P(()=>{ai(),g7(),fr(),aj(),fs(),g2=(a,b)=>{switch(a.location){case"cpu":return[a.type,a.dims,a.data,"cpu"];case"gpu-buffer":return[a.type,a.dims,{gpuBuffer:a.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[a.type,a.dims,{mlTensor:a.mlTensor},"ml-tensor"];default:throw Error(`invalid data location: ${a.location} for ${b()}`)}},g3=a=>{switch(a[3]){case"cpu":return new A(a[0],a[2],a[1]);case"gpu-buffer":{let b=a[0];if(!aO(b))throw Error(`not supported data type: ${b} for deserializing GPU tensor`);let{gpuBuffer:c,download:d,dispose:e}=a[2];return A.fromGpuBuffer(c,{dataType:b,dims:a[1],download:d,dispose:e})}case"ml-tensor":{let b=a[0];if(!aP(b))throw Error(`not supported data type: ${b} for deserializing MLTensor tensor`);let{mlTensor:c,download:d,dispose:e}=a[2];return A.fromMLTensor(c,{dataType:b,dims:a[1],download:d,dispose:e})}default:throw Error(`invalid data location: ${a[3]}`)}},g4=class{async fetchModelAndCopyToWasmMemory(a){return gZ(await aR(a))}async loadModel(a,b){let c;D(),c="string"==typeof a?await this.fetchModelAndCopyToWasmMemory(a):a,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await g$(c,b),E()}async dispose(){return g_(this.sessionId)}async run(a,b,c){D();let d=[],e=[];Object.entries(a).forEach(a=>{let b=a[0],c=a[1],f=this.inputNames.indexOf(b);if(-1===f)throw Error(`invalid input '${b}'`);d.push(c),e.push(f)});let f=[],g=[];Object.entries(b).forEach(a=>{let b=a[0],c=a[1],d=this.outputNames.indexOf(b);if(-1===d)throw Error(`invalid output '${b}'`);f.push(c),g.push(d)});let h=d.map((a,b)=>g2(a,()=>`input "${this.inputNames[e[b]]}"`)),i=f.map((a,b)=>a?g2(a,()=>`output "${this.outputNames[g[b]]}"`):null),j=await g0(this.sessionId,e,h,g,i,c),k={};for(let a=0;a<j.length;a++)k[this.outputNames[g[a]]]=f[a]??g3(j[a]);return E(),k}startProfiling(){}endProfiling(){g1(this.sessionId)}}}),g9={};Q(g9,{OnnxruntimeWebAssemblyBackend:()=>hb,initializeFlags:()=>ha,wasmBackend:()=>hc});var ha,hb,hc,hd=P(()=>{ai(),g7(),g8(),ha=()=>{("number"!=typeof k.wasm.initTimeout||k.wasm.initTimeout<0)&&(k.wasm.initTimeout=0);let a=k.wasm.simd;if("boolean"!=typeof a&&void 0!==a&&"fixed"!==a&&"relaxed"!==a&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${a}". Reset it to \`false\` and ignore SIMD feature checking.`),k.wasm.simd=!1),"boolean"!=typeof k.wasm.proxy&&(k.wasm.proxy=!1),"boolean"!=typeof k.wasm.trace&&(k.wasm.trace=!1),"number"!=typeof k.wasm.numThreads||!Number.isInteger(k.wasm.numThreads)||k.wasm.numThreads<=0)if("u">typeof self&&!self.crossOriginIsolated)k.wasm.numThreads=1;else{let a=typeof navigator>"u"?O("node:os").cpus().length:navigator.hardwareConcurrency;k.wasm.numThreads=Math.min(4,Math.ceil((a||1)/2))}},hc=new(hb=class{async init(a){ha(),await gX(),await gY(a)}async createInferenceSessionHandler(a,b){let c=new g4;return await c.loadModel(a,b),c}})});ai(),ai(),ai();{let a=(hd(),R(g9)).wasmBackend;e("webgpu",a,5),e("webnn",a,5),e("cpu",a,10),e("wasm",a,10)}Object.defineProperty(k.versions,"web",{value:"1.29.0",enumerable:!0});var he={get url(){return a.F("node_modules/web-audio-separation/dist/index.js")},env:{DEV:!1,PROD:!0,MODE:"production",BASE_URL:"/",SSR:!1}};function hf(a){let b=0;for(let c of a)for(let a=0;a<c.length;a++){let d=Math.abs(c[a]);d>b&&(b=d)}return b}function hg(a,b){return a.map(a=>{let c=new Float32Array(a.length);for(let d=0;d<a.length;d++)c[d]=a[d]*b;return c})}var hh=((b={}).LoadingModel="loading-model",b.Demixing="demixing",b.WritingOutput="writing-output",b),hi=class{constructor(a){this.outputDir=a.outputDir||"./output",this.outputFormat=a.outputFormat||"wav",this.normalizationThreshold=a.normalizationThreshold??.9,this.amplificationThreshold=a.amplificationThreshold??.6,this.logLevel=a.logLevel||"info",this.sampleRate=a.sampleRate||44100,this.onProgress=a.onProgress,this.modelPath=a.modelPath,this.modelData=a.modelData||{},this.modelName=a.modelName,this.modelUrl=a.modelUrl,this.primaryStemName=a.primaryStemName||"vocals",this.secondaryStemName=a.secondaryStemName||"instrumental",this.outputSingleStem=a.outputSingleStem,this.invertUsingSpec=a.invertUsingSpec??!1}log(a,b){this.shouldLog(a)&&console.log(`[${a.toUpperCase()}] ${b}`)}debug(a){this.log("debug",a)}info(a){this.log("info",a)}warning(a){this.log("warning",a)}error(a){this.log("error",a)}shouldLog(a){let b=["error","warning","info","debug"],c=b.indexOf(this.logLevel);return b.indexOf(a)<=c}reportProgress(a){if(this.onProgress)try{this.onProgress(a)}catch(a){this.warning(`onProgress callback threw: ${a}`)}}getStemOutputPath(a,b){return b&&b[a]?b[a]:`${this.outputDir}/${this.modelName}_${a}.${this.outputFormat}`}async prepareMix(a){if(Array.isArray(a))return a;if(a instanceof Float32Array)return[a,a];throw Error("Invalid audio data format (expect 1-D or 2-D Float32Array)")}async normalize(a,b=1,c){return function(a,b=1,c){let d=hf(a),e=1;return d>b?e=b/d:void 0!==c&&d<c&&d>0&&(e=c/d),hg(a,e)}(a,b,c)}},hj=class a{static async loadAudioFile(a,b=44100){let c=await (await fetch(a)).arrayBuffer(),d=await new OfflineAudioContext(2,1,b).decodeAudioData(c),e=[];for(let a=0;a<d.numberOfChannels;a++)e.push(d.getChannelData(a));return 1===e.length&&e.push(new Float32Array(e[0])),e}static async saveAudioFile(b,c,d){return a.createWAVBlob(b,c)}static createWAVBlob(a,b){let c=a[0].length,d=a.length,e=2*d,f=c*e,g=44+f,h=new ArrayBuffer(g),i=new DataView(h),j=(a,b)=>{for(let c=0;c<b.length;c++)i.setUint8(a+c,b.charCodeAt(c))};j(0,"RIFF"),i.setUint32(4,g-8,!0),j(8,"WAVE"),j(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,d,!0),i.setUint32(24,b,!0),i.setUint32(28,b*e,!0),i.setUint16(32,e,!0),i.setUint16(34,16,!0),j(36,"data"),i.setUint32(40,f,!0);let k=44;for(let b=0;b<c;b++)for(let c=0;c<d;c++){let d=Math.floor(32767*Math.max(-1,Math.min(1,a[c][b])));i.setInt16(k,d,!0),k+=2}return new Blob([h],{type:"audio/wav"})}static interleaveChannels(a){let b=a[0].length,c=a.length,d=new Float32Array(b*c);for(let e=0;e<b;e++)for(let b=0;b<c;b++)d[e*c+b]=a[b][e];return d}static deinterleaveChannels(a,b){let c=a.length/b,d=[];for(let e=0;e<b;e++){d[e]=new Float32Array(c);for(let f=0;f<c;f++)d[e][f]=a[f*b+e]}return d}},hk=class b{static{this.modulePromise=null}constructor(a,b,c){if(this.setup=0,this.inPtr=0,this.outPtr=0,this.workPtr=0,this.normEnvelopeCache=new Map,a%32!=0)throw Error(`PffftSTFT: nFft (${a}) must be a multiple of 32 (pffft real-transform requirement)`);this.nFft=a,this.hopLength=b,this.dimF=c,this.hannWindow=new Float32Array(a);for(let b=0;b<a;b++)this.hannWindow[b]=.5*(1-Math.cos(2*Math.PI*b/a));this.frameScratch=new Float32Array(a)}async init(){if(b.modulePromise||=async function(b={}){var c,d=!!globalThis.window,e=!!globalThis.WorkerGlobalScope;if(globalThis.process?.versions?.node&&globalThis.process?.type,he.url,d||e)try{new a.U(a.r(97059)).href}catch{}console.log.bind(console);var f=console.error.bind(console),g=!1;function h(){if(!k?.buffer?.resizable){var a=function(){try{return c.toResizableBuffer()}catch{}return c.buffer}();k=new Int8Array(a),b.HEAPU8=l=new Uint8Array(a),b.HEAPF32=new Float32Array(a),new BigInt64Array(a),new BigUint64Array(a)}}function i(a){throw b.onAbort?.(a),a=`Aborted(${a})`,f(a),g=!0,a+=". Build with -sASSERTIONS for more info.",new WebAssembly.RuntimeError(a)}var j,k,l,m=a=>{for(;a.length>0;)a.shift()(b)},n=[],o=[],p=globalThis.TextDecoder&&new TextDecoder,q=(a,b,c)=>a?((a,b=0,c,d)=>{var e=((a,b,c,d)=>{var e=b+c;if(d)return e;for(;a[b]&&!(b>=e);)++b;return b})(a,b,c,d);if(e-b>16&&a.buffer&&p)return p.decode(a.subarray(b,e));for(var f="";b<e;){var g=a[b++];if(!(128&g)){f+=String.fromCharCode(g);continue}var h=63&a[b++];if((224&g)==192){f+=String.fromCharCode((31&g)<<6|h);continue}var i=63&a[b++];if((g=(240&g)==224?(15&g)<<12|h<<6|i:(7&g)<<18|h<<12|i<<6|63&a[b++])<65536)f+=String.fromCharCode(g);else{var j=g-65536;f+=String.fromCharCode(55296|j>>10,56320|1023&j)}}return f})(l,a,b,c):"",r=(a,b)=>Math.ceil(a/b)*b,s=a=>{var b=(a-c.buffer.byteLength+65535)/65536|0;try{return c.grow(b),h(),1}catch{}};b.noExitRuntime&&b.noExitRuntime,b.print&&b.print,b.printErr&&(f=b.printErr),b.arguments&&b.arguments,b.thisProgram&&b.thisProgram;var t=b.preInit;if(t)for("function"==typeof t&&(b.preInit=t=[t]);t.length>0;)t.shift()();var u={a:(a,b,c,d)=>i(`Assertion failed: ${q(a)}, at: `+[b?q(b):"unknown filename",c,d?q(d):"unknown function"]),b:a=>{var b=l.length;if((a>>>=0)>0x80000000)return!1;for(var c=1;c<=4;c*=2){var d=b*(1+.2/c);if(d=Math.min(d,a+0x6000000),s(Math.min(0x80000000,r(Math.max(a,d),65536))))return!0}return!1}},v=await async function(){function a(a){var d;return b._pffft_simd_size=(d=v=a.exports).e,b._pffft_simd_arch=d.f,b._pffft_new_setup=d.g,b._malloc=d.h,b._pffft_aligned_malloc=d.i,b._pffft_aligned_free=d.j,b._free=d.k,b._pffft_destroy_setup=d.l,b._pffft_transform_ordered=d.m,c=d.c,d.__indirect_function_table,h(),v}var d={a:u},e=b.instantiateWasm;return e?new Promise(b=>{e(d,c=>b(a(c)))}):(j??=function(){for(var a,b='\0asm\x01\0\0\0\x01G\f`\x01\x01`\x01\0`\x04\0`\x01}\x01}`\x01|\x01}`\0\x01`\x02|\x01|`\x07\x01`\x02}\x01`\x05\0`\x02\x01`\0\0\x02\r\x02\x01a\x01a\0\x02\x01a\x01b\0\0\x03\x14\x13\x03\x03\x04\x04\0\x01\x06\x01\0\0\x07\x02\b	\x01\n\x05\x05\v\x05\x07\x01\x01\x02\x02\x06\b\x01\x01A°¥\x04\v\x07-\v\x01c\x02\0\x01d\0\x14\x01e\0\x13\x01f\0\x12\x01g\0\x11\x01h\0\n\x01i\0\v\x01j\0	\x01k\0\x07\x01l\0\x10\x01m\0\x0f\f\x01\x04\nö\x02\x13\x03\x02\x01|\x03#\0A\x10k"\x04$\0\x02@ \0¼"\x03Aÿÿÿÿ\x07q"\x02AÚ¤ú\x03M\x04@ \x02AÌ\x03I\r\x01 \0»\x10\x04!\0\f\x01\v \x02AÑ§í\x04M\x04@ \0»!\x01 \x02AãÛ\x04M\x04@ \x03A\0H\x04@ \x01D\x18-DTû!ù? \x10\x05!\0\f\x03\v \x01D\x18-DTû!ù¿ \x10\x05!\0\f\x02\vD\x18-DTû!	ÀD\x18-DTû!	@ \x03A\0N\x1b \x01 \x10\x04!\0\f\x01\v \x02AÕã\x04M\x04@ \x02AßÛ¿\x04M\x04@ \0»!\x01 \x03A\0H\x04@ \x01DÒ!3|Ù\x12@ \x10\x05!\0\f\x03\v \x01DÒ!3|Ù\x12À \x10\x05!\0\f\x02\vD\x18-DTû!\x19@D\x18-DTû!\x19À \x03A\0H\x1b \0» \x10\x04!\0\f\x01\v \x02Aü\x07O\x04@ \0 \0!\0\f\x01\v \0 \x04A\bj\x10\x0e!\x02 \x04+\x03\b!\x01\x02@\x02@\x02@\x02@ \x02A\x03qA\x01k\x0e\x03\x01\x02\x03\0\v \x01\x10\x04!\0\f\x03\v \x01\x10\x05!\0\f\x02\v \x01\x10\x04!\0\f\x01\v \x01\x10\x05!\0\v \x04A\x10j$\0 \0\væ\x02\x02\x03\x01|#\0A\x10k"\x03$\0\x02} \0¼"\x02Aÿÿÿÿ\x07q"\x01AÚ¤ú\x03M\x04@C\0\0? \x01AÌ\x03I\r\x01\x1a \0»\x10\x05\f\x01\v \x01AÑ§í\x04M\x04@ \x01AäÛ\x04O\x04@D\x18-DTû!	@D\x18-DTû!	À \x02A\0H\x1b \0» \x10\x05\f\x02\v \0»!\x04 \x02A\0H\x04@ \x04D\x18-DTû!ù? \x10\x04\f\x02\vD\x18-DTû!ù? \x04¡\x10\x04\f\x01\v \x01AÕã\x04M\x04@ \x01AàÛ¿\x04O\x04@D\x18-DTû!\x19@D\x18-DTû!\x19À \x02A\0H\x1b \0» \x10\x05\f\x02\v \x02A\0H\x04@DÒ!3|Ù\x12À \0»¡\x10\x04\f\x02\v \0»DÒ!3|Ù\x12À \x10\x04\f\x01\v \0 \0 \x01Aü\x07O\r\0\x1a \0 \x03A\bj\x10\x0e!\x01 \x03+\x03\b!\x04\x02@\x02@\x02@\x02@ \x01A\x03qA\x01k\x0e\x03\x01\x02\x03\0\v \x04\x10\x05\f\x03\v \x04\x10\x04\f\x02\v \x04\x10\x05\f\x01\v \x04\x10\x04\v \x03A\x10j$\0\vK\x01\x02| \0 \0 \0¢"\x01¢"\x02 \x01 \x01¢¢ \x01D§F;ÍÆ>¢DtçÊâù\0*¿ ¢ \x02 \x01D²ûn\x10\x11?¢Dw¬ËTUUÅ¿ ¢ \0  ¶\vO\x01\x01| \0 \0¢"\0 \0 \0¢"\x01¢ \0DiPîàBù>¢D\'\x1e\x0fèÀV¿ ¢ \x01DB:\x05áSU¥?¢ \0D^\fýÿÿß¿¢D\0\0\0\0\0\0ð?   ¶\vT\x02\x01\x01~\x02@A°!(\x02\0"\x01­ \0­B\x07|Bøÿÿÿ\x1f|"\x02Bÿÿÿÿ\x0fX\x04@ \x02§"\0?\0A\x10tM\r\x01 \0\x10\x01\r\x01\vA´!A06\x02\0A\x0f\vA°! \x006\x02\0 \x01\vß\v\x01\b\x02@ \0E\r\0 \0A\bk"\x03 \0A\x04k(\x02\0"\x02Axq"\0j!\x05\x02@ \x02A\x01q\r\0 \x02A\x02qE\r\x01 \x03 \x03(\x02\0"\x04k"\x03AÈ!(\x02\0I\r\x01 \0 \x04j!\0\x02@\x02@\x02@AÌ!(\x02\0 \x03G\x04@ \x03(\x02\f!\x01 \x04Aÿ\x01M\x04@ \x01 \x03(\x02\b"\x02G\r\x02A¸!A¸!(\x02\0A~ \x04A\x03vwq6\x02\0\f\x05\v \x03(\x02\x18!\x07 \x01 \x03G\x04@ \x03(\x02\b"\x02 \x016\x02\f \x01 \x026\x02\b\f\x04\v \x03(\x02\x14"\x02\x04 \x03A\x14j\x05 \x03(\x02\x10"\x02E\r\x03 \x03A\x10j\v!\x04\x03@ \x04!\x06 \x02"\x01A\x14j!\x04 \x01(\x02\x14"\x02\r\0 \x01A\x10j!\x04 \x01(\x02\x10"\x02\r\0\v \x06A\x006\x02\0\f\x03\v \x05(\x02\x04"\x02A\x03qA\x03G\r\x03AÀ! \x006\x02\0 \x05 \x02A~q6\x02\x04 \x03 \0A\x01r6\x02\x04 \x05 \x006\x02\0\x0f\v \x02 \x016\x02\f \x01 \x026\x02\b\f\x02\vA\0!\x01\v \x07E\r\0\x02@ \x03(\x02\x1c"\x04A\x02t"\x02(\x02è# \x03F\x04@ \x02Aè#j \x016\x02\0 \x01\r\x01A¼!A¼!(\x02\0A~ \x04wq6\x02\0\f\x02\v\x02@ \x03 \x07(\x02\x10F\x04@ \x07 \x016\x02\x10\f\x01\v \x07 \x016\x02\x14\v \x01E\r\x01\v \x01 \x076\x02\x18 \x03(\x02\x10"\x02\x04@ \x01 \x026\x02\x10 \x02 \x016\x02\x18\v \x03(\x02\x14"\x02E\r\0 \x01 \x026\x02\x14 \x02 \x016\x02\x18\v \x03 \x05O\r\0 \x05(\x02\x04"\x04A\x01qE\r\0\x02@\x02@\x02@\x02@ \x04A\x02qE\x04@AÐ!(\x02\0 \x05F\x04@AÐ! \x036\x02\0AÄ!AÄ!(\x02\0 \0j"\x006\x02\0 \x03 \0A\x01r6\x02\x04 \x03AÌ!(\x02\0G\r\x06AÀ!A\x006\x02\0AÌ!A\x006\x02\0\x0f\vAÌ!(\x02\0"\x07 \x05F\x04@AÌ! \x036\x02\0AÀ!AÀ!(\x02\0 \0j"\x006\x02\0 \x03 \0A\x01r6\x02\x04 \0 \x03j \x006\x02\0\x0f\v \x04Axq \0j!\0 \x05(\x02\f!\x01 \x04Aÿ\x01M\x04@ \x05(\x02\b"\x02 \x01F\x04@A¸!A¸!(\x02\0A~ \x04A\x03vwq6\x02\0\f\x05\v \x02 \x016\x02\f \x01 \x026\x02\b\f\x04\v \x05(\x02\x18!\b \x01 \x05G\x04@ \x05(\x02\b"\x02 \x016\x02\f \x01 \x026\x02\b\f\x03\v \x05(\x02\x14"\x02\x04 \x05A\x14j\x05 \x05(\x02\x10"\x02E\r\x02 \x05A\x10j\v!\x04\x03@ \x04!\x06 \x02"\x01A\x14j!\x04 \x01(\x02\x14"\x02\r\0 \x01A\x10j!\x04 \x01(\x02\x10"\x02\r\0\v \x06A\x006\x02\0\f\x02\v \x05 \x04A~q6\x02\x04 \x03 \0A\x01r6\x02\x04 \0 \x03j \x006\x02\0\f\x03\vA\0!\x01\v \bE\r\0\x02@ \x05(\x02\x1c"\x04A\x02t"\x02(\x02è# \x05F\x04@ \x02Aè#j \x016\x02\0 \x01\r\x01A¼!A¼!(\x02\0A~ \x04wq6\x02\0\f\x02\v\x02@ \x05 \b(\x02\x10F\x04@ \b \x016\x02\x10\f\x01\v \b \x016\x02\x14\v \x01E\r\x01\v \x01 \b6\x02\x18 \x05(\x02\x10"\x02\x04@ \x01 \x026\x02\x10 \x02 \x016\x02\x18\v \x05(\x02\x14"\x02E\r\0 \x01 \x026\x02\x14 \x02 \x016\x02\x18\v \x03 \0A\x01r6\x02\x04 \0 \x03j \x006\x02\0 \x03 \x07G\r\0AÀ! \x006\x02\0\x0f\v \0Aÿ\x01M\x04@ \0Aø\x01qAà!j!\x02\x02A¸!(\x02\0"\x04A\x01 \0A\x03vt"\0qE\x04@A¸! \0 \x04r6\x02\0 \x02\f\x01\v \x02(\x02\b\v!\0 \x02 \x036\x02\b \0 \x036\x02\f \x03 \x026\x02\f \x03 \x006\x02\b\x0f\vA\x1f!\x01 \0Aÿÿÿ\x07M\x04@ \0A& \0A\bvg"\x02kvA\x01q \x02A\x01trA>s!\x01\v \x03 \x016\x02\x1c \x03B\x007\x02\x10 \x01A\x02tAè#j!\x04\x02\x02@\x02A¼!(\x02\0"\x06A\x01 \x01t"\x02qE\x04@A¼! \x02 \x06r6\x02\0 \x04 \x036\x02\0A\x18!\x01A\b\f\x01\v \0A\x19 \x01A\x01vkA\0 \x01A\x1fG\x1bt!\x01 \x04(\x02\0!\x04\x03@ \x04"\x02(\x02\x04Axq \0F\r\x02 \x01A\x1dv!\x04 \x01A\x01t!\x01 \x02 \x04A\x04qj"\x06(\x02\x10"\x04\r\0\v \x06 \x036\x02\x10A\x18!\x01 \x02!\x04A\b\v!\0 \x03"\x02\f\x01\v \x02(\x02\b"\x04 \x036\x02\f \x02 \x036\x02\bA\x18!\0A\b!\x01A\0\v!\x06 \x01 \x03j \x046\x02\0 \x03 \x026\x02\f \0 \x03j \x066\x02\0AØ!AØ!(\x02\0A\x01k"\0A \0\x1b6\x02\0\v\v¨\x01\0\x02@ \x01A\bN\x04@ \0D\0\0\0\0\0\0à¢!\0 \x01Aÿ\x0fI\x04@ \x01Aÿ\x07k!\x01\f\x02\v \0D\0\0\0\0\0\0à¢!\0Aý\x17 \x01 \x01Aý\x17O\x1bAþ\x0fk!\x01\f\x01\v \x01AxJ\r\0 \0D\0\0\0\0\0\0`\x03¢!\0 \x01A¸pK\x04@ \x01AÉ\x07j!\x01\f\x01\v \0D\0\0\0\0\0\0`\x03¢!\0Aðh \x01 \x01AðhM\x1bA\x0fj!\x01\v \0 \x01Aÿ\x07j­B4¿¢\v\x11\0 \0\x04@ \0A\x04k(\x02\0\x10\x07\v\vÁ\'\x01\v#\0A\x10k"\n$\0\x02@\x02@\x02@\x02@\x02@\x02@\x02@\x02@\x02@\x02@ \0Aô\x01M\x04@A¸!(\x02\0"\x04A\x10 \0A\vjAø\x03q \0A\vI\x1b"\x06A\x03v"\0v"\x01A\x03q\x04@\x02@ \x01AsA\x01q \0j"\x03A\x03t"\x01Aà!j"\0 \x01(\x02è!"\x02(\x02\b"\x05F\x04@A¸! \x04A~ \x03wq6\x02\0\f\x01\v \x05 \x006\x02\f \0 \x056\x02\b\v \x02A\bj!\0 \x02 \x01A\x03r6\x02\x04 \x01 \x02j"\x01 \x01(\x02\x04A\x01r6\x02\x04\f\v\v \x06AÀ!(\x02\0"\bM\r\x01 \x01\x04@\x02@A\x02 \0t"\x02A\0 \x02kr \x01 \0tqh"\x03A\x03t"\x01Aà!j"\x02 \x01(\x02è!"\0(\x02\b"\x05F\x04@A¸! \x04A~ \x03wq"\x046\x02\0\f\x01\v \x05 \x026\x02\f \x02 \x056\x02\b\v \0 \x06A\x03r6\x02\x04 \0 \x06j"\x07 \x01 \x06k"\x05A\x01r6\x02\x04 \0 \x01j \x056\x02\0 \b\x04@ \bAxqAà!j!\x01AÌ!(\x02\0!\x02\x02 \x04A\x01 \bA\x03vt"\x03qE\x04@A¸! \x03 \x04r6\x02\0 \x01\f\x01\v \x01(\x02\b\v!\x03 \x01 \x026\x02\b \x03 \x026\x02\f \x02 \x016\x02\f \x02 \x036\x02\b\v \0A\bj!\0AÌ! \x076\x02\0AÀ! \x056\x02\0\f\v\vA¼!(\x02\0"\vE\r\x01 \vhA\x02t(\x02è#"\x01(\x02\x04Axq \x06k!\x03 \x01!\x02\x03@\x02@ \x01(\x02\x10"\0E\x04@ \x01(\x02\x14"\0E\r\x01\v \0(\x02\x04Axq \x06k"\x01 \x03 \x01 \x03I"\x01\x1b!\x03 \0 \x02 \x01\x1b!\x02 \0!\x01\f\x01\v\v \x02(\x02\x18!	 \x02 \x02(\x02\f"\0G\x04@ \x02(\x02\b"\x01 \x006\x02\f \0 \x016\x02\b\f\n\v \x02(\x02\x14"\x01\x04 \x02A\x14j\x05 \x02(\x02\x10"\x01E\r\x03 \x02A\x10j\v!\x05\x03@ \x05!\x07 \x01"\0A\x14j!\x05 \0(\x02\x14"\x01\r\0 \0A\x10j!\x05 \0(\x02\x10"\x01\r\0\v \x07A\x006\x02\0\f	\vA!\x06 \0A¿K\r\0 \0A\vj"\x01Axq!\x06A¼!(\x02\0"\x07E\r\0A\x1f!\bA\0 \x06k!\x03 \0Aôÿÿ\x07M\x04@ \x06A& \x01A\bvg"\0kvA\x01q \0A\x01tkA>j!\b\v\x02@\x02@\x02@ \bA\x02t(\x02è#"\x01E\x04@A\0!\0\f\x01\vA\0!\0 \x06A\x19 \bA\x01vkA\0 \bA\x1fG\x1bt!\x02\x03@\x02@ \x01(\x02\x04Axq \x06k"\x04 \x03O\r\0 \x01!\x05 \x04"\x03\r\0A\0!\x03 \x01!\0\f\x03\v \0 \x01(\x02\x14"\x04 \x04 \x01 \x02A\x1dvA\x04qj(\x02\x10"\x01F\x1b \0 \x04\x1b!\0 \x02A\x01t!\x02 \x01\r\0\v\v \0 \x05rE\x04@A\0!\x05A\x02 \bt"\0A\0 \0kr \x07q"\0E\r\x03 \0hA\x02t(\x02è#!\0\v \0E\r\x01\v\x03@ \0(\x02\x04Axq \x06k"\x02 \x03I!\x01 \x02 \x03 \x01\x1b!\x03 \0 \x05 \x01\x1b!\x05 \0(\x02\x10"\x01\x04 \x01\x05 \0(\x02\x14\v"\0\r\0\v\v \x05E\r\0 \x03AÀ!(\x02\0 \x06kO\r\0 \x05(\x02\x18!\b \x05 \x05(\x02\f"\0G\x04@ \x05(\x02\b"\x01 \x006\x02\f \0 \x016\x02\b\f\b\v \x05(\x02\x14"\x01\x04 \x05A\x14j\x05 \x05(\x02\x10"\x01E\r\x03 \x05A\x10j\v!\x02\x03@ \x02!\x04 \x01"\0A\x14j!\x02 \0(\x02\x14"\x01\r\0 \0A\x10j!\x02 \0(\x02\x10"\x01\r\0\v \x04A\x006\x02\0\f\x07\v \x06AÀ!(\x02\0"\x05M\x04@AÌ!(\x02\0!\0\x02@ \x05 \x06k"\x01A\x10O\x04@ \0 \x06j"\x02 \x01A\x01r6\x02\x04 \0 \x05j \x016\x02\0 \0 \x06A\x03r6\x02\x04\f\x01\v \0 \x05A\x03r6\x02\x04 \0 \x05j"\x01 \x01(\x02\x04A\x01r6\x02\x04A\0!\x01A\0!\x02\vAÀ! \x016\x02\0AÌ! \x026\x02\0 \0A\bj!\0\f	\v \x06AÄ!(\x02\0"\x02I\x04@AÄ! \x02 \x06k"\x016\x02\0AÐ!AÐ!(\x02\0"\0 \x06j"\x026\x02\0 \x02 \x01A\x01r6\x02\x04 \0 \x06A\x03r6\x02\x04 \0A\bj!\0\f	\vA\0!\0 \x06A/j"\x03\x02A%(\x02\0\x04@A%(\x02\0\f\x01\vA%B7\x02\0A%B \x047\x02\0A% \nA\fjApqAØªÕª\x05s6\x02\0A¤%A\x006\x02\0Aô$A\x006\x02\0A \v"\x01j"\x04A\0 \x01k"\x07q"\x01 \x06M\r\bAð$(\x02\0"\x05\x04@Aè$(\x02\0"\b \x01j"	 \bM\r	 \x05 	I\r	\v\x02@Aô$-\0\0A\x04qE\x04@\x02@\x02@\x02@\x02@AÐ!(\x02\0"\x05\x04@Aø$!\0\x03@ \0(\x02\0"\b \x05M\x04@ \x05 \b \0(\x02\x04jI\r\x03\v \0(\x02\b"\0\r\0\v\vA\0\x10\x06"\x02AF\r\x03 \x01!\x04A%(\x02\0"\0A\x01k"\x05 \x02q\x04@ \x01 \x02k \x02 \x05jA\0 \0kqj!\x04\v \x04 \x06M\r\x03Að$(\x02\0"\0\x04@Aè$(\x02\0"\x05 \x04j"\x07 \x05M\r\x04 \0 \x07I\r\x04\v \x04\x10\x06"\0 \x02G\r\x01\f\x05\v \x04 \x02k \x07q"\x04\x10\x06"\x02 \0(\x02\0 \0(\x02\x04jF\r\x01 \x02!\0\v \0AF\r\x01 \x06A0j \x04M\x04@ \0!\x02\f\x04\vA%(\x02\0"\x02 \x03 \x04kjA\0 \x02kq"\x02\x10\x06AF\r\x01 \x02 \x04j!\x04 \0!\x02\f\x03\v \x02AG\r\x02\vAô$Aô$(\x02\0A\x04r6\x02\0\v \x01\x10\x06!\x02A\0\x10\x06!\0 \x02AF\r\x05 \0AF\r\x05 \0 \x02M\r\x05 \0 \x02k"\x04 \x06A(jM\r\x05\vAè$Aè$(\x02\0 \x04j"\x006\x02\0Aì$(\x02\0 \0I\x04@Aì$ \x006\x02\0\v\x02@AÐ!(\x02\0"\x03\x04@Aø$!\0\x03@ \x02 \0(\x02\0"\x01 \0(\x02\x04"\x05jF\r\x02 \0(\x02\b"\0\r\0\v\f\x04\vAÈ!(\x02\0"\0A\0 \0 \x02M\x1bE\x04@AÈ! \x026\x02\0\vA\0!\0Aü$ \x046\x02\0Aø$ \x026\x02\0AØ!A6\x02\0AÜ!A%(\x02\x006\x02\0A%A\x006\x02\0\x03@ \0A\x03t"\x01 \x01Aà!j"\x056\x02è! \x01 \x056\x02ì! \0A\x01j"\0A G\r\0\vAÄ! \x04A(k"\0Ax \x02kA\x07q"\x01k"\x056\x02\0AÐ! \x01 \x02j"\x016\x02\0 \x01 \x05A\x01r6\x02\x04 \0 \x02jA(6\x02\x04AÔ!A %(\x02\x006\x02\0\f\x04\v \x02 \x03M\r\x02 \x01 \x03K\r\x02 \0(\x02\fA\bq\r\x02 \0 \x04 \x05j6\x02\x04AÐ! \x03Ax \x03kA\x07q"\0j"\x016\x02\0AÄ!AÄ!(\x02\0 \x04j"\x02 \0k"\x006\x02\0 \x01 \0A\x01r6\x02\x04 \x02 \x03jA(6\x02\x04AÔ!A %(\x02\x006\x02\0\f\x03\vA\0!\0\f\x06\vA\0!\0\f\x04\vAÈ!(\x02\0 \x02K\x04@AÈ! \x026\x02\0\v \x02 \x04j!\x05Aø$!\0\x02@\x03@ \x05 \0(\x02\0"\x01G\x04@ \0(\x02\b"\0\r\x01\f\x02\v\v \0-\0\fA\bqE\r\x03\vAø$!\0\x03@\x02@ \0(\x02\0"\x01 \x03M\x04@ \x03 \x01 \0(\x02\x04j"\x05I\r\x01\v \0(\x02\b!\0\f\x01\v\vAÄ! \x04A(k"\0Ax \x02kA\x07q"\x01k"\x076\x02\0AÐ! \x01 \x02j"\x016\x02\0 \x01 \x07A\x01r6\x02\x04 \0 \x02jA(6\x02\x04AÔ!A %(\x02\x006\x02\0 \x03 \x05A\' \x05kA\x07qjA/k"\0 \0 \x03A\x10jI\x1b"\x01A\x1b6\x02\x04 \x01A%)\x02\x007\x02\x10 \x01Aø$)\x02\x007\x02\bA% \x01A\bj6\x02\0Aü$ \x046\x02\0Aø$ \x026\x02\0A%A\x006\x02\0 \x01A\x18j!\0\x03@ \0A\x076\x02\x04 \0A\bj \0A\x04j!\0 \x05I\r\0\v \x01 \x03F\r\0 \x01 \x01(\x02\x04A~q6\x02\x04 \x03 \x01 \x03k"\x02A\x01r6\x02\x04 \x01 \x026\x02\0\x02 \x02Aÿ\x01M\x04@ \x02Aø\x01qAà!j!\0\x02A¸!(\x02\0"\x01A\x01 \x02A\x03vt"\x02qE\x04@A¸! \x01 \x02r6\x02\0 \0\f\x01\v \0(\x02\b\v!\x01 \0 \x036\x02\b \x01 \x036\x02\fA\f!\x02A\b\f\x01\vA\x1f!\0 \x02Aÿÿÿ\x07M\x04@ \x02A& \x02A\bvg"\0kvA\x01q \0A\x01trA>s!\0\v \x03 \x006\x02\x1c \x03B\x007\x02\x10 \0A\x02tAè#j!\x01\x02@\x02@A¼!(\x02\0"\x05A\x01 \0t"\x04qE\x04@A¼! \x04 \x05r6\x02\0 \x01 \x036\x02\0\f\x01\v \x02A\x19 \0A\x01vkA\0 \0A\x1fG\x1bt!\0 \x01(\x02\0!\x05\x03@ \x05"\x01(\x02\x04Axq \x02F\r\x02 \0A\x1dv!\x05 \0A\x01t!\0 \x01 \x05A\x04qj"\x04(\x02\x10"\x05\r\0\v \x04 \x036\x02\x10\v \x03 \x016\x02\x18A\b!\x02 \x03"\x01!\0A\f\f\x01\v \x01(\x02\b"\0 \x036\x02\f \x01 \x036\x02\b \x03 \x006\x02\bA\0!\0A\x18!\x02A\f\v \x03j \x016\x02\0 \x02 \x03j \x006\x02\0\vAÄ!(\x02\0"\0 \x06M\r\0AÄ! \0 \x06k"\x016\x02\0AÐ!AÐ!(\x02\0"\0 \x06j"\x026\x02\0 \x02 \x01A\x01r6\x02\x04 \0 \x06A\x03r6\x02\x04 \0A\bj!\0\f\x04\vA´!A06\x02\0A\0!\0\f\x03\v \0 \x026\x02\0 \0 \0(\x02\x04 \x04j6\x02\x04 \x02Ax \x02kA\x07qj"\b \x06A\x03r6\x02\x04 \x01Ax \x01kA\x07qj"\x04 \x06 \bj"\x03k!\x07\x02@AÐ!(\x02\0 \x04F\x04@AÐ! \x036\x02\0AÄ!AÄ!(\x02\0 \x07j"\x006\x02\0 \x03 \0A\x01r6\x02\x04\f\x01\vAÌ!(\x02\0 \x04F\x04@AÌ! \x036\x02\0AÀ!AÀ!(\x02\0 \x07j"\x006\x02\0 \x03 \0A\x01r6\x02\x04 \0 \x03j \x006\x02\0\f\x01\v \x04(\x02\x04"\0A\x03qA\x01F\x04@ \0Axq!	 \x04(\x02\f!\x02\x02@ \0Aÿ\x01M\x04@ \x04(\x02\b"\x01 \x02F\x04@A¸!A¸!(\x02\0A~ \0A\x03vwq6\x02\0\f\x02\v \x01 \x026\x02\f \x02 \x016\x02\b\f\x01\v \x04(\x02\x18!\x06\x02@ \x02 \x04G\x04@ \x04(\x02\b"\0 \x026\x02\f \x02 \x006\x02\b\f\x01\v\x02@ \x04(\x02\x14"\0\x04 \x04A\x14j\x05 \x04(\x02\x10"\0E\r\x01 \x04A\x10j\v!\x01\x03@ \x01!\x05 \0"\x02A\x14j!\x01 \0(\x02\x14"\0\r\0 \x02A\x10j!\x01 \x02(\x02\x10"\0\r\0\v \x05A\x006\x02\0\f\x01\vA\0!\x02\v \x06E\r\0\x02@ \x04(\x02\x1c"\0A\x02t"\x01(\x02è# \x04F\x04@ \x01Aè#j \x026\x02\0 \x02\r\x01A¼!A¼!(\x02\0A~ \0wq6\x02\0\f\x02\v\x02@ \x04 \x06(\x02\x10F\x04@ \x06 \x026\x02\x10\f\x01\v \x06 \x026\x02\x14\v \x02E\r\x01\v \x02 \x066\x02\x18 \x04(\x02\x10"\0\x04@ \x02 \x006\x02\x10 \0 \x026\x02\x18\v \x04(\x02\x14"\0E\r\0 \x02 \x006\x02\x14 \0 \x026\x02\x18\v \x07 	j!\x07 \x04 	j"\x04(\x02\x04!\0\v \x04 \0A~q6\x02\x04 \x03 \x07A\x01r6\x02\x04 \x03 \x07j \x076\x02\0 \x07Aÿ\x01M\x04@ \x07Aø\x01qAà!j!\0\x02A¸!(\x02\0"\x01A\x01 \x07A\x03vt"\x02qE\x04@A¸! \x01 \x02r6\x02\0 \0\f\x01\v \0(\x02\b\v!\x01 \0 \x036\x02\b \x01 \x036\x02\f \x03 \x006\x02\f \x03 \x016\x02\b\f\x01\vA\x1f!\x02 \x07Aÿÿÿ\x07M\x04@ \x07A& \x07A\bvg"\0kvA\x01q \0A\x01trA>s!\x02\v \x03 \x026\x02\x1c \x03B\x007\x02\x10 \x02A\x02tAè#j!\0\x02@\x02@A¼!(\x02\0"\x01A\x01 \x02t"\x05qE\x04@A¼! \x01 \x05r6\x02\0 \0 \x036\x02\0\f\x01\v \x07A\x19 \x02A\x01vkA\0 \x02A\x1fG\x1bt!\x02 \0(\x02\0!\x01\x03@ \x01"\0(\x02\x04Axq \x07F\r\x02 \x02A\x1dv!\x01 \x02A\x01t!\x02 \0 \x01A\x04qj"\x05(\x02\x10"\x01\r\0\v \x05 \x036\x02\x10\v \x03 \x006\x02\x18 \x03 \x036\x02\f \x03 \x036\x02\b\f\x01\v \0(\x02\b"\x01 \x036\x02\f \0 \x036\x02\b \x03A\x006\x02\x18 \x03 \x006\x02\f \x03 \x016\x02\b\v \bA\bj!\0\f\x02\v\x02@ \bE\r\0\x02@ \x05(\x02\x1c"\x01A\x02t"\x02(\x02è# \x05F\x04@ \x02Aè#j \x006\x02\0 \0\r\x01A¼! \x07A~ \x01wq"\x076\x02\0\f\x02\v\x02@ \x05 \b(\x02\x10F\x04@ \b \x006\x02\x10\f\x01\v \b \x006\x02\x14\v \0E\r\x01\v \0 \b6\x02\x18 \x05(\x02\x10"\x01\x04@ \0 \x016\x02\x10 \x01 \x006\x02\x18\v \x05(\x02\x14"\x01E\r\0 \0 \x016\x02\x14 \x01 \x006\x02\x18\v\x02@ \x03A\x0fM\x04@ \x05 \x03 \x06j"\0A\x03r6\x02\x04 \0 \x05j"\0 \0(\x02\x04A\x01r6\x02\x04\f\x01\v \x05 \x06A\x03r6\x02\x04 \x05 \x06j"\x04 \x03A\x01r6\x02\x04 \x03 \x04j \x036\x02\0 \x03Aÿ\x01M\x04@ \x03Aø\x01qAà!j!\0\x02A¸!(\x02\0"\x01A\x01 \x03A\x03vt"\x02qE\x04@A¸! \x01 \x02r6\x02\0 \0\f\x01\v \0(\x02\b\v!\x01 \0 \x046\x02\b \x01 \x046\x02\f \x04 \x006\x02\f \x04 \x016\x02\b\f\x01\vA\x1f!\0 \x03Aÿÿÿ\x07M\x04@ \x03A& \x03A\bvg"\0kvA\x01q \0A\x01trA>s!\0\v \x04 \x006\x02\x1c \x04B\x007\x02\x10 \0A\x02tAè#j!\x01\x02@\x02@ \x07A\x01 \0t"\x02qE\x04@A¼! \x02 \x07r6\x02\0 \x01 \x046\x02\0 \x04 \x016\x02\x18\f\x01\v \x03A\x19 \0A\x01vkA\0 \0A\x1fG\x1bt!\0 \x01(\x02\0!\x01\x03@ \x01"\x02(\x02\x04Axq \x03F\r\x02 \0A\x1dv!\x01 \0A\x01t!\0 \x02 \x01A\x04qj"\x07(\x02\x10"\x01\r\0\v \x07 \x046\x02\x10 \x04 \x026\x02\x18\v \x04 \x046\x02\f \x04 \x046\x02\b\f\x01\v \x02(\x02\b"\0 \x046\x02\f \x02 \x046\x02\b \x04A\x006\x02\x18 \x04 \x026\x02\f \x04 \x006\x02\b\v \x05A\bj!\0\f\x01\v\x02@ 	E\r\0\x02@ \x02(\x02\x1c"\x01A\x02t"\x05(\x02è# \x02F\x04@ \x05Aè#j \x006\x02\0 \0\r\x01A¼! \vA~ \x01wq6\x02\0\f\x02\v\x02@ \x02 	(\x02\x10F\x04@ 	 \x006\x02\x10\f\x01\v 	 \x006\x02\x14\v \0E\r\x01\v \0 	6\x02\x18 \x02(\x02\x10"\x01\x04@ \0 \x016\x02\x10 \x01 \x006\x02\x18\v \x02(\x02\x14"\x01E\r\0 \0 \x016\x02\x14 \x01 \x006\x02\x18\v\x02@ \x03A\x0fM\x04@ \x02 \x03 \x06j"\0A\x03r6\x02\x04 \0 \x02j"\0 \0(\x02\x04A\x01r6\x02\x04\f\x01\v \x02 \x06A\x03r6\x02\x04 \x02 \x06j"\x05 \x03A\x01r6\x02\x04 \x03 \x05j \x036\x02\0 \b\x04@ \bAxqAà!j!\0AÌ!(\x02\0!\x01\x02A\x01 \bA\x03vt"\x07 \x04qE\x04@A¸! \x04 \x07r6\x02\0 \0\f\x01\v \0(\x02\b\v!\x04 \0 \x016\x02\b \x04 \x016\x02\f \x01 \x006\x02\f \x01 \x046\x02\b\vAÌ! \x056\x02\0AÀ! \x036\x02\0\v \x02A\bj!\0\v \nA\x10j$\0 \0\v*\x01\x01 \0AÃ\0j\x10\n"\0E\x04@A\0\x0f\v \0AÃ\0jA@q"\x01A\x04k \x006\x02\0 \x01\v\x1b\x03&\x17{\x04}\x02@ \x02 \x03F\r\0 \x01 \x02 \x03 \x01 \x03F\x1b"\x13F\r\0 \x05(\x02\x04"\bA\0J\x04@ \bA\x01j!\' \x06²!DA\x02!\x06A\x01!	\x03@ \0 \x05 \x06A\x02tj(\x02\0"& 	l"(mA\x01t!\b\x02@\x02@\x02@\x02@\x02@\x02@ &A\x02k\x0e\x04\x01\x02\0\x04\x03\v \x13!\n \x04 \x19A\x02tj"\x07!\x0e \x07 \bA\x02t"\vj"\x07!\f \x07 \vj!\rA\0!\x11 \b 	l!	\x02@ \bA\x02G\x04@ 	A\0L\r\x01 \bA\x01L\r\x01 \bA\x06t!\x14 	A0l!\x15 	A\x05t!\x12 \bA0l!\x16 \bA\x05t!\x1a \bA\x01k!\x1b Dý\x13!2\x03@ \n \x15j!\x1c \n \x12j!\x1d \x01 \x16j!\x17 \x01 \x1aj!\x18 \n 	A\x04tj!\x1e \x01 \bA\x04t" j!!A\0!\v\x03@ \x18 \vA\x04t"\x07j"\x0fý\0\x04\x10!0 \x01 \vA\x01r"\x10A\x04t"\x1fjý\0\x04\0!- \x07 !j""ý\0\x04\x10!. \x07 \x17j"#ý\0\x04\x10!/ \x07 \nj \x01 \x07jý\0\x04\0"3 \x0fý\0\x04\0"4ýä\x01"5 "ý\0\x04\0"6 #ý\0\x04\0"7ýä\x01"8ýä\x01ý\v\x04\0 \n \x1fj - 0ýä\x01"9 / .ýä\x01":ýä\x01ý\v\x04\0 \f \x10A\x02t"\x0fj*\x02\0!E \f \vA\x02t"\x10jý	\x02\0!1 \x07 \x1ej"\x1f - 0ýå\x01"- 2 6 7ýå\x01ýæ\x01"6ýä\x01"0 \x0e \x10jý	\x02\0"7ýæ\x01 3 4ýå\x01"3 2 / .ýå\x01ýæ\x01".ýä\x01"/ D \x0e \x0fj*\x02\0ý\x13"4ýæ\x01ýä\x01ý\v\x04\x10 \x1f / 7ýæ\x01 0 4ýæ\x01ýå\x01ý\v\x04\0 \r \x0fj*\x02\0!F \r \x10jý	\x02\0!0 \x07 \x1dj"\x0f 1 9 :ýå\x01"/ýæ\x01 5 8ýå\x01"4 D Eý\x13"5ýæ\x01ýä\x01ý\v\x04\x10 \x0f 4 1ýæ\x01 / 5ýæ\x01ýå\x01ý\v\x04\0 \x07 \x1cj"\x07 0 - 6ýå\x01"-ýæ\x01 3 .ýå\x01". D Fý\x13"/ýæ\x01ýä\x01ý\v\x04\x10 \x07 . 0ýæ\x01 - /ýæ\x01ýå\x01ý\v\x04\0 \vA\x02j"\v \x1bH\r\0\v \x01 \x14j!\x01 \n  j!\n \b \x11j"\x11 	H\r\0\v\f\x01\v 	A\0L\r\0 	A0l!\v 	A\x05t!\x0e Dý\x13!2A\0!\x07 	A\x04t!\f\x03@ \x01ý\0\x04@!0 \x01ý\0\x04\0!- \x01ý\0\x04`!. \x01ý\0\x04 !/ \n \x01ý\0\x04\x10"1 \x01ý\0\x04P"3ýä\x01"4 \x01ý\0\x04p"5 \x01ý\0\x040"6ýä\x01"7ýä\x01ý\v\x04\x10 \n - 0ýä\x01"8 / .ýä\x01"9ýä\x01ý\v\x04\0 \n \fj"\r 1 3ýå\x01"1 2 / .ýå\x01ýæ\x01".ýä\x01ý\v\x04\x10 \r - 0ýå\x01"0 2 5 6ýå\x01ýæ\x01"-ýä\x01ý\v\x04\0 \n \x0ej"\r 4 7ýå\x01ý\v\x04\x10 \r 8 9ýå\x01ý\v\x04\0 \n \vj"\r 1 .ýå\x01ý\v\x04\x10 \r 0 -ýå\x01ý\v\x04\0 \x01A\x01j!\x01 \nA j!\n \x07A\x02j"\x07 	H\r\0\v\v\f\x04\v \x13!\n \x04 \x19A\x02tj!\x0eA\0!\f \b 	l!	\x02@ \bA\x03N\x04@ 	A\0L\r\x01 \bA\x05t!\x11 \bA\x01k!\x0f Dý\x13!0\x03@ \n 	A\x04tj!\x10 \x01 \bA\x04t"\x14j!\x15A\0!\x07\x03@ \x0e \x07A\x01r"\x12A\x02tjý	\0\0!- \x0e \x07A\x02tjý	\0\0!2 \x15 \x07A\x04t"\vj"\rý\0\x04\x10!. \x01 \x12A\x04t"\x12j"\x16ý\0\x04\0!/ \n \vj \x01 \vjý\0\x04\0"1 \rý\0\x04\0"3ýä\x01ý\v\x04\0 \n \x12j \x16ý\0\x04\0 \rý\0\x04\x10ýä\x01ý\v\x04\0 \v \x10j"\v 2 / .ýå\x01".ýæ\x01 1 3ýå\x01"/ 0 -ýæ\x01 2ý\r\0\x01\x02\x03\0\x01\x02\x03\0\x01\x02\x03\0\x01\x02\x03"-ýæ\x01ýä\x01ý\v\x04\x10 \v / 2ýæ\x01 . -ýæ\x01ýå\x01ý\v\x04\0 \x07A\x02j"\x07 \x0fH\r\0\v \x01 \x11j!\x01 \n \x14j!\n \b \fj"\f 	H\r\0\v\f\x01\v 	A\0L\r\0 \bA\x05t!\x0eA\0!\v\x03@ \n \x01ý\0\x04\0 \x01 \bA\x04t"\fj"\x07ý\0\x04\0ýä\x01ý\v\x04\0 \n 	A\x04tj"\r \x01ý\0\x04\0 \x07ý\0\x04\0ýå\x01ý\v\x04\0 \n \x01ý\0\x04\x10 \x07ý\0\x04\x10ýä\x01ý\v\x04\x10 \r \x01ý\0\x04\x10 \x07ý\0\x04\x10ýå\x01ý\v\x04\x10 \x01 \x0ej!\x01 \n \fj!\n \b \vj"\v 	H\r\0\v\v\f\x03\v \x13!\n \x04 \x19A\x02tj"\x07!\r \x07 \bA\x02tj!\x11A\0!\x0f\x02@ \bA\x03N\x04@ \b 	l"\vA\0J\x04@ \bA0l!\x10 \vA\x05t!\x14 \bA\x05t!\x15 \bA\x01k!\x12 DC×³]?ý\x13!2\x03@ \n \x14j!\x16 \x01 \x15j!\x1a \n \vA\x04tj!\x1b \x01 \bA\x04t"\x1cj!\x1dA\0!	\x03@ \n 	A\x04t"\x07j \x01 \x07jý\0\x04\0"- \x07 \x1dj"\x0eý\0\x04\0 \x07 \x1aj"\fý\0\x04\0ýä\x01".ýä\x01ý\v\x04\0 \n 	A\x01r"\x17A\x04t"\x18j \x01 \x18jý\0\x04\0"/ \x0eý\0\x04\x10 \fý\0\x04\x10ýä\x01"1ýä\x01ý\v\x04\0 \x11 	A\x02t"\x18jý	\x02\0!0 \x11 \x17A\x02t"\x17j*\x02\0!E \x07 \x1bj"\x1e / 1ý\f\0\0\0?\0\0\0?\0\0\0?\0\0\0?ýæ\x01ýå\x01"/ 2 \x0eý\0\x04\0 \fý\0\x04\0ýå\x01ýæ\x01"1ýä\x01"3 \r \x18jý	\x02\0"4ýæ\x01 - .ý\f\0\0\0?\0\0\0?\0\0\0?\0\0\0?ýæ\x01ýå\x01"- 2 \x0eý\0\x04\x10 \fý\0\x04\x10ýå\x01ýæ\x01".ýå\x01"5 D \r \x17j*\x02\0ý\x13"6ýæ\x01ýä\x01ý\v\x04\x10 \x1e 5 4ýæ\x01 3 6ýæ\x01ýå\x01ý\v\x04\0 \x07 \x16j"\x07 0 / 1ýå\x01"/ýæ\x01 - .ýä\x01"- D Eý\x13".ýæ\x01ýä\x01ý\v\x04\x10 \x07 - 0ýæ\x01 / .ýæ\x01ýå\x01ý\v\x04\0 	A\x02j"	 \x12H\r\0\v \x01 \x10j!\x01 \n \x1cj!\n \b \x0fj"\x0f \vH\r\0\v\v\f\x01\vAÕ\nAÄ	A\x01Aä\b\x10\0\0\v\f\x02\vAÝ\nAÄ	A\bAø\b\x10\0\0\v 	!\n \x13!	 \x04 \x19A\x02tj"\v!\x11 \v \bA\x02t"\x07j"\v!\x0f \x07 \vj"\v!\x10 \x07 \vj!\x14A\0!\x15\x02@ \bA\x03N\x04@ \nA\0J\x04@ \bAÐ\0l!\x12 \bA0l!\x16 \bA\x05t!\x1a \bA\x06t!\x1b \bA\x01k!\x1c \b \nl"\x0eA\x06t!\x1d \x0eA0l!\x17 \x0eA\x05t!\x18 DC\x18y\x16?ý\x13!2 DCqxs?ý\x13!0\x03@ 	 \x1dj!\x1e 	 \x17j!  	 \x18j!! \x01 \x16j!\x1f \x01 \x1aj!" \x01 \x1bj!# 	 \x0eA\x04tj!) \x01 \bA\x04t"*j!+A\0!\v\x03@ # \vA\x04t"\x07j"\fý\0\x04\x10!- \x07 +j"\rý\0\x04\x10!. \x07 \x1fj"$ý\0\x04\x10!/ \x07 "j"%ý\0\x04\x10!1 \x07 	j \x01 \x07j",ý\0\x04\0 \rý\0\x04\0": \fý\0\x04\0";ýä\x01"3 %ý\0\x04\0"< $ý\0\x04\0"=ýä\x01"4ýä\x01ýä\x01ý\v\x04\0 	 \vA\x01r"\rA\x04t"\fj . -ýä\x01"5 1 /ýä\x01"6ýä\x01 \x01 \fj"$ý\0\x04\0ýä\x01ý\v\x04\0 \x14 \vA\x02t"\fjý	\x02\0!7 \x14 \rA\x02t"\rj*\x02\0!E \f \x10jý	\x02\0!8 \r \x10j*\x02\0!F \f \x0fjý	\x02\0!9 \r \x0fj*\x02\0!G \x07 )j"% 0 : ;ýå\x01":ýæ\x01 2 < =ýå\x01";ýæ\x01ýä\x01"< 5ý\fz7>z7>z7>z7>ýæ\x01 6ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01 $ý\0\x04\0"=ýä\x01">ýä\x01"? \f \x11jý	\x02\0"@ýæ\x01 3ý\fz7>z7>z7>z7>ýæ\x01 4ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01 ,ý\0\x04\0"Aýä\x01"B 0 . -ýå\x01"-ýæ\x01 2 1 /ýå\x01".ýæ\x01ýä\x01"/ýå\x01"1 D \r \x11j*\x02\0ý\x13"Cýæ\x01ýä\x01ý\v\x04\x10 % 1 @ýæ\x01 ? Cýæ\x01ýå\x01ý\v\x04\0 \x07 !j"\f 9 2 :ýæ\x01 0 ;ýæ\x01ýå\x01"1 = 6ý\fz7>z7>z7>z7>ýæ\x01 5ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"5ýä\x01"6ýæ\x01 A 4ý\fz7>z7>z7>z7>ýæ\x01 3ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"3 2 -ýæ\x01 0 .ýæ\x01ýå\x01"-ýå\x01". D Gý\x13"4ýæ\x01ýä\x01ý\v\x04\x10 \f . 9ýæ\x01 6 4ýæ\x01ýå\x01ý\v\x04\0 \x07  j"\f 8 5 1ýå\x01".ýæ\x01 - 3ýä\x01"- D Fý\x13"1ýæ\x01ýä\x01ý\v\x04\x10 \f - 8ýæ\x01 . 1ýæ\x01ýå\x01ý\v\x04\0 \x07 \x1ej"\x07 7 > <ýå\x01"-ýæ\x01 / Býä\x01". D Eý\x13"/ýæ\x01ýä\x01ý\v\x04\x10 \x07 . 7ýæ\x01 - /ýæ\x01ýå\x01ý\v\x04\0 \vA\x02j"\v \x1cH\r\0\v \x01 \x12j!\x01 	 *j!	 \x15A\x01j"\x15 \nG\r\0\v\v\f\x01\vAÕ\nAÄ	A\x02AÚ\b\x10\0\0\v\v \x03 \x02 \x03 \x13F"\x13\x1b!\x01 \x02 \x03 \x13\x1b!\x13 \b &A\x01kl \x19j!\x19 \x06 \'G \x06A\x01j!\x06 (!	\r\0\v\v \x01\x0f\vA¹\nAÄ	Aò\x07Aø\b\x10\0\0\vÕ\x0f\x02\x05{\x05 \x01 \x02G\x04@ \0(\x02lE\x04@ \0(\x02\0"\nA m!\f\x02@\x02@ \x03\x04@ \nA\x1fJ\r\x01 \x02 \nA\x02tjAà\0k!\x03 \x01 \nA\x04mA\x02tj"\vA\x10j!\0 \vý\0\x04\0"\x05!\x04\f\x02\v \nA N\x04@ \x02 \fA\x06tj!	A\0!\x03\x03@ \x02 \x03A\x05t"\vj"\r \x01 \x03A\x07tj"\0ý\0\x04\0"\x04 \0ý\0\x04\x10"\x05ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04\x10 \r \x04 \x05ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\0 	 \vj"\v \0ý\0\x04@"\x04 \0ý\0\x04P"\x05ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04\x10 \v \x04 \x05ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\0 \x03A\x01j"\x03 \fG\r\0\v\v \x02 \nA\x02mA\x02tjA\x10k"\0 \x01ý\0\x04 "\x05 \x01ý\0\x040"\x06ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"\x04 \x05 \x06ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"\x06ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1fý\v\x04\0 \nAÀ\0H"\rE\x04@ \x01A j!\x03A\x01!\v\x03@ \x04!\x05 \0"	A k"\0 \x03ý\0\x04\x01"\x07 \x03ý\0\x04\x01"\bý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"\x04 \x07 \bý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"\x07ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1fý\v\x04\0 	A\x10k \x07 \x05ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1fý\v\x04\0 \x03A\x01j!\x03 \vA\x01j"\v \fG\r\0\v\v \0A\x10k \x06 \x04ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1fý\v\x04\0 \x02 \nA\x02tjA\x10k"\x02 \x01ý\0\x04`"\x05 \x01ý\0\x04p"\x06ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"\x04 \x05 \x06ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"\x06ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1fý\v\x04\0 \rE\x04@ \x01Aà\0j!\x01A\x01!\x03\x03@ \x04!\x05 \x02"\0A k"\x02 \x01ý\0\x04\x01"\x07 \x01ý\0\x04\x01"\bý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"\x04 \x07 \bý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"\x07ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1fý\v\x04\0 \0A\x10k \x07 \x05ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1fý\v\x04\0 \x01A\x01j!\x01 \x03A\x01j"\x03 \fG\r\0\v\v \x02A\x10k \x06 \x04ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1fý\v\x04\0\x0f\v \x01 \fA\x06tj!	A\0!\x03\x03@ \x02 \x03A\x07tj"\0 \x01 \x03A\x05t"\vj"\rý\0\x04\0"\x04 \rý\0\x04\x10"\x05ý\r\x04\x05\x06\x07\f\r\x0e\x0f\x14\x15\x16\x17\x1c\x1d\x1e\x1fý\v\x04\x10 \0 \x04 \x05ý\r\0\x01\x02\x03\b	\n\v\x10\x11\x12\x13\x18\x19\x1a\x1bý\v\x04\0 \0 	 \vj"\vý\0\x04\0"\x04 \vý\0\x04\x10"\x05ý\r\x04\x05\x06\x07\f\r\x0e\x0f\x14\x15\x16\x17\x1c\x1d\x1e\x1fý\v\x04P \0 \x04 \x05ý\r\0\x01\x02\x03\b	\n\v\x10\x11\x12\x13\x18\x19\x1a\x1bý\v\x04@ \x03A\x01j"\x03 \fG\r\0\v \x01 \nA|qj"	A\x10j!\0 \x02 \nA\x02tjAà\0k!\x03 	ý\0\x04\0!\x05A\0!	 \nAÀ\0I\x04@ \x05!\x04\f\x01\vA\x01!\v \x05!\x04\x03@ \0ý\0\x04\0"\x07 \x04ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f!\x06 \x03 \0ý\0\x04\x10"\x04 \x07ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f"\x07 \x06ý\r\x04\x05\x06\x07\f\r\x0e\x0f\x14\x15\x16\x17\x1c\x1d\x1e\x1fý\v\x04\x10 \x03 \x07 \x06ý\r\0\x01\x02\x03\b	\n\v\x10\x11\x12\x13\x18\x19\x1a\x1bý\v\x04\0 \x03A\x01k!\x03 \0A j!\0A\x01!	 \vA\x01j"\v \fG\r\0\v\v \x03 \x05 \0ý\0\x04\0"\x05ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f"\x06 \x05 \x04ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f"\x04ý\r\x04\x05\x06\x07\f\r\x0e\x0f\x14\x15\x16\x17\x1c\x1d\x1e\x1fý\v\x04\x10 \x03 \x06 \x04ý\r\0\x01\x02\x03\b	\n\v\x10\x11\x12\x13\x18\x19\x1a\x1bý\v\x04\0 \x02 \nA\x02tjA k!\x02 \x01 \nA\x03lA\x04mA\x02tj"\0A\x10j!\x01 \0ý\0\x04\0!\x05\x02@ 	E\x04@ \x05!\x04\f\x01\vA\x01!\x03 \x05!\x04\x03@ \x01ý\0\x04\0"\x07 \x04ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f!\x06 \x02 \x01ý\0\x04\x10"\x04 \x07ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f"\x07 \x06ý\r\x04\x05\x06\x07\f\r\x0e\x0f\x14\x15\x16\x17\x1c\x1d\x1e\x1fý\v\x04\x10 \x02 \x07 \x06ý\r\0\x01\x02\x03\b	\n\v\x10\x11\x12\x13\x18\x19\x1a\x1bý\v\x04\0 \x02A\x01k!\x02 \x01A j!\x01 \x03A\x01j"\x03 \fG\r\0\v\v \x02 \x05 \x01ý\0\x04\0"\x05ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f"\x06 \x05 \x04ý\r\0\x01\x02\x03\x04\x05\x06\x07\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f"\x04ý\r\x04\x05\x06\x07\f\r\x0e\x0f\x14\x15\x16\x17\x1c\x1d\x1e\x1fý\v\x04\x10 \x02 \x06 \x04ý\r\0\x01\x02\x03\b	\n\v\x10\x11\x12\x13\x18\x19\x1a\x1bý\v\x04\0\x0f\v \0(\x02\x04!	\x02@ \x03\x04@ 	A\0L\r\x01 	A\x02v!\x03A\0!\0\x03@ \x02 \0A\x05tj"\n \x01 \0A\x03q \x03l \0A\x02vjA\x05tj"\fý\0\x04\0"\x04 \fý\0\x04\x10"\x05ý\r\x04\x05\x06\x07\f\r\x0e\x0f\x14\x15\x16\x17\x1c\x1d\x1e\x1fý\v\x04\x10 \n \x04 \x05ý\r\0\x01\x02\x03\b	\n\v\x10\x11\x12\x13\x18\x19\x1a\x1bý\v\x04\0 \0A\x01j"\0 	G\r\0\v\f\x01\v 	A\0L\r\0 	A\x02v!\x03A\0!\0\x03@ \x02 \0A\x03q \x03l \0A\x02vjA\x05tj"\n \x01 \0A\x05tj"\fý\0\x04\0"\x04 \fý\0\x04\x10"\x05ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\0 \n \x04 \x05ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04\x10 \0A\x01j"\0 	G\r\0\v\v\x0f\vA¤\bAÄ	A	A	\x10\0\0\v¼\x0e\x02\x12\x03|#\0A\x10k"\v$\0\x02@ \0¼"\x0fAÿÿÿÿ\x07q"\x03AÚ¤î\x04M\x04@ \x01 \0»"\x15 \x15DÈÉm0_ä?¢D\0\0\0\0\0\x008C D\0\0\0\0\0\x008Ã "\x14D\0\0\0Pû!ù¿¢  \x14Dcb\x1aa´\x10Q¾¢ "\x169\x03\0 \x14ü\x02!\x03 \x16D\0\0\0`û!é¿c\x04@ \x01 \x15 \x14D\0\0\0\0\0\0ð¿ "\x14D\0\0\0Pû!ù¿¢  \x14Dcb\x1aa´\x10Q¾¢ 9\x03\0 \x03A\x01k!\x03\f\x02\v \x16D\0\0\0`û!é?dE\r\x01 \x01 \x15 \x14D\0\0\0\0\0\0ð? "\x14D\0\0\0Pû!ù¿¢  \x14Dcb\x1aa´\x10Q¾¢ 9\x03\0 \x03A\x01j!\x03\f\x01\v \x03Aü\x07O\x04@ \x01 \0 \0»9\x03\0A\0!\x03\f\x01\v \v \x03 \x03A\x17vA\x01k"\x03A\x17tk¾»9\x03\b \vA\bj!\n#\0A°\x04k"\x05$\0 \x03 \x03A\x03kA\x18m"\x02A\0 \x02A\0J\x1b"\x06Ahlj!	A\v(\x02\0"\bA\0N\x04@ \bA\x01j!\x03 \x06!\x02\x03@ \x05AÀ\x02j \x04A\x03tj \x02A\0H\x04|D\0\0\0\0\0\0\0\0\x05 \x02A\x02t(\x02 \v·\v9\x03\0 \x02A\x01j!\x02 \x04A\x01j"\x04 \x03G\r\0\v\v 	A\x18k!\x07A\0!\x03 \bA\0 \bA\0J\x1b!\x04\x03@A\0!\x02D\0\0\0\0\0\0\0\0!\x14\x03@ \n \x02A\x03tj+\x03\0 \x05AÀ\x02j \x03 \x02kA\x03tj+\x03\0¢ \x14 !\x14 \x02A\x01j"\x02A\x01G\r\0\v \x05 \x03A\x03tj \x149\x03\0 \x03 \x04F \x03A\x01j!\x03E\r\0\vA/ 	k!\x10A0 	k!\x0e \x06A\x02tA \vj!\x11 \b!\x03\x02@\x03@ \x05 \x03A\x03tj+\x03\0!\x14A\0!\x02 \x03!\x04 \x03A\0J\x04@\x03@ \x05Aà\x03j \x02A\x02tj \x14D\0\0\0\0\0\0p>¢ü\x02·"\x15D\0\0\0\0\0\0pÁ¢ \x14 ü\x026\x02\0 \x05 \x04A\x03tjA\bk+\x03\0 \x15 !\x14 \x04A\x01k!\x04 \x02A\x01j"\x02 \x03G\r\0\v\v \x14 \x07\x10\b"\x14 \x14D\0\0\0\0\0\0À?¢D\0\0\0\0\0\0 À¢ "\x14 \x14ü\x02"\f·¡!\x14\x02@\x02@\x02@\x02 \x07A\0L"\x12E\x04@ \x03A\x02t \x05j"\x02 \x02(\x02Ü\x03"\x02 \x02 \x0eu"\x02 \x0etk"\x046\x02Ü\x03 \x02 \fj!\f \x04 \x10u\f\x01\v \x07\r\x01 \x03A\x02t \x05j(\x02Ü\x03A\x17u\v"\rA\0L\r\x02\f\x01\vA\x02!\r \x14D\0\0\0\0\0\0à?f\r\0A\0!\r\f\x01\vA\0!\x02A\0!\x06A\x01!\x04 \x03A\0J\x04@\x03@ \x05Aà\x03j \x02A\x02tj"\x13(\x02\0!\x04\x02\x02@ \x13 \x06\x04Aÿÿÿ\x07\x05 \x04E\r\x01A\b\v \x04k6\x02\0A\x01!\x06A\0\f\x01\vA\0!\x06A\x01\v!\x04 \x02A\x01j"\x02 \x03G\r\0\v\v\x02@ \x12\r\0Aÿÿÿ\x03!\x02\x02@\x02@ \x07A\x01k\x0e\x02\x01\0\x02\vAÿÿÿ\x01!\x02\v \x03A\x02t \x05j"\x06 \x06(\x02Ü\x03 \x02q6\x02Ü\x03\v \fA\x01j!\f \rA\x02G\r\0D\0\0\0\0\0\0ð? \x14¡!\x14A\x02!\r \x04\r\0 \x14D\0\0\0\0\0\0ð? \x07\x10\b¡!\x14\v \x14D\0\0\0\0\0\0\0\0a\x04@A\0!\x04 \x03!\x02\x02@ \x03 \bL\r\0\x03@ \x05Aà\x03j \x02A\x01k"\x02A\x02tj(\x02\0 \x04r!\x04 \x02 \bJ\r\0\v \x04E\r\0\x03@ \x07A\x18k!\x07 \x05Aà\x03j \x03A\x01k"\x03A\x02tj(\x02\0E\r\0\v\f\x03\vA\x01!\x02\x03@ \x02"\x04A\x01j!\x02 \x05Aà\x03j \b \x04kA\x02tj(\x02\0E\r\0\v \x03 \x04j!\x04\x03@ \x05AÀ\x02j \x03A\x01j"\x03A\x03tj \x11 \x03A\x02tj(\x02\0·9\x03\0A\0!\x02D\0\0\0\0\0\0\0\0!\x14\x03@ \n \x02A\x03tj+\x03\0 \x05AÀ\x02j \x03 \x02kA\x03tj+\x03\0¢ \x14 !\x14 \x02A\x01j"\x02A\x01G\r\0\v \x05 \x03A\x03tj \x149\x03\0 \x03 \x04H\r\0\v \x04!\x03\f\x01\v\v\x02@ \x14A\x18 	k\x10\b"\x14D\0\0\0\0\0\0pAf\x04@ \x05Aà\x03j \x03A\x02tj \x14D\0\0\0\0\0\0p>¢ü\x02"\x02·D\0\0\0\0\0\0pÁ¢ \x14 ü\x026\x02\0 \x03A\x01j!\x03 	!\x07\f\x01\v \x14ü\x02!\x02\v \x05Aà\x03j \x03A\x02tj \x026\x02\0\vD\0\0\0\0\0\0ð? \x07\x10\b!\x14 \x03A\0N\x04@ \x03!\x02\x03@ \x05 \x02"\x04A\x03tj \x14 \x05Aà\x03j \x02A\x02tj(\x02\0·¢9\x03\0 \x02A\x01k!\x02 \x14D\0\0\0\0\0\0p>¢!\x14 \x04\r\0\v \x03!\x06\x03@\x02@ \b \x03 \x06k"\x04 \x04 \bJ\x1b"\x07A\0H\x04@D\0\0\0\0\0\0\0\0!\x14\f\x01\v \x05 \x06A\x03tj!	A\0!\x02D\0\0\0\0\0\0\0\0!\x14\x03@ \x02A\x03t"\n+\x03ð  	 \nj+\x03\0¢ \x14 !\x14 \x02 \x07G \x02A\x01j!\x02\r\0\v\v \x05A \x01j \x04A\x03tj \x149\x03\0 \x06A\0J \x06A\x01k!\x06\r\0\v\vD\0\0\0\0\0\0\0\0!\x14 \x03A\0N\x04@\x03@ \x03"\x02A\x01k!\x03 \x14 \x05A \x01j \x02A\x03tj+\x03\0 !\x14 \x02\r\0\v\v \v \x14 \x14 \r\x1b9\x03\0 \x05A°\x04j$\0 \fA\x07q!\x03 \v+\x03\0!\x14 \x0fA\0H\x04@ \x01 \x149\x03\0A\0 \x03k!\x03\f\x01\v \x01 \x149\x03\0\v \vA\x10j$\0 \x03\vùr\x03*\x18{	}\x02@#\0A\x10k"\x1e$\0 \0"\x1a(\x02\f!\0 \x1eA\x01 \x1a(\x02\x04"\x15A\x01t"\x13 \x03\x1bA\x04tk""$\0 \x1e \x03 " \x03\x1b"\x166\x02\f \x1e \x02"\x146\x02\b\x02@\x02@\x02@\x02@ \x01"" \x02rA\x03qE\x04@ \x1aA\bj!% \0A\x01q!\0\x02@ \x04E\x04@ \x16 \x02 \0\x1b!\x11\x02@ \x1a(\x02lE\x04@ \x16 \x02\x02 \x1a(\x02x!\x0e\x02@ \x02 \x16 \0\x1b"\x1f \x11F\r\0 \x01 \x11 \x1f \x01 \x1fF\x1b"\x02F\r\0 %(\x02\x04"\x17A\0J\x04@ \x13A\x01k!\x19A\x01!\0 \x13!\x03\x03@ \x19 \x13 \x03m"\x05 % \x17 \0"\x07kA\x02tj(\x02\b"\0A\x01klk!\x19 \x03 \0m!\x03\x02@\x02@\x02@\x02@\x02@\x02@ \0A\x02k\x0e\x04\x02\x01\x04\0\x03\v \x03A\0L\r\x04 \x0e \x19A\x02tj"\x0f \x05A\x02t"\0j"\f \0j"\n \0j!\r \x02 \x05A lj"\bA\x10k!\x04 \x01 \x05 \x03AslA\x04tj"\x01A\x10k!\x06 \x03A\x03l!\v \x03A\x02t!\x10A\x01!\0 \x03A\x01t!\x18 \x03A\x05l!\x1d\x03@ \b \0A\x05l"	A\x01j \x05lA\x04tj \x01 \0 \x03j \x05lA\x04tjý\0\x04\0"/ \x01 \0 \x1dj \x05lA\x04tjý\0\x04\0"1 \x01 \0 \x18j \x05lA\x04tjý\0\x04\0"3ýä\x01"0 \x01 \0 \x10j \x05lA\x04tjý\0\x04\0"4 \x01 \0 \vj \x05lA\x04tjý\0\x04\0"6ýä\x01"2ýä\x01ýä\x01ý\v\x04\0 \x04 	A\x03j \x05lA\x04t"\x12j / 0ý\fz7>z7>z7>z7>ýæ\x01 2ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01ý\v\x04\0 \b \x12j 1 3ýå\x01"1ý\fqxs?qxs?qxs?qxs?ýæ\x01 4 6ýå\x01"3ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01ýä\x01ý\v\x04\0 \x04 	A\x05j \x05lA\x04t"	j / 2ý\fz7>z7>z7>z7>ýæ\x01 0ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01ý\v\x04\0 \b 	j 1ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01 3ý\fqxs?qxs?qxs?qxs?ýæ\x01ýå\x01ý\v\x04\0 \0 \x03G \0A\x01j!\0\r\0\v \x05A\x01F\r\x04 \x05A\x03H\r\x04 \x05A\x02j!\x1bA\x01!\x01\x03@ \x06 \x01 \x03j \x05lA\x04tj!\x1c \x06 \x01 \x1dj \x05lA\x04tj!  \x06 \x01 \x10j \x05lA\x04tj!! \x06 \x01 \vj \x05lA\x04tj!& \x06 \x01 \x18j \x05lA\x04tj!\' \x04 \x01A\x05l"\0A\x04j \x05lA\x04tj!( \x04 \0A\x05j \x05lA\x04tj!) \x04 \0A\x02j \x05lA\x04tj!*A\x03!\b \x04 \0A\x03j \x05lA\x04tj!+ \x04 \0A\x01j \x05lA\x04tj!,\x03@ , \bA\x04t"\0j"#A\x10k \0 \x1cj"-A\x10ký\0\x04\0"/ \f \bA\x02t"\x12A\bk"	jý	\0\0"3 \0 &j"$ý\0\x04\0"4ýæ\x01 \f \x12A\fk"\x12jý	\0\0"6 $A\x10ký\0\x04\0"5ýæ\x01ýä\x01": 	 \njý	\0\0"7 \0 !j"$ý\0\x04\0"8ýæ\x01 \n \x12jý	\0\0"9 $A\x10ký\0\x04\0";ýæ\x01ýä\x01"<ýä\x01"0 	 \x0fjý	\0\0"= \0 \'j"$ý\0\x04\0">ýæ\x01 \x0f \x12jý	\0\0"? $A\x10ký\0\x04\0"@ýæ\x01ýä\x01"A 	 \rjý	\0\0"B \0  j"	ý\0\x04\0"Cýæ\x01 \r \x12jý	\0\0"D 	A\x10ký\0\x04\0"Eýæ\x01ýä\x01"Fýä\x01"2ýä\x01ýä\x01ý\v\x04\0 # -ý\0\x04\0"1 3 5ýæ\x01 6 4ýæ\x01ýå\x01"6 7 ;ýæ\x01 9 8ýæ\x01ýå\x01"5ýä\x01"3 = @ýæ\x01 ? >ýæ\x01ýå\x01"7 B Eýæ\x01 D Cýæ\x01ýå\x01"8ýä\x01"4ýä\x01ýå\x01ý\v\x04\0 \0 +j"	A\x10k / 2ý\fz7>z7>z7>z7>ýæ\x01 0ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"9 6 5ýå\x01"6ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01 7 8ýå\x01"5ý\fqxs?qxs?qxs?qxs?ýæ\x01ýä\x01"7ýå\x01ý\v\x04\0 * \x1b \bkA\x04t"\x12j"#A\x10k 7 9ýä\x01ý\v\x04\0 	 < :ýå\x01":ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01 F Aýå\x01"7ý\fqxs?qxs?qxs?qxs?ýæ\x01ýä\x01"8 1 4ý\fz7>z7>z7>z7>ýæ\x01 3ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýå\x01"9ýä\x01ý\v\x04\0 # 8 9ýå\x01ý\v\x04\0 \0 )j"\0A\x10k / 0ý\fz7>z7>z7>z7>ýæ\x01 2ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"/ 5ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01 6ý\fqxs?qxs?qxs?qxs?ýæ\x01ýå\x01"0ýå\x01ý\v\x04\0 \x12 (j"	A\x10k 0 /ýä\x01ý\v\x04\0 \0 7ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01 :ý\fqxs?qxs?qxs?qxs?ýæ\x01ýå\x01"/ 1 3ý\fz7>z7>z7>z7>ýæ\x01 4ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýå\x01"0ýä\x01ý\v\x04\0 	 / 0ýå\x01ý\v\x04\0 \bA\x02j"\b \x05L\r\0\v \x01 \x03F \x01A\x01j!\x01E\r\0\v\f\x04\v \x03A\0L\r\x03 \x0e \x19A\x02tj"\x06 \x05A\x02tj!\b \x03A\x01t!	 \x02 \x05A\x04tjA\x10k!\x12A\0!\0\x03@ \x02 \0A\x03l"\x04 \x05lA\x04tj \x01 \0 \x05lA\x04tjý\0\x04\0"/ \x01 \0 \x03j \x05lA\x04tjý\0\x04\0"0 \x01 \0 	j \x05lA\x04tjý\0\x04\0"2ýä\x01"1ýä\x01ý\v\x04\0 \x02 \x04A\x02j \x05lA\x04tj 2 0ýå\x01ý\f×³]?×³]?×³]?×³]?ýæ\x01ý\v\x04\0 \x12 \x04A\x01j \x05lA\x04tj / 1ý\f\0\0\0¿\0\0\0¿\0\0\0¿\0\0\0¿ýæ\x01ýä\x01ý\v\x04\0 \0A\x01j"\0 \x03G\r\0\vA\0!\x04 \x05A\x03H\r\x03\x03@A\x02!\0 \x04 	j \x05lA\x04t!\x12 \x03 \x04j \x05lA\x04t!\x0f \x04 \x05lA\x04t!\f \x04A\x03l"\n \x05lA\x04t!\r \nA\x02j \x05lA\x04t!\v \nA\x01j \x05lA\x04t!\x18\x03@ \x02 \0A\x01k"\x1dA\x04t"\nj"\x1b \rj \x01 \nj"\n \fjý\0\x04\0"/ \n \x0fjý\0\x04\0"0 \x06 \0A\x02tA\bk"\x1cjý	\0\0"2ýæ\x01 \x01 \0A\x04t" j"\x10 \x0fjý\0\x04\0"1 \x06 \x1dA\x02t"\x1djý	\0\0"3ýæ\x01ýä\x01"4 \n \x12jý\0\x04\0"6 \b \x1cjý	\0\0"5ýæ\x01 \x10 \x12jý\0\x04\0": \b \x1djý	\0\0"7ýæ\x01ýä\x01"8ýä\x01"9ýä\x01ý\v\x04\0 \x02  j"\n \rj \f \x10jý\0\x04\0"; 1 2ýæ\x01 0 3ýæ\x01ýå\x01"0 : 5ýæ\x01 6 7ýæ\x01ýå\x01"2ýä\x01"1ýä\x01ý\v\x04\0 \v \x1bj 0 2ýå\x01ý\f×³]?×³]?×³]?×³]?ýæ\x01"0 / 9ý\f\0\0\0?\0\0\0?\0\0\0?\0\0\0?ýæ\x01ýå\x01"/ýä\x01ý\v\x04\0 \x02 \x05 \0kA\x04tj \x18j"\x10A\x10k / 0ýå\x01ý\v\x04\0 \n \vj 8 4ýå\x01ý\f×³]?×³]?×³]?×³]?ýæ\x01"/ ; 1ý\f\0\0\0?\0\0\0?\0\0\0?\0\0\0?ýæ\x01ýå\x01"0ýä\x01ý\v\x04\0 \x10 / 0ýå\x01ý\v\x04\0 \0A\x02j"\0 \x05H\r\0\v \x04A\x01j"\x04 \x03G\r\0\v\f\x03\v \x01!\0 \x03 \x05l"\x06A\0J\x04@A\0!\x01\x03@ \x02 \x01A\x05tj \0 \x01A\x04tj"\x04ý\0\x04\0"/ \x04 \x06A\x04tjý\0\x04\0"0ýä\x01ý\v\x04\0 \x02 \x01 \x05j"\x01A\x05tjA\x10k / 0ýå\x01ý\v\x04\0 \x01 \x06H\r\0\v\v \x0e \x19A\x02tj!\b\x02@ \x05A\x02H\r\0 \x05A\x02G\x04@ \x06A\0J\x04@A\0!\x01\x03@ \x01 \x05j"\x04A\x01t!\x0f \x02 \x01A\x05tj!	 \0 \x01A\x04tj!\x12A\x02!\x01\x03@ \x12 \x01A\x01k"\fA\x04t"\nj"\rý\0\x04\0!/ 	 \x01A\x04t"\vj \v \x12j"\vý\0\x04\0"0 \v \x06A\x04t"\x10jý\0\x04\0"2 \b \x01A\x02tjA\bký	\0\0"1ýæ\x01 \r \x10jý\0\x04\0"3 \b \fA\x02tjý	\0\0"4ýæ\x01ýå\x01"6ýä\x01ý\v\x04\0 \x02 \x0f \x01kA\x04tj"\f 6 0ýå\x01ý\v\x04\0 	 \nj / 2 4ýæ\x01 3 1ýæ\x01ýä\x01"0ýä\x01ý\v\x04\0 \fA\x10k / 0ýå\x01ý\v\x04\0 \x01A\x02j"\x01 \x05H\r\0\v \x04"\x01 \x06H\r\0\v\v \x05A\x01q\r\x01\v \x06A\0L\r\0 \x02 \x05A\x04t"\x01j!\x04 \0 \x01j \x06A\x04tjA\x10k!\bA\0!\x01\x03@ \x04 \x01A\x05tj"	 \b \x01A\x04tjý\0\x04\0ýá\x01ý\v\x04\0 	A\x10k \0 \x01 \x05j"\x01A\x04tjA\x10ký\0\x04\0ý\v\x04\0 \x01 \x06H\r\0\v\v\f\x02\vAÝ\nAÄ	AË\x06Aî\b\x10\0\0\v \x0e \x19A\x02tj"\0!\x12 \0 \x05A\x02t"\bj"	!\x0f \x03 \x05l"\x06A\0J\x04@ \x01 \x06A\x04t"\fj!\n \x05A\x06t!\r \x05A\x05t!\v \x06A0l!\x10 \x06A\x05t!\x18 \x01!\0 \x02!\x04\x03@ \0 \x10jý\0\x04\0!/ \0 \fjý\0\x04\0!0 \x04 \vj"\x1dA\x10k \0ý\0\x04\0"2 \0 \x18jý\0\x04\0"1ýå\x01ý\v\x04\0 \x1d / 0ýå\x01ý\v\x04\0 \x04 2 1ýä\x01"2 0 /ýä\x01"/ýä\x01ý\v\x04\0 \x04 \rj"\x04A\x10k 2 /ýå\x01ý\v\x04\0 \0 \x05A\x04tj"\0 \nI\r\0\v\v \b 	j!\f\x02@ \x05A\x02H\r\0\x02@ \x05A\x02G\x04@ \x06A\0L\r\x02 \x06A0l!\x18 \x06A\x05t!\x1d \x01A\x10j!\x1bA\0!\b \x05A0l!\n \x05A\x05t!\r\x03@ \x02 \bA\x06t"\x1cj!	 \x1b \bA\x04tj!\0A\x02!\x04\x03@ 	 \x04A\x01k"\x10A\x04tj"  \0ý\0\x04\0"/ \0 \x1dj"!ý\0\x04\0"0 \x0f \x04A\x02tA\bk"\vjý	\0\0"2ýæ\x01 !ý\0\x04\x10"1 \x0f \x10A\x02t"\x10jý	\0\0"3ýæ\x01ýä\x01"4ýä\x01"6 \0 \x06A\x04tj"!ý\0\x04\0"5 \v \x12jý	\0\0":ýæ\x01 !ý\0\x04\x10"7 \x10 \x12jý	\0\0"8ýæ\x01ýä\x01"9 \0 \x18j"!ý\0\x04\0"; \v \fjý	\0\0"<ýæ\x01 !ý\0\x04\x10"= \f \x10jý	\0\0">ýæ\x01ýä\x01"?ýä\x01"@ýä\x01ý\v\x04\0 \x02 \x05 \x04kA\x04t"\vj \x1cjA\x10k"\x10 \nj 6 @ýå\x01ý\v\x04\0 \r  j / 4ýå\x01"/ 7 :ýæ\x01 5 8ýæ\x01ýå\x01"4 = <ýæ\x01 ; >ýæ\x01ýå\x01"6ýå\x01"5ýä\x01ý\v\x04\0 \x10 \x05A\x04t" j / 5ýå\x01ý\v\x04\0 	 \x04A\x04tj"\x10 4 6ýä\x01"/ 1 2ýæ\x01 0 3ýæ\x01ýå\x01"0 \0ý\0\x04\x10"2ýä\x01"1ýä\x01ý\v\x04\0 	 \vj"\v \nj / 1ýå\x01ý\v\x04\0 \r \x10j ? 9ýå\x01"/ 2 0ýå\x01"0ýä\x01ý\v\x04\0 \v  j / 0ýå\x01ý\v\x04\0 \0A j!\0 \x04A\x02j"\x04 \x05H\r\0\v \x05 \bj"\b \x06H\r\0\v \x05A\x01qE\r\x01\f\x02\v \x06A\0L\r\x01\v \x05A0l!\x04 \x05A\x05t!\b \x06A\x05t!	 \x06A0l!\x12 \x02 \x05A\x04t"\x0fA\x10k"\0j!\f \0 \x01j!\nA\0!\0\x03@ \n \0A\x04tj"\x01 	jý\0\x04\0!/ \f \0A\x06t"\rj"\v \x01ý\0\x04\0"0 \x01 \x12jý\0\x04\0"2 \x01 \x06A\x04tjý\0\x04\0"1ýå\x01ý\fó\x045¿ó\x045¿ó\x045¿ó\x045¿ýæ\x01"3ýä\x01ý\v\x04\0 \b \vj 0 3ýå\x01ý\v\x04\0 \x02 \rj"\x01 \x0fj 1 2ýä\x01ý\fó\x045¿ó\x045¿ó\x045¿ó\x045¿ýæ\x01"0 /ýå\x01ý\v\x04\0 \x01 \x04j 0 /ýä\x01ý\v\x04\0 \0 \x05j"\0 \x06H\r\0\v\v\v \x1f \x11 \x02 \x1fF"\0\x1b!\x01 \x11 \x1f \0\x1b!\x02 \x07A\x01j!\0 \x07 \x17G\r\0\v\v \x01\f\x01\vA¹\nAÄ	A°\x06Aî\b\x10\0\0\v \x14G"\x02\x1b!\x01 \x1a(\x02t!\x03 \x14 \x16 \x02\x1b"\0 \x01G\x04@ \x01 \x15A\x05tjA\x10ký\0\x04\0!/ \x01ý\0\x04p!2 \x01ý\0\x04\0!0 \0 \x03ý\0\x040"1ý\f\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0 \x01ý\0\x040"3ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"4 \x01ý\0\x04\x10"6 \x01ý\0\x04P"5ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f":ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"7ýæ\x01 \x03ý\0\x04 "8ý\f\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0 \x01ý\0\x04@"9ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"; \x01ý\0\x04 "< \x01ý\0\x04`"=ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f">ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"?ýæ\x01ýä\x01"@ý\f\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0 9ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"9 < =ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"<ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"=ýä\x01"A \x03ý\0\x04\x10"Bý\f\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0 3ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"3 6 5ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"6ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"5ýæ\x01 \x03ý\0\x04\0"C 9 <ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"9ýæ\x01ýä\x01"< \x03ý\0\x04P"D 4 :ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"4ýæ\x01 \x03ý\0\x04@": ; >ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f";ýæ\x01ýä\x01">ýä\x01"Eýä\x01ý\v\x04\x10 \0 3 6ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"3 8 7ýæ\x01 1 ?ýæ\x01ýå\x01"1ýå\x01"6 > <ýå\x01"7ýå\x01ý\v\x04@ \0 6 7ýä\x01ý\v\x04  \0 : 4ýæ\x01 D ;ýæ\x01ýå\x01"4 C 5ýæ\x01 B 9ýæ\x01ýå\x01"6ýå\x01"5 = @ýå\x01":ýå\x01ý\v\x040 \0 1 3ýä\x01"1 6 4ýä\x01"3ýå\x01ý\v\x04` \0 E Aýå\x01ý\v\x04p \0 : 5ýä\x01ý\v\x04P \0 1 3ýä\x01ý\v\x04\0 \0 0ý\x1f\0"G 0ý\x1f\x02"H"I 0ý\x1f\x01"J 0ý\x1f\x03"L"M8\x02\x10 \0 G H8\x02@ \0 /ý\x1f\x01"G /ý\x1f\x03"H"KCó\x045? /ý\x1f\0"N8\x02  \0 G HCó\x045¿"G /ý\x1f\x02"H8\x020 \0 KCó\x045¿ N8\x02` \0 G H8\x02p \0 L J8\x02P \0 I M8\x02\0 \x15A\bN\x04@A\x02 \x15A\x04m"\x04 \x04A\x02L\x1b!\x19A\x01!\x07\x03@ 2 \x01 \x07A\x07t"\x13j"\x04ý\0\x040"0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f!/ 2 0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17!0 \x04ý\0\x04p!2 \0 \x13j"\x13 \x03 \x07Aà\0lj"\x05ý\0\x04\x10"1 0 \x04ý\0\x04\x10"3 \x04ý\0\x04P"4ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"6ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"5ýæ\x01 \x05ý\0\x04\0": \x04ý\0\x04\0"7 \x04ý\0\x04@"8ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"9 \x04ý\0\x04 "; \x04ý\0\x04`"<ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"=ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f">ýæ\x01ýä\x01"? \x05ý\0\x04P"@ / 3 4ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"3ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"4ýæ\x01 \x05ý\0\x04@"A 7 8ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"7 ; <ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"8ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f";ýæ\x01ýä\x01"<ýä\x01"B \x05ý\0\x040"C / 3ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"/ýæ\x01 \x05ý\0\x04 "3 7 8ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"7ýæ\x01ýä\x01"8 9 =ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"9ýä\x01"=ýå\x01ý\v\x04p \x13 3 /ýæ\x01 C 7ýæ\x01ýå\x01"/ 0 6ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"0ýä\x01"3 : 5ýæ\x01 1 >ýæ\x01ýå\x01"1 A 4ýæ\x01 @ ;ýæ\x01ýå\x01"4ýä\x01"6ýå\x01ý\v\x04` \x13 9 8ýå\x01"5 4 1ýå\x01"1ýä\x01ý\v\x04P \x13 0 /ýå\x01"/ < ?ýå\x01"0ýå\x01ý\v\x04@ \x13 1 5ýå\x01ý\v\x040 \x13 / 0ýä\x01ý\v\x04  \x13 = Býä\x01ý\v\x04\x10 \x13 3 6ýä\x01ý\v\x04\0 \x07A\x01j"\x07 \x19G\r\0\v\v\f\x02\vA¤\bAÄ	A¼\nAÿ	\x10\0\0\v \x15A\0J\x04@A\0!\x01\x03@ \x11 \x01A\x05t"\x02j \x02 "jý\0\x04\0"/ " \x02A\x10r"\x02jý\0\x04\0"0ý\r\0\x01\x02\x03\b	\n\v\x10\x11\x12\x13\x18\x19\x1a\x1bý\v\x04\0 \x02 \x11j / 0ý\r\x04\x05\x06\x07\f\r\x0e\x0f\x14\x15\x16\x17\x1c\x1d\x1e\x1fý\v\x04\0 \x01A\x01j"\x01 \x15G\r\0\v\v \x15 \x11 \x14 \x16 \0\x1b \x11 \x1a(\x02x %A\x10\f \x14 \x16F\r\x04 \x14G"\0!\x02 \x15A\x04H\r\0 \x15A\x04m!\x07 \x16 \x14 \x02\x1b!\x13 \x1a(\x02t!\x05 \x14 \x16 \0\x1b!\x01A\0!\x03\x03@ \x01 \x13 \x03A\x07tj"\0ý\0\x04\x10"/ \0ý\0\x04P"0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"2 \0ý\0\x040"1 \0ý\0\x04p"3ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"4ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"6 \x05 \x03Aà\0lj"\x04ý\0\x040"5 \0ý\0\x04\0": \0ý\0\x04@"7ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"8 \0ý\0\x04 "9 \0ý\0\x04`";ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"<ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"=ýæ\x01 \x04ý\0\x04 "> / 0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"/ 1 3ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"1ýæ\x01ýä\x01"3ýå\x01"? \x04ý\0\x04\0"@ : 7ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17": 9 ;ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"7ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"9ýæ\x01 \x04ý\0\x04\x10"; 2 4ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"2ýæ\x01ýå\x01"4 \x04ý\0\x04@"A 8 <ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"8ýæ\x01 \x04ý\0\x04P"< / 0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"/ýæ\x01ýå\x01"0ýå\x01"Býä\x01ý\v\x04p \x01 : 7ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17": > =ýæ\x01 5 1ýæ\x01ýå\x01"1ýå\x01"5 ; 9ýæ\x01 @ 2ýæ\x01ýä\x01"2 < 8ýæ\x01 A /ýæ\x01ýä\x01"/ýå\x01"7ýå\x01ý\v\x04` \x01 3 6ýä\x01"3 2 /ýä\x01"/ýå\x01ý\v\x04P \x01 1 :ýä\x01"2 4 0ýä\x01"0ýå\x01ý\v\x04@ \x01 ? Býå\x01ý\v\x040 \x01 5 7ýä\x01ý\v\x04  \x01 3 /ýä\x01ý\v\x04\x10 \x01 2 0ýä\x01ý\v\x04\0 \x01A\x01j!\x01 \x03A\x01j"\x03 \x07G\r\0\v\v \x1a \x14 \x16 \x02\x1b \x1eA\fj \x1eA\bj \x02\x1b(\x02\0A\0\x10\r\f\x01\v \x1a " \x16 \x14 " \x14 \x16 \0\x1bG \0s"\0\x1b"\x02A\x01\x10\r \x1eA\bj \0EA\x02tj(\x02\0!\0 \x1a(\x02t!\x04 \x1a(\x02lE\x04@\x02@ \0 \x02G\x04@ \x02*\x02p!G \x02*\x02`!H \x02*\x02P!I \x02*\x02@!J \x02*\x020!L \x02*\x02 !M \x02*\x02\x10!K \x02*\x02\0!N \0 \x02ý\0\x04\x10"/ \x02ý\0\x04p"0ýå\x01"2 \x02ý\0\x040"1 \x02ý\0\x04P"3ýå\x01"4ýå\x01"6 4 2ýä\x01"2 \x04ý\0\x04 "4ýæ\x01 \x02ý\0\x04\0"5 \x02ý\0\x04`":ýä\x01"7 \x02ý\0\x04 "8 \x02ý\0\x04@"9ýä\x01";ýå\x01"< \x04ý\0\x040"=ýæ\x01ýå\x01">ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"? / 0ýä\x01"/ 8 9ýå\x01"0ýå\x01"8 \x04ý\0\x04\0"9ýæ\x01 5 :ýå\x01"5 1 3ýä\x01"1ýå\x01"3 \x04ý\0\x04\x10":ýæ\x01ýå\x01"@ 0 /ýä\x01"/ \x04ý\0\x04@"0ýæ\x01 1 5ýä\x01"1 \x04ý\0\x04P"5ýæ\x01ýå\x01"Aý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"Bý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04` \0 ; 7ýä\x01"7 2 =ýæ\x01 < 4ýæ\x01ýä\x01"2ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"4 3 9ýæ\x01 : 8ýæ\x01ýä\x01"3 / 5ýæ\x01 1 0ýæ\x01ýä\x01"/ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04P \0 ? Bý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04@ \0 4 0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x040 \0 6 >ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17 @ Aý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04  \0 7 2ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17 3 /ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04\x10 \x15A\x07J\x04@A\x02 \x15A\x04m"\x01 \x01A\x02L\x1b!\x06 \0A\x10k!\bA\x01!\x05\x03@ \b \x05A\x07t"\x03j"\x01 \x02 \x03j"\x03ý\0\x04\x10"/ \x03ý\0\x04p"0ýå\x01"2 \x03ý\0\x040"1 \x03ý\0\x04P"3ýå\x01"4ýå\x01"6 4 2ýä\x01"2 \x04 \x05Aà\0lj"\x07ý\0\x04 "4ýæ\x01 \x03ý\0\x04\0"5 \x03ý\0\x04`":ýä\x01"7 \x03ý\0\x04 "8 \x03ý\0\x04@"9ýä\x01";ýå\x01"< \x07ý\0\x040"=ýæ\x01ýå\x01">ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"? / 0ýä\x01"/ 8 9ýå\x01"0ýå\x01"8 \x07ý\0\x04\0"9ýæ\x01 5 :ýå\x01"5 1 3ýä\x01"1ýå\x01"3 \x07ý\0\x04\x10":ýæ\x01ýå\x01"@ 0 /ýä\x01"/ \x07ý\0\x04@"0ýæ\x01 1 5ýä\x01"1 \x07ý\0\x04P"5ýæ\x01ýå\x01"Aý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"Bý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04p \x01 ; 7ýä\x01"7 2 =ýæ\x01 < 4ýæ\x01ýä\x01"2ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"4 3 9ýæ\x01 : 8ýæ\x01ýä\x01"3 / 5ýæ\x01 1 0ýæ\x01ýä\x01"/ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04` \x01 ? Bý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04P \x01 4 0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04@ \x01 6 >ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"0 @ Aý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"1ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x040 \x01 7 2ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"2 3 /ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"/ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04  \x01 0 1ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\x10 \x01 2 /ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\0 \x05A\x01j"\x05 \x06G\r\0\v\v \0 I I"I N K"O8\x02\f \0 N K"K J J"J8\x02\b \0 O I8\x02\x04 \0 J K8\x02\0 \0 \x15A\x05tj"\x01A\x04k M H"ICó\x04µ¿ L GCó\x04µ¿"J8\x02\0 \x01A\bk G L"G G8\x02\0 \x01A\fk ICó\x04µ? J8\x02\0 \x01A\x10k M H"G G8\x02\0\f\x01\vA¤\bAÄ	A\vAÄ\b\x10\0\0\v\x02 \x1a(\x02x!\x1f \x14 \x16 \0 \x16F\x1b"\x02 \0G\x04@A\x01!\x03 %(\x02\x04"\x1dA\0J\x04@A\x01!\x01\x03@ \x13 % \x03"\x1aA\x01j"\x03A\x02tj(\x02\0"\x12 \x01"\x07l"\x01m!\x05\x02@\x02@\x02@\x02@\x02@\x02@ \x12A\x02k\x0e\x04\x02\x01\x04\0\x03\v \x07A\0L\r\x04 \x1f \x19A\x02tj"\x17 \x05A\x02t"\x04j"\x0f \x04j"\f \x04j!\n \0 \x05A lj"\bA\x10k!\x06 \x02 \x05 \x07AslA\x04tj"\0A\x10k!\x11 \x07A\x05l!\r \x07A\x02t!\v \x07A\x03l!\x10A\x01!\x04 \x07A\x01t!\x18\x03@ \b \x04A\x05l"\x0eA\x03j \x05lA\x04t"	jý\0\x04\0!/ \b \x0eA\x05j \x05lA\x04t"\x1bjý\0\x04\0!0 \0 \x04 \x07j \x05lA\x04tj \b \x0eA\x01j \x05lA\x04tjý\0\x04\0"2 \x06 	jý\0\x04\0"1 1ýä\x01"1 \x06 \x1bjý\0\x04\0"3 3ýä\x01"3ýä\x01ýä\x01ý\v\x04\0 \0 \x04 \x18j \x05lA\x04tj 2 1ý\fz7>z7>z7>z7>ýæ\x01 3ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"4 / /ýä\x01"/ý\fqxs?qxs?qxs?qxs?ýæ\x01 0 0ýä\x01"0ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01ýä\x01"6ýå\x01ý\v\x04\0 \0 \x04 \x10j \x05lA\x04tj 2 3ý\fz7>z7>z7>z7>ýæ\x01 1ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"2 /ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01 0ý\fqxs?qxs?qxs?qxs?ýæ\x01ýå\x01"/ýå\x01ý\v\x04\0 \0 \x04 \vj \x05lA\x04tj / 2ýä\x01ý\v\x04\0 \0 \x04 \rj \x05lA\x04tj 6 4ýä\x01ý\v\x04\0 \x04 \x07G \x04A\x01j!\x04\r\0\v \x05A\x01F\r\x04 \x05A\x03H\r\x04 \x05A\x02j!\x1bA\x01!\x04\x03@ \x11 \x04 \rj \x05lA\x04tj!\x1c \x11 \x04 \vj \x05lA\x04tj!  \x11 \x04 \x10j \x05lA\x04tj!! \x11 \x04 \x18j \x05lA\x04tj!& \x11 \x04 \x07j \x05lA\x04tj!\' \x06 \x04A\x05l"\bA\x01j \x05lA\x04tj!( \x06 \bA\x04j \x05lA\x04tj!) \x06 \bA\x05j \x05lA\x04tj!* \x06 \bA\x02j \x05lA\x04tj!+A\x03!\0 \x06 \bA\x03j \x05lA\x04tj!,\x03@ , \0A\x04t"\bj"\x0eý\0\x04\0!/ + \x1b \0kA\x04t"	j"#ý\0\x04\0!0 \b *j"-ý\0\x04\0!2 	 )j"	ý\0\x04\0!1 \b \'j"$A\x10k \b (j".A\x10ký\0\x04\0"3 \x0eA\x10ký\0\x04\0"? #A\x10ký\0\x04\0"@ýä\x01"4 -A\x10ký\0\x04\0"A 	A\x10ký\0\x04\0"Býä\x01"6ýä\x01ýä\x01ý\v\x04\0 $ / 0ýå\x01"5 2 1ýå\x01":ýä\x01 .ý\0\x04\0"7ýä\x01ý\v\x04\0 \n \0A\x02t"	A\bk"\x0ejý	\0\0!8 \n 	A\fk"	jý	\0\0!9 \f \x0ejý	\0\0!; 	 \fjý	\0\0!< \x0e \x0fjý	\0\0!= 	 \x0fjý	\0\0!> \b &j"# 3 4ý\fz7>z7>z7>z7>ýæ\x01 6ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"C / 0ýä\x01"/ý\fqxs?qxs?qxs?qxs?ýæ\x01 2 1ýä\x01"0ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01ýä\x01"2ýå\x01"1 \x0e \x17jý	\0\0"Dýæ\x01 ? @ýå\x01"?ý\fqxs?qxs?qxs?qxs?ýæ\x01 A Býå\x01"@ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01ýä\x01"A 7 5ý\fz7>z7>z7>z7>ýæ\x01 :ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"Býä\x01"E 	 \x17jý	\0\0"Fýæ\x01ýä\x01ý\v\x04\0 #A\x10k 1 Fýæ\x01 E Dýæ\x01ýå\x01ý\v\x04\0 \b !j"\x0e = 3 6ý\fz7>z7>z7>z7>ýæ\x01 4ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"1 /ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01 0ý\fqxs?qxs?qxs?qxs?ýæ\x01ýå\x01"/ýå\x01"0ýæ\x01 > ?ý\f\x18y\x16?\x18y\x16?\x18y\x16?\x18y\x16?ýæ\x01 @ý\fqxs?qxs?qxs?qxs?ýæ\x01ýå\x01"3 7 :ý\fz7>z7>z7>z7>ýæ\x01 5ý\f½\x1bO?½\x1bO?½\x1bO?½\x1bO?ýæ\x01ýå\x01ýä\x01"4ýä\x01"6ýæ\x01ýä\x01ý\v\x04\0 \x0eA\x10k 0 >ýæ\x01 6 =ýæ\x01ýå\x01ý\v\x04\0 \b  j"\x0e ; / 1ýä\x01"/ýæ\x01 < 4 3ýå\x01"0ýæ\x01ýä\x01ý\v\x04\0 \x0eA\x10k / <ýæ\x01 0 ;ýæ\x01ýå\x01ý\v\x04\0 \b \x1cj"\b 8 2 Cýä\x01"/ýæ\x01 9 B Aýå\x01"0ýæ\x01ýä\x01ý\v\x04\0 \bA\x10k / 9ýæ\x01 0 8ýæ\x01ýå\x01ý\v\x04\0 \0A\x02j"\0 \x05L\r\0\v \x04 \x07F \x04A\x01j!\x04E\r\0\v\f\x04\v \x07A\0L\r\x03 \x1f \x19A\x02tj"\b \x05A\x02tj!\x11 \x07A\x01t!\x0e \0 \x05A\x04tjA\x10k!	A\0!\x04\x03@ \x02 \x04 \x05lA\x04tj \0 \x04A\x03l"\x06 \x05lA\x04tjý\0\x04\0"/ 	 \x06A\x01j \x05lA\x04tjý\0\x04\0"0 0ýä\x01"0ýä\x01ý\v\x04\0 \x02 \x04 \x07j \x05lA\x04tj / 0ý\f\0\0\0¿\0\0\0¿\0\0\0¿\0\0\0¿ýæ\x01ýä\x01"/ \0 \x06A\x02j \x05lA\x04tjý\0\x04\0ý\f×³Ý?×³Ý?×³Ý?×³Ý?ýæ\x01"0ýå\x01ý\v\x04\0 \x02 \x04 \x0ej \x05lA\x04tj / 0ýä\x01ý\v\x04\0 \x04A\x01j"\x04 \x07G\r\0\vA\0!\x06 \x05A\x03H\r\x03\x03@A\x02!\x04 \x06A\x03l"	A\x02j \x05lA\x04t!\x17 	A\x01j \x05lA\x04t!\x10 \x05 	lA\x04t!	 \x05 \x06lA\x04t!\x0f \x06 \x07j \x05lA\x04t!\f \x06 \x0ej \x05lA\x04t!\n\x03@ \x02 \x04A\x01k"\x18A\x04t"\vj"\r \x0fj \0 \vj"\v 	jý\0\x04\0"/ \v \x17jý\0\x04\0"0 \0 \x05 \x04kA\x04tj \x10j"\x1bA\x10ký\0\x04\0"2ýä\x01"1ýä\x01ý\v\x04\0 \x02 \x04A\x04t"\x1cj"\v \x0fj \0 \x1cj"\x1c 	jý\0\x04\0"3 \x17 \x1cjý\0\x04\0"4 \x1bý\0\x04\0"6ýå\x01"5ýä\x01ý\v\x04\0 \f \rj / 1ý\f\0\0\0?\0\0\0?\0\0\0?\0\0\0?ýæ\x01ýå\x01"/ 4 6ýä\x01ý\f×³]?×³]?×³]?×³]?ýæ\x01"1ýå\x01"4 \b \x04A\x02tA\bk"\x1bjý	\0\0"6ýæ\x01 0 2ýå\x01ý\f×³]?×³]?×³]?×³]?ýæ\x01"0 3 5ý\f\0\0\0?\0\0\0?\0\0\0?\0\0\0?ýæ\x01ýå\x01"2ýä\x01"3 \b \x18A\x02t"\x18jý	\0\0"5ýæ\x01ýå\x01ý\v\x04\0 \v \fj 4 5ýæ\x01 3 6ýæ\x01ýä\x01ý\v\x04\0 \n \rj / 1ýä\x01"/ \x11 \x1bjý	\0\0"1ýæ\x01 2 0ýå\x01"0 \x11 \x18jý	\0\0"2ýæ\x01ýå\x01ý\v\x04\0 \n \vj / 2ýæ\x01 0 1ýæ\x01ýä\x01ý\v\x04\0 \x04A\x02j"\x04 \x05H\r\0\v \x06A\x01j"\x06 \x07G\r\0\v\f\x03\v \0!\x04 \x05 \x07l"\x06A\0J\x04@A\0!\0\x03@ \x02 \0A\x04tj"\x07 \x04 \0A\x05tjý\0\x04\0"/ \x04 \0 \x05j"\0A\x05tjA\x10ký\0\x04\0"0ýä\x01ý\v\x04\0 \x07 \x06A\x04tj / 0ýå\x01ý\v\x04\0 \0 \x06H\r\0\v\v \x1f \x19A\x02tj!\b\x02@ \x05A\x02H\r\0 \x05A\x02G\x04@ \x06A\0J\x04@A\0!\0\x03@ \0 \x05j"\x07A\x01t!	 \x04 \0A\x05tj!\x11 \x02 \0A\x04tj!\x0eA\x02!\0\x03@ \x11 \0A\x04t"\x17jý\0\x04\0!/ \x04 	 \0kA\x04tj"\x0fý\0\x04\0!0 \x0e \0A\x01k"\fA\x04t"\nj"\r \n \x11jý\0\x04\0"2 \x0fA\x10ký\0\x04\0"1ýä\x01ý\v\x04\0 \x0e \x17j"\x17 / 0ýå\x01ý\v\x04\0 \r \x06A\x04t"\x0fj 2 1ýå\x01"2 \b \0A\x02tjA\bký	\0\0"1ýæ\x01 / 0ýä\x01"/ \b \fA\x02tjý	\0\0"0ýæ\x01ýå\x01ý\v\x04\0 \x0f \x17j 2 0ýæ\x01 / 1ýæ\x01ýä\x01ý\v\x04\0 \0A\x02j"\0 \x05H\r\0\v \x07"\0 \x06H\r\0\v\v \x05A\x01q\r\x01\v \x06A\0L\r\0 \x04 \x05A\x04tj!\x04A\0!\0\x03@ \x04 \0A\x05tj"\x07ý\0\x04\0!/ \x02 \0 \x05j"\0A\x04tjA\x10k"\b \x07A\x10ký\0\x04\0"0 0ýä\x01ý\v\x04\0 \b \x06A\x04tj /ý\f\0\0\0À\0\0\0À\0\0\0À\0\0\0Àýæ\x01ý\v\x04\0 \0 \x06H\r\0\v\v\f\x02\vAÝ\nAÄ	Aø\x06A	\x10\0\0\v \x1f \x19A\x02tj"\x04!\x0e \x04 \x05A\x02t"\bj"\x11!	 \x05 \x07l"\x06A\0J\x04@ \x02 \x06A\x04t"\x17j!\x0f \x06A0l!\f \x06A\x05t!\n \x05A\x05t!\r \x05A\x06t!\v \0!\x04 \x02!\x07\x03@ \x04 \rj"\x10ý\0\x04\0!/ \x07 \x04ý\0\x04\0"0 \x04 \vj"\x04A\x10ký\0\x04\0"2ýä\x01"1 \x10A\x10ký\0\x04\0"3 3ýä\x01"3ýä\x01ý\v\x04\0 \x07 \nj 1 3ýå\x01ý\v\x04\0 \x07 \x17j 0 2ýå\x01"0 / /ýä\x01"/ýå\x01ý\v\x04\0 \x07 \fj 0 /ýä\x01ý\v\x04\0 \x07 \x05A\x04tj"\x07 \x0fI\r\0\v\v \b \x11j!\x17\x02@ \x05A\x02H\r\0\x02@ \x05A\x02G\x04@ \x06A\0L\r\x02 \x06APl!\v \x05A\x01t!\x0f \x05A\x02t!\x10 \0A\x10k!\x18A\0!\b\x03@ \x18 \bA\x06tj"\x11 \x0fA\x04tj!\x1b \x02 \bA\x04tjA\x10j!\x04A\x02!\x07\x03@ \x04 \x11 \x07A\x04t"\fj"\ný\0\x04\0"/ \x11 \x10 \x07kA\x04tj"\rý\0\x04\0"0ýä\x01"2 \f \x1bj"\fý\0\x04\0"1 \x11 \x0f \x07kA\x04tj"\x1cý\0\x04\0"3ýä\x01"4ýä\x01ý\v\x04\0 \x04 \fý\0\x04\x10"6 \x1cý\0\x04\x10"5ýå\x01": \ný\0\x04\x10"7 \rý\0\x04\x10"8ýå\x01"9ýä\x01ý\v\x04\x10 \x04 \x06A\x04t"\fj"\x04 / 0ýå\x01"/ 6 5ýä\x01"0ýå\x01"6 \x0e \x07A\x02t"\rA\x04k"\njý	\0\0"5ýæ\x01 1 3ýå\x01"1 7 8ýä\x01"3ýä\x01"7 \x0e \rA\bk"\rjý	\0\0"8ýæ\x01ýä\x01ý\v\x04\x10 \x04 6 8ýæ\x01 7 5ýæ\x01ýå\x01ý\v\x04\0 \x04 \fj"\x04 2 4ýå\x01"2 	 \njý	\0\0"4ýæ\x01 9 :ýå\x01"6 	 \rjý	\0\0"5ýæ\x01ýä\x01ý\v\x04\x10 \x04 2 5ýæ\x01 6 4ýæ\x01ýå\x01ý\v\x04\0 \x04 \fj"\x04 / 0ýä\x01"/ \n \x17jý	\0\0"0ýæ\x01 3 1ýå\x01"2 \r \x17jý	\0\0"1ýæ\x01ýä\x01ý\v\x04\x10 \x04 / 1ýæ\x01 2 0ýæ\x01ýå\x01ý\v\x04\0 \x04 \vjA j!\x04 \x07A\x02j"\x07 \x05H\r\0\v \x05 \bj"\b \x06H\r\0\v \x05A\x01qE\r\x01\f\x02\v \x06A\0L\r\x01\v \x06A0l!\b \x06A\x05t!\x11 \0 \x05A\x05tj!\x0e \x02 \x05A\x04tjA\x10k!	A\0!\x07\x03@ \x0e \x07A\x02t \x05jA\x04t"\x04j"\x17ý\0\x04\0!/ \0 \x04j"\x0fý\0\x04\0!0 	 \x07A\x04tj"\x04 \x0fA\x10ký\0\x04\0"2 \x17A\x10ký\0\x04\0"1ýä\x01"3 3ýä\x01ý\v\x04\0 \x04 \x06A\x04tj 0 /ýä\x01"3 2 1ýå\x01"2ýå\x01ý\fó\x04µ¿ó\x04µ¿ó\x04µ¿ó\x04µ¿ýæ\x01ý\v\x04\0 \x04 \x11j / 0ýå\x01"/ /ýä\x01ý\v\x04\0 \x04 \bj 2 3ýä\x01ý\fó\x04µ¿ó\x04µ¿ó\x04µ¿ó\x04µ¿ýæ\x01ý\v\x04\0 \x05 \x07j"\x07 \x06H\r\0\v\v\v \x16 \x14 \x02 \x16F"\x02\x1b!\0 \x14 \x16 \x02\x1b!\x02 \x12A\x01k \x05l \x19j!\x19 \x1a \x1dG\r\0\v\v \0\f\x01\vA¤\bAÄ	Aß\x06A	\x10\0\0\v \x14G!\x02\f\x01\v \0 \x02F\r\x03 \x15A\x03J\x04@ \x15A\x04m!\x05A\0!\x03 \0!\x01\x03@ \x01 \x02 \x03A\x07tj"\x07ý\0\x04\x10"/ \x07ý\0\x04P"0ýä\x01"2 \x07ý\0\x040"1 \x07ý\0\x04p"3ýä\x01"4ýä\x01"6 2 4ýå\x01"2 \x04 \x03Aà\0lj"\x13ý\0\x04 "4ýæ\x01 \x07ý\0\x04\0"5 \x07ý\0\x04@":ýä\x01"7 \x07ý\0\x04 "8 \x07ý\0\x04`"9ýä\x01";ýå\x01"< \x13ý\0\x040"=ýæ\x01ýå\x01">ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"? / 0ýå\x01"/ 8 9ýå\x01"0ýä\x01"8 \x13ý\0\x04\0"9ýæ\x01 \x13ý\0\x04\x10"@ 5 :ýå\x01"5 1 3ýå\x01"1ýå\x01"3ýæ\x01ýå\x01": / 0ýå\x01"/ \x13ý\0\x04@"0ýæ\x01 5 1ýä\x01"1 \x13ý\0\x04P"5ýæ\x01ýå\x01"Aý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"Bý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04p \x01 7 ;ýä\x01"7 2 =ýæ\x01 < 4ýæ\x01ýä\x01"2ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"4 8 @ýæ\x01 3 9ýæ\x01ýä\x01"3 / 5ýæ\x01 1 0ýæ\x01ýä\x01"/ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1f"0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04` \x01 ? Bý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04P \x01 4 0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04@ \x01 6 >ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"0 : Aý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"1ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x040 \x01 7 2ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"2 3 /ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17"/ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04  \x01 0 1ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\x10 \x01 2 /ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\0 \x01A\x01j!\x01 \x03A\x01j"\x03 \x05G\r\0\v\v \x15 \0 \x14 \x16 \x1a(\x02x %A\x01\x10\f"\0 \x14G!\x02 \x15A\0L\r\0 \x1eA\fj \x1eA\bj \0 \x14G\x1b(\x02\0!\x03A\0!\x01 \x15A\x01G\x04@ \x15A\x01q \x15Aþÿÿÿ\x07q!\x16A\0!\x07\x03@ \x03 \x01A\x05tj"\0 \0ý\0\x04\0"/ \0ý\0\x04\x10"0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04\x10 \0 / 0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\0 \0 \0ý\0\x04 "/ \0ý\0\x040"0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04  \0 / 0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x040 \x01A\x02j!\x01 \x07A\x02j"\x07 \x16G\r\0\vE\r\x01\v \x03 \x01A\x05tj"\0 \0ý\0\x04\0"/ \0ý\0\x04\x10"0ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x04\x10 \0 / 0ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x04\0\v \x14 \x1eA\bj \x02A\x02tj(\x02\0"\0G\x04@ \x14 "G\r\x04A\0!\x01 \x15A\0J\x04@\x03@ \0 \x01A\x05t"\x03A\x10r"\x04jý\0\x04\0!/ \x03 \x14j \0 \x03jý\0\x04\0ý\v\x04\0 \x04 \x14j /ý\v\x04\0 \x01A\x01j"\x01 \x15G\r\0\v\v \x1eA\bjA\0A\x04 \x02\x1bj(\x02\0 \x14G\r\x05\v \x1eA\x10j$\0\f\x05\vAß\nAÄ	AÇ\vA«	\x10\0\0\vA¤\bAÄ	A¯	Aë	\x10\0\0\vA¤\bAÄ	AÛ	A®\b\x10\0\0\vA\bAÄ	Aô\vA«	\x10\0\0\vA\bAÄ	Aû\vA«	\x10\0\0\v\v\x12\0 \0\x04@ \0(\x02p\x10	 \0\x10\x07\v\vÆ"\x03\x1e\x04{\n}\x02@\x02@ \0A\0H\r\0\x02@\x02@\x02@\x02@\x02@\x02@\x02@\x02@\x02@\x02@ \0A I\x04@\x02@ \x01E\x04@ \0E\r\r \0A\x1fqE\r\x01\f\r\v \x01A\x01G\r\0 \0E\r\f \0A\x0fq\r\f\vAü\0\x10\n"\x05 \x016\x02l \x05 \x006\x02\0 \x05 \0 \x01EvA\x02v"\x026\x02\x04 \x05 \x02A\x05t\x10\v"\x176\x02t \x05 \x176\x02p \x05 \x17 \x05(\x02\x04"\x03A\x06lA\x04m"\x13A\x04tj"\v6\x02x \x03A\0J\x04@ \0³!&\x03@ \x17 \x06A\x03qA\x02tj \x06A\x02vAà\0lj"\x02 \x06³"%CÛ\x0fÉÀ &"$\x10\x038\x02\0 \x02 %CäËÁ &"\'\x10\x028\x02P \x02A@k \'\x10\x038\x02\0 \x02 %CÛ\x0fIÁ &"%\x10\x028\x020 \x02 %\x10\x038\x02  \x02 $\x10\x028\x02\x10 \x06A\x01j"\x06 \x03G\r\0\v\v \x05A\x14j!\f \x05A\x10j!\b \x05A\bj!\x0f \0A\x02v!\x07\x02@ \x01E\x04@ \x07A\x01F\r\x01A\0!\x06A\0!\x01 \x07!\x02 \0A\fq\r	 \bA\x046\x02\0A\x01!\x04 \0A\x04v"\x03A\x01F\r\x01A\x02!\x04 \0A\x06v"\x02A\x02t \x03G\x04@A\x01!\x01 \x03!\x02\f\n\v \fA\x046\x02\0 \x02A\x01F\r\bA\x02!\x01 \x02 \0A\bv"\x03A\x02tG\r	 \x05A\x046\x02\x18 \x03A\x01F\x04@A\x03!\x04\f	\v \0A\nv"\x02A\x02t \x03G\x04@A\x03!\x01 \x03!\x02\f\n\vA\x04!\x04 \x05A\x046\x02\x1c \x02A\x01F\r\b \0A\fv"\x03A\x02t \x02G\x04@A\x04!\x01\f\n\v \x05A\x046\x02  \x03A\x01F\x04@A\x05!\x04\f	\v \0A\x0ev"\x02A\x02t \x03G\x04@A\x05!\x01 \x03!\x02\f\n\v \x05A\x046\x02$ \x02A\x01F\x04@A\x06!\x04\f	\v \0A\x10v"\x03A\x02t \x02G\x04@A\x06!\x01\f\n\v \x05A\x046\x02( \x03A\x01F\x04@A\x07!\x04\f	\v \0A\x12v"\x02A\x02t \x03G\x04@A\x07!\x01 \x03!\x02\f\n\v \x05A\x046\x02, \x02A\x01F\x04@A\b!\x04\f	\v \0A\x14v"\x03A\x02t \x02G\x04@A\b!\x01\f\n\v \x05A\x046\x020 \x03A\x01F\x04@A	!\x04\f	\v \0A\x16v"\x02A\x02t \x03G\x04@A	!\x01 \x03!\x02\f\n\v \x05A\x046\x024 \x02A\x01F\x04@A\n!\x04\f	\v \0A\x18v"\x03A\x02t \x02G\x04@A\n!\x01\f\n\v \x05A\x046\x028 \x03A\x01F\x04@A\v!\x04\f	\v \0A\x1av"\x01A\x02t \x03G\x04@A\v!\x01 \x03!\x02\f\n\v \x05A\x046\x02< \x01\x04@A\f!\x04\f	\v \x05A\x046\x02h \x05BÀ\x007\x02` \x05ý\f\x04\0\0\0\x04\0\0\0\x04\0\0\0\x04\0\0\0ý\v\x02P \x05A@ký\f\x04\0\0\0\x04\0\0\0\x04\0\0\0\x04\0\0\0ý\v\x02\0\f\x0e\vA\x01!\x06 \x07A\x01F\x04@ \x05B\x017\x02\b\f\f\v \0A\x14n"\x02A\x05l \x07G\x04@ \x07!\x02\f\x03\v \bA\x056\x02\0 \x07A\x05kA\x05I\x04@A\x01!\x04\f\x04\v \0Aä\0n"\x01A\x05l \x02G\x04@A\x01!\x04\f\x03\v \fA\x056\x02\0 \x07A\x19kA\x19I\x04@A\x02!\x04\f\x04\v \0Aô\x03n"\x02A\x05l \x01G\x04@A\x02!\x04 \x01!\x02\f\x03\v \x05A\x056\x02\x18 \x07Aý\0kAý\0I\x04@A\x03!\x04\f\x04\v \0AÄ\x13n"\x01A\x05l \x02G\x04@A\x03!\x04\f\x03\v \x05A\x056\x02\x1c \x07Añ\x04kAñ\x04I\x04@A\x04!\x04\f\x04\vA\x05!\x04 \0AÔá\0n"\x02A\x05l \x01G\x04@A\x04!\x04 \x01!\x02\f\x03\v \x05A\x056\x02  \x07Aµ\x18kAµ\x18I\r\x03 \x02 \0A¤è\x03n"\x01A\x05lG\r\x02 \x05A\x056\x02$ \x07Aú\0kAú\0I\x04@A\x06!\x04\f\x04\v \0A´\x13n"\x02A\x05l \x01G\x04@A\x06!\x04 \x01!\x02\f\x03\v \x05A\x056\x02( \x07A­â\x04kA­â\x04I\x04@A\x07!\x04\f\x04\v \0A¯ß\0n"\x01A\x05l \x02G\x04@A\x07!\x04\f\x03\v \x05A\x056\x02, \x07Aáë\x17kAáë\x17I\x04@A\b!\x04\f\x04\v \0AëÜ\x03n"\x02A\x05l \x01G\x04@A\b!\x04 \x01!\x02\f\x03\v \x05A\x056\x020 \x07Aå÷\0kAå÷\0I\x04@A	!\x04\f\x04\vA\x05A\0 \0AãÐ\x12K"\x01\x1b \x02G\x04@A	!\x04\f\x03\v \x05A\x056\x024 \x01\x04@A\n!\x04\f\x04\v \x05A\x056\x02h \x05ý\f\x05\0\0\0\x05\0\0\0\x05\0\0\0\x05\0\0\0ý\v\x02X \x05ý\f\x05\0\0\0\x05\0\0\0\x05\0\0\0\x05\0\0\0ý\v\x02H \x05ý\f\x05\0\0\0\x05\0\0\0\x05\0\0\0\x05\0\0\0ý\v\x028\f\r\v \x05 \x046\x02\f \x05 \x076\x02\b\f	\vAÝ\nAÄ	A¯\bA	\x10\0\0\v \x02A\x01F\r\x02\x03@ \x02 \x02A\x03n"\x01A\x03lG\r\x02 \x04A\x17F\r\v \x0f \x04A\x02tjA\x036\x02\b \x04A\x01j!\x04 \x02A\x03k \x01!\x02A\x03O\r\0\v\v \x05 \x046\x02\f \x05 \x076\x02\b\f\x02\v \x02A\x01F\r\0A\x17 \x04 \x04A\x17L\x1b!\x01 \x04!\x03\x03@ \x02A\x03qE\x04@ \x01 \x03F\r\n \x0f \x03A\x02tjA\x046\x02\b \x03A\x01j"\x03!\x04 \x02A\x02v"\x02A\x01G\r\x01\f\x02\v\vA\x17 \x03 \x03A\x17L\x1b \x03k!	A\0!\x01 \x03!\x04\x03@ \x02A\x01q\r\x01 \x01 	F\r	 \x0f \x04A\x02tjA\x026\x02\b \x04\x04@\x02@ \x04A\0L\r\0 \x01 \x03jA\x02t"\x0eE\r\0 \f \b \x0eü\n\0\0\v \bA\x026\x02\0\v \x04A\x01j!\x04 \x01A\x01j!\x01 \x02A\x02G \x02A\x01v!\x02\r\0\v\v \x05 \x046\x02\f \x05 \x076\x02\b \x04A\0L\r\x05\vCÛ\x0fÉ@ \x07³!& \x17 \x13A\x04tj"\x01A\bj!\x1a \x01A\x04j!\x1bA\x01!\fA\x01!\x02A\x01!\x13\x03@ \x07 \x0f \f"\x0eA\x01j"\fA\x02tj(\x02\0"\x10 \x13"	l"\x13m!\x01\x02@ \x10A\x02H\r\0 \x01A\0L\x04@ \v \x02A\x02tjA\x04kBü\x037\x02\0\f\x01\vA\x04 \x01A\x01t"\x11A\x01r"\r \rA\x04L\x1bA\x03kA\x01v"\x01A\x01j!\n \x10A\x05M\x04@ \x01A\x03t!\x12A\x01!\x14 \nAüÿÿÿ\x07q"\bA\x01t"\x18A\x04r!\x15A\0!\x01\x03@ \v \x02A\x02t"\x03j"\x16A\x04kBü\x037\x02\0 & \x01 	j"\x01²!%A\x04!\x06\x02@\x02@ \rA\x11H\x04@A\0!\x03\f\x01\v \x03 \x1bj"\x19 \x12j \x19I\x04@A\0!\x03\f\x01\v \x03 \x1aj"\x03 \x12j \x03I\x04@A\0!\x03\f\x01\v \x11A\x04J\x04@A\0!\x03\f\x01\v \x02 \x18j!\x02 %ý\x13!"ý\f\0\0\0\0\x01\0\0\0\x02\0\0\0\x03\0\0\0! A\0!\x06\x03@ "  ý\f\x01\0\0\0\x01\0\0\0\x01\0\0\0\x01\0\0\0ý®\x01ýú\x01ýæ\x01"!ý\x1f\0"$\x10\x02!\' !ý\x1f\x01"(\x10\x02!) !ý\x1f\x02"*\x10\x02!+ !ý\x1f\x03",\x10\x02!- \x16 \x06A\x03tj"\x03 $\x10\x03ý\x13 (\x10\x03ý \x01 *\x10\x03ý \x02 ,\x10\x03ý \x03"! \'ý\x13 )ý \x01 +ý \x02 -ý \x03"#ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x02\x14 \x03 ! #ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x02\x04  ý\f\x04\0\0\0\x04\0\0\0\x04\0\0\0\x04\0\0\0ý®\x01!  \x06A\x04j"\x06 \bG\r\0\v \x15!\x06 \b"\x03 \nF\r\x01\v\x03@ \v \x02A\x02tj % \x03A\x01j"\x03³"$\x10\x038\x02\x04 \v \x02A\x02j"\x02A\x02tj $\x10\x028\x02\0 \x06 \x11L \x06A\x02j!\x06\r\0\v\v \x10 \x14A\x01j"\x14G\r\0\v\f\x01\v \x01A\x03t!\x14A\x01!\x12 \nAüÿÿÿ\x07q"\bA\x01t"\x16A\x04r!\x15 \rA\x11H!\x19 \x11A\x04J!\x1cA\0!\x18\x03@ \v \x02A\x02t"\x01j"\rA\x006\x02\0 & 	 \x18j"\x18²!% \rA\x04kA\x04!\x06\x02@\x02@\x02A\0 \x19\r\0\x1aA\0 \x01 \x1bj"\x03 \x14j \x03I\r\0\x1aA\0 \x01 \x1aj"\x01 \x14j \x01I\r\0\x1aA\0 \x1c\r\0\x1a \x02A\x06j!\x03 \x02 \x16j!\x02 %ý\x13!"ý\f\0\0\0\0\x01\0\0\0\x02\0\0\0\x03\0\0\0! A\0!\x06\x03@ "  ý\f\x01\0\0\0\x01\0\0\0\x01\0\0\0\x01\0\0\0ý®\x01ýú\x01ýæ\x01"!ý\x1f\0"$\x10\x02!\' !ý\x1f\x01"(\x10\x02!) !ý\x1f\x02"*\x10\x02!+ !ý\x1f\x03",\x10\x02!- \r \x06A\x03tj"\x01 $\x10\x03ý\x13 (\x10\x03ý \x01 *\x10\x03ý \x02 ,\x10\x03ý \x03"! \'ý\x13 )ý \x01 +ý \x02 -ý \x03"#ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x02\x14 \x01 ! #ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x02\x04 \x03"\x01A\bj!\x03  ý\f\x04\0\0\0\x04\0\0\0\x04\0\0\0\x04\0\0\0ý®\x01!  \x06A\x04j"\x06 \bG\r\0\v \b \nF\r\x01 \x15!\x06 \b\v!\x03\x03@ \v \x02A\x02tj % \x03A\x01j"\x03³"\'\x10\x03"$8\x02\x04 \v \x02A\x02j"\x02A\x02tj"\x01 \'\x10\x028\x02\0 \x06 \x11L \x06A\x02j!\x06\r\0\v\f\x01\v \v \x01A\x02tjA\bj!\x01 !ý\x1f\x03!$\v $8\x02\0 \r \x01*\x02\x008\x02\0 \x12A\x01j"\x12 \x10G\r\0\v\v \x04 \x0eG\r\0\v\f\x03\v \x05 \x046\x02\f \x05 \x076\x02\b\f\x01\vA\x17 \x01k!\x03 \x01!\x04\x02@\x03@ \x02A\x01qE\x04@ \x03 \x06F\r\x07 \x0f \x04A\x02tjA\x026\x02\b \x04\x04@ \x01 \x06jA\x02t"	\x04@ \f \b 	ü\n\0\0\v \bA\x026\x02\0\v \x04A\x01j!\x04 \x06A\x01j!\x06 \x02A\x02F \x02A\x01v!\x02E\r\x01\f\x02\v\v \x02A\x01F\r\0A\x17 \x04 \x04A\x17L\x1b!\x03\x03@ \x02A\x03n"\x01A\x03l \x02F\x04@ \x03 \x04F\r\x07 \x0f \x04A\x02tjA\x036\x02\b \x04A\x01j!\x04 \x02A\x03k \x01!\x02A\x03O\r\x01\f\x02\v\v \x02A\x01F\r\0A\x17 \x04 \x04A\x17L\x1b!\x03\x03@ \x02 \x02A\x05n"\x01A\x05lG\r\x01 \x03 \x04F\r\x06 \x0f \x04A\x02tjA\x056\x02\b \x04A\x01j!\x04 \x02A\x05k \x01!\x02A\x05O\r\0\v\v \x05 \x046\x02\f \x05 \x076\x02\b \x04A\x02H\r\x01\vCÛ\x0fÉ@ \x07³!% \x17 \x13A\x04tjA\x04j!\x1aA\0!\x01A\x01!\x0eA\x01!\b\x03@ \x07 \x0f \x0eA\x01j"\x0eA\x02tj(\x02\0"\x15 \b"\x13l"\bm!	\x02@ \x15A\x02H\r\0 	A\x03H\x04@ 	 \x15A\x01kl \x01j!\x01\f\x01\v 	A\x02t!\x1b 	A\x03k"\x02A\x02q!\x14 \x1a \x01A\x02tj!\x18A\x01!\r \x02A\x01v"\x10A\x03t!\x16 \x10A\x01j"\x19Aüÿÿÿ\x03q"\fA\x01t!\x1cA\0!\x11 \x02A\x06I!\x1d \x02Aÿÿÿÿ\x03K!\x1eA\0!\x12\x03@ % \x12 \x13j"\x12²!&A\0!\x02 \x01!\x06\x02@\x02@ \x1d\r\0 \x18 \x11 \x1blj"\x03 \x16j \x03I\r\0 \x1e\r\0 \x01 \x1cj!\x06 \v \x01A\x02tj!\x03 &ý\x13!"ý\f\0\0\0\0\x01\0\0\0\x02\0\0\0\x03\0\0\0! \x03@ "  ý\f\x01\0\0\0\x01\0\0\0\x01\0\0\0\x01\0\0\0ý®\x01ýú\x01ýæ\x01"!ý\x1f\0"$\x10\x02!\' !ý\x1f\x01"(\x10\x02!) !ý\x1f\x02"*\x10\x02!+ !ý\x1f\x03",\x10\x02!- \x03 \x02A\x03tj"\n $\x10\x03ý\x13 (\x10\x03ý \x01 *\x10\x03ý \x02 ,\x10\x03ý \x03"! \'ý\x13 )ý \x01 +ý \x02 -ý \x03"#ý\r\b	\n\v\x18\x19\x1a\x1b\f\r\x0e\x0f\x1c\x1d\x1e\x1fý\v\x02\x10 \n ! #ý\r\0\x01\x02\x03\x10\x11\x12\x13\x04\x05\x06\x07\x14\x15\x16\x17ý\v\x02\0  ý\f\x04\0\0\0\x04\0\0\0\x04\0\0\0\x04\0\0\0ý®\x01!  \x02A\x04j"\x02 \fG\r\0\v \f"\x02 \x19F\r\x01\v\x02@ \x14\x04@ \x02!\x03\f\x01\v \v \x06A\x02tj"\n & \x02A\x01r"\x03³"$\x10\x028\x02\x04 \n $\x10\x038\x02\0 \x06A\x02j!\x06\v \x02 \x10F\r\0\x03@ \v \x06A\x02tj"\n & \x03A\x02j"\x02³"$\x10\x028\x02\f \n $\x10\x038\x02\b \n & \x03A\x01j"\x1f³"$\x10\x028\x02\x04 \n $\x10\x038\x02\0 \x06A\x04j!\x06 \x02!\x03 \x10 \x1fG\r\0\v\v \x11A\x01j!\x11 \x01 	j!\x01 \rA\x01j"\r \x15G\r\0\v\v \x04 \x0eG\r\0\v\vA\x01!\x06 \x04A\0L\r\0 \x05A\x10j!\x03A\0!\x02 \x04A\x04O\x04@ \x04Aüÿÿÿ\x07q!\x02ý\f\x01\0\0\0\x01\0\0\0\x01\0\0\0\x01\0\0\0! A\0!\x01\x03@ \x03 \x01A\x02tjý\0\x02\0  ýµ\x01!  \x01A\x04j"\x01 \x02G\r\0\v      ý\r\b	\n\v\f\r\x0e\x0f\0\x01\x02\x03\0\x01\x02\x03ýµ\x01"     ý\r\x04\x05\x06\x07\0\x01\x02\x03\0\x01\x02\x03\0\x01\x02\x03ýµ\x01ý\x1b\0!\x06 \x02 \x04F\r\x01\v\x03@ \x03 \x02A\x02tj(\x02\0 \x06l!\x06 \x02A\x01j"\x02 \x04G\r\0\v\v \0A\x02v \x06F\x04@ \x05\x0f\v \x17\x10	 \x05\x10\x07\vA\0\x0f\vA¢\nAÄ	A\x07A\n\x10\0\0\v\x05\0A\n\v\x04\0A\x04\v\x02\0\v\v¶\x19\x04\0A\b\v\x03buff[ib] == voutput\0finput==foutput\0in != out\0pffft_cplx_preprocess\0pffft_real_preprocess\0passf5_ps\0passf3_ps\0rfftf1_ps\0cfftf1_ps\0rfftb1_ps\0pffft_zreorder\0pffft_new_setup\0pffft_transform_internal\0.build/pffft-src/src/pffft_priv_impl.h\0pffft_cplx_finalize\0pffft_real_finalize\0decompose\0NEON\x002 + nf < IFAC_MAX_SIZE\0in != out && work1 != work2\0ido > 2\x000\0VALIGNED(finput) && VALIGNED(foutput)\0A\v\v×\x15\x03\0\0\0\x04\0\0\0\x04\0\0\0\x06\0\0\0ù¢\0DNn\0ü)\x15\0ÑW\'\0Ý4õ\0bÛÀ\0<\0AC\0cQþ\0»Þ«\0·aÅ\0:n$\0ÒMB\0I\x06à\0	ê.\0\x1cÑ\0ë\x1dþ\0)±\x1c\0è>§\0õ5\0D».\0é\0´&p\0A~_\0Ö9\0S9\0ô9\0_\0(ù½\0ø\x1f;\0Þÿ\0\x0f\x05\0\x11/ï\0\nZ\0m\x1fm\0Ï~6\0	Ë\'\0FO·\0f?\0-ê_\0º\'u\0åëÇ\0={ñ\0÷9\x07\0R\0ûkê\0\x1f±_\0\b]\x000\x03V\0{üF\0ð«k\0 ¼Ï\x006ô\0ã©\x1d\0^a\0\b\x1bæ\0e\0 \x14_\0@h\0Øÿ\0\'sM\0\x06\x061\0ÊV\x15\0É¨s\0{â`\0kÀ\0\x19ÄG\0ÍgÃ\0	èÜ\0Y*\0vÄ\0¦\x1c\0D¯Ý\0\x19WÑ\0¥>\x05\0\x05\x07ÿ\x003~?\0Â2è\0OÞ\0»}2\0&=Ã\0\x1ekï\0ø^\x005\x1f:\0òÊ\0ñ\x1d\0|!\0j$|\0Õnú\x000-w\0\x15;C\0µ\x14Æ\0Ã\x19\0­ÄÂ\0,MA\0\f\0]\0}F\0ãq-\0Æ\x003b\0\0´Ò|\0´§\x007UÕ\0×>ö\0£\x10\x18\0Mvü\0d*\0p×«\0c|ø\0z°W\0\x17\x15ç\0ÀIV\0;ÖÙ\0§8\0$#Ë\0Öw\0ZT#\0\0\x1f¹\0ñ\n\x1b\0\x19Îß\01ÿ\0f\x1ej\0Wa\0¬ûG\0~Ø\0"e·\x002è\0æ¿`\0ïÄÍ\0l6	\0]?Ô\0\x16Þ×\0X;Þ\0Þ\0Ò"(\0(è\0âXM\0ÆÊ2\0\bã\x16\0à}Ë\0\x17ÀP\0ó\x1d§\0\x18à[\0.\x134\0\x12b\0H\x01\0õ[\0­°\0\x1eéò\0HJC\0\x10gÓ\0ªÝØ\0®_B\0jaÎ\0\n(¤\0Ó´\0\x06¦ò\0\\w\0£Â\0a<\0sx\0¯Z\0o×½\0-¦c\0ô¿Ë\0ï\0&Ág\0UÊE\0ÊÙ6\0(¨Ò\0Âa\0\x12Éw\0\x04&\x14\0\x12F\0ÄYÄ\0ÈÅD\0M²\0\0\x17ó\0ÔC­\0)Iå\0ýÕ\x10\0\0¾ü\0\x1eÌ\0pÎî\0\x13>õ\0ìñ\0³çÃ\0Çø(\0\x05\0Áq>\0.	³\0\vEó\0\x12\0« {\0.µ\0GÂ\0{2/\0\fUm\0r§\0kç\x1f\x001Ë\0y\x16J\0Ayâ\0ôß\0è\0âæ\01\0ík\0__6\0»ý\x0e\0H´\0g¤l\0qrB\0]2\0\x15¸\0¼å	\01%\0÷t9\x000\x05\x1c\0\r\f\x01\0K\bh\0,îX\0Gª\0tç\x02\0½Ö$\0÷}¦\0nHr\0\x16ï\0¦\0´ö\0ÑSQ\0Ï\nò\0 3\0õK~\0²ch\0Ý>_\0@]\x03\0\0UR)\x007dÀ\0mØ\x10\x002H2\0[Lu\0NqÔ\0ETn\0\v	Á\0*õi\0\x14fÕ\0\'\x07\0]\x04P\0´;Û\0êvÅ\0ù\x17\0Ik}\0\x1d\'º\0i)\0ÆÌ¬\0­\x14T\0âj\0Ù\0,rP\0\x04¤¾\0w\x07\0ó0p\0\0ü\'\0êq¨\0fÂI\0dà=\0Ý\0£?\0Cý\0\r\x001AÞ\09\0Ýp\0\x17·ç\0\bß;\0\x157+\0\\ \0Z\0\x10\x11\0\x0fèØ\0l¯\0ÛÿK\x008\x0f\0Y\x18v\0b¥\x15\0aË»\0Ç¹\0\x10@½\0Òò\x04\0Iu\'\0ë¶ö\0Û"»\0\n\x14ª\0&/\0dv\0	;3\0\x0e\x1a\0Q:ª\0\x1d£Â\0¯í®\0\\&\x12\0mÂM\0-z\0ÀV\0\x03?\0	ðö\0+@\0m1\x009´\x07\0\f \x15\0ØÃ[\0õÄ\0Æ­K\0NÊ¥\0§7Í\0æ©6\0«\0ÝBh\0\x19cÞ\0vï\0hR\0üÛ7\0®¡«\0ß\x151\0\0®¡\0\fûÚ\0dMf\0í\x05·\0)e0\0WV¿\0Gÿ:\0jù¹\0u¾ó\0(ß\0«0\0fö\0\x04Ë\x15\0ú"\x06\0Ùä\x1d\0=³¤\0W\x1b\x006Í	\0NBé\0\x13¾¤\x003#µ\0ðª\x1a\0Oe¨\0ÒÁ¥\0\v?\x0f\0[xÍ\0#ùv\0{\x04\0\x17r\0Æ¦S\0onâ\0ïë\0\0JX\0ÄÚ·\0ªfº\0vÏÏ\0Ñ\x02\x1d\0±ñ-\0Á\0Ã­w\0HÚ\0÷] \0Æô\0¬ð/\0Ýì\0?\\¼\0ÐÞm\0Ç\x1f\0*Û¶\0£%:\0\0¯\0­S\0¶W\x04\0)-´\0K~\0Ú\x07§\0vª\x0e\0{Y¡\0\x16\x12*\0Ü·-\0úåý\0Ûþ\0¾ý\0ävl\0\x06©ü\0>p\0n\x15\0ýÿ\0(>\x07\0ag3\0*\x18\0M½ê\0³ç¯\0mn\0g9\x001¿[\0×H\x000ß\x16\0Ç-C\0%a5\0ÉpÎ\x000Ë¸\0¿lý\0¤\0¢\0\x05lä\0ZÝ \0!oG\0b\x12Ò\0¹\\\0paI\0kVà\0R\x01\0PU7\0\x1eÕ·\x003ñÄ\0\x13n_\0]0ä\0.©\0\x1d²Ã\0¡26\0\b·¤\0ê±Ô\0\x16÷!\0iä\0\'ÿw\0\f\x03\0@-\0OÍ \0 ¥\0³¢Ó\0/]\n\0´ùB\0\x11ÚË\0}¾Ð\0ÛÁ\0«\x17½\0Ê¢\0\bj\\\0.U\x17\0\'\0U\0\x14ð\0á\x07\0\x14\vd\0A\0¾Þ\0Úý*\0k%¶\0{4\0\x05óþ\0¹¿\0hjO\0J*¨\0OÄZ\0-ø¼\0×Z\0ôÇ\0\rM\0 :¦\0¤W_\0\x14?±\08\0Ì \x01\0qÝ\0ÉÞ¶\0¿`õ\0Me\x11\0\x01\x07k\0°¬\0²ÀÐ\0QUH\0\x1eû\x0e\0rÃ\0£\x06;\0À@5\0\x06Ü{\0àEÌ\0N)ú\0ÖÊÈ\0èóA\0|dÞ\0dØ\0Ù¾1\0¤Ã\0wXÔ\0iãÅ\0ðÚ\x13\0º:<\0F\x18F\0Uu_\0Ò½õ\0nÆ\0¬.]\0\x0eDí\0\x1c>B\0aÄ\0)ýé\0çÖó\0"|Ê\0o5\0\bàÅ\0ÿ×\0njâ\0°ýÆ\0\bÁ\0|]t\0k­²\0Ín\0>r{\0Æ\x11j\0÷Ï©\0)sß\0µÉº\0·\0Q\0â²\r\0tº$\0å}`\0tØ\0\r\x15,\0\x18\f\0~f\0\x01)\x16\0zv\0ýý¾\0VEï\0Ù~6\0ìÙ\x13\0º¹\0Äü\x001¨\'\0ñnÃ\0Å6\0Ø¨V\0´¨µ\0ÏÌ\x0e\0\x12-\0oW4\0,V\0Îã\0Ö ¹\0k^ª\0>*\0\x11_Ì\0ý\vJ\0áôû\0;m\0â,\0éÔ\0ü´©\0ïîÑ\0.5É\0/9a\x008!D\0\x1bÙÈ\0ü\n\0ûJj\0/\x1cØ\0S´\0N\0T"Ì\0*UÜ\0ÀÆÖ\0\v\x19\0\x1ap¸\0id\0&Z`\0?Rî\0\x11\x0f\0ôµ\x11\0üËõ\x004¼-\x004¼î\0è]Ì\0Ý^`\0g\03ï\0É\x17¸\0aX\0áW¼\0QÆ\0Ø>\x10\0ÝqH\0-\x1cÝ\0¯\x18¡\0!,F\0Yó×\0Ùz\0TÀ\0Oú\0V\x06ü\0åy®\0"6\x008­"\0gÜ\0Uèª\0&8\0Êç\0Q\r¤\03±\0©×\x0e\0i\x05H\0e²ð\0§\0L\0ùÑ6\0!³\0{J\0Ï!\0@Ü\0ÜGU\0át:\0gëB\0þß\0^Ô_\0{g¤\0º¬z\0Uö¢\0+#\0AºU\0Yn\b\0!*\x009G\0ãæ\0åÔ\0Iû@\0ÿVé\0\x1c\x0fÊ\0ÅY\0ú+\0ÓÁÅ\0\x0fÅÏ\0ÛZ®\0GÅ\0Cb\0!;\0,y\0\x10a\0*L{\0,\x1a\0C¿\x12\0&\0x<\0¨Ää\0åÛ{\0Ä:Â\0&ôê\0÷g\0\r¿\0e£+\0=±\0½|\v\0¤QÜ\0\'Ýc\0iáÝ\0\x19\0¨)\0hÎ(\0	í´\0D \0NÊ\0pc\0~|#\0\x0f¹2\0§õ\0\x14Vç\0!ñ\b\0µ*\0o~M\0¥\x19Q\0µù«\0ßÖ\0Ýa\0\x166\x02\0Ä:\0¢¡\0rím\x009z\0¸©\0k2\\\0F\'[\0\x004í\0Ò\0w\0üôU\0\x01YM\0àq\0Aó \v=@û!ù?\0\0\0\0-Dt>\0\0\0Fø<\0\0\0`QÌx;\0\0\0\x1bð9\0\0\0@ %z8\0\0\0"ã6\0\0\0\0\x1dói5\0A°!\v\x03°\x12\x01',c=0,d=b.length,e=new Uint8Array(d);c<d;++c)a=b.charCodeAt(c),e[c]=~a>>8&a;return e}(),a((await async function(a,b){return async function(a,b){try{var c=await async function(a){return a}(a);return await WebAssembly.instantiate(c,b)}catch(a){f(`failed to asynchronously prepare wasm: ${a}`),i(a)}}(a,b)}(j,d)).instance))}();return await async function(){(a=b.preRun)&&("function"==typeof a&&(a=[a]),o.push(...a)),m(o);var a,c,d=b.setStatus;d&&(d("Running..."),await new Promise(a=>setTimeout(a,1)),setTimeout(d,1,"")),g||(v.d(),b.onRuntimeInitialized?.(),(c=b.postRun)&&("function"==typeof c&&(c=[c]),n.push(...c)),m(n))}(),b}(),this.mod=await b.modulePromise,this.setup=this.mod._pffft_new_setup(this.nFft,0),0===this.setup)throw Error(`PffftSTFT: pffft_new_setup(${this.nFft}, PFFFT_REAL) failed (returned NULL)`);let c=4*this.nFft;if(this.inPtr=this.mod._pffft_aligned_malloc(c),this.outPtr=this.mod._pffft_aligned_malloc(c),this.workPtr=this.mod._pffft_aligned_malloc(c),!this.inPtr||!this.outPtr||!this.workPtr)throw Error("PffftSTFT: pffft_aligned_malloc failed");let d=this.simdArchString();console.info(`pffft wasm FFT ready (simd_arch=${d})`)}simdArchString(){let a=this.mod._pffft_simd_arch(),b=this.mod.HEAPU8,c="";for(let d=a;0!==b[d];d++)c+=String.fromCharCode(b[d]);return c}dimTFor(a){return Math.floor((a+2*(this.nFft/2)-this.nFft)/this.hopLength)+1}reflectPadInto(a,b,c,d,e,f){for(let c=0;c<d;c++)e[f+c]=a[b+d-c];for(let g=0;g<c;g++)e[f+d+g]=a[b+g];for(let g=0;g<d;g++)e[f+d+c+g]=a[b+c-2-g]}forward(a,b,c){let{nFft:d,hopLength:e,dimF:f}=this;if(c%e!=0)throw Error(`PffftSTFT.forward: chunkSize (${c}) must be an exact multiple of hopLength (${e})`);let g=d/2,h=this.dimTFor(c),i=new Float32Array(4*b*f*h),j=new Float32Array(c+2*g),k=this.mod.HEAPF32,l=this.inPtr>>2,m=this.outPtr>>2;for(let n=0;n<b;n++)for(let b=0;b<2;b++){let o=(2*n+b)*c;this.reflectPadInto(a,o,c,g,j,0);let p=(4*n+(2*b+0))*f*h,q=(4*n+(2*b+1))*f*h;for(let a=0;a<h;a++){let b=a*e;for(let a=0;a<d;a++)this.frameScratch[a]=j[b+a]*this.hannWindow[a];k.set(this.frameScratch,l),this.mod._pffft_transform_ordered(this.setup,this.inPtr,this.outPtr,this.workPtr,0);let c=this.mod.HEAPF32;for(let b=3;b<f;b++){let d,e;0===b?(d=c[m+0],e=0):(d=c[m+2*b],e=c[m+2*b+1]),i[p+b*h+a]=d,i[q+b*h+a]=e}}}return i}getNormEnvelope(a){let b=this.normEnvelopeCache.get(a);if(b)return b;let{nFft:c,hopLength:d}=this,e=(a-1)*d+c;b=new Float32Array(e);for(let e=0;e<a;e++){let a=e*d;for(let d=0;d<c;d++){let c=this.hannWindow[d];b[a+d]+=c*c}}for(let a=0;a<e;a++)b[a]+=1e-8;return this.normEnvelopeCache.set(a,b),b}inverse(a,b){let{nFft:c,hopLength:d,dimF:e}=this,f=c/2,g=a.length,h=g/(4*b*e);if(!Number.isInteger(h))throw Error(`PffftSTFT.inverse: specData length (${g}) not consistent with batch=${b}, dimF=${e}`);let i=(h-1)*d+c,j=i-2*f,k=c/2,l=new Float32Array(2*b*j),m=new Float32Array(i),n=this.getNormEnvelope(h),o=this.mod.HEAPF32,p=this.inPtr>>2,q=this.outPtr>>2;for(let g=0;g<b;g++)for(let b=0;b<2;b++){m.fill(0);let i=(4*g+(2*b+0))*e*h,r=(4*g+(2*b+1))*e*h;for(let b=0;b<h;b++){this.frameScratch.fill(0),e>0&&(this.frameScratch[0]=a[i+0*h+b]),e>k&&(this.frameScratch[1]=a[i+k*h+b]);let f=Math.min(e,k);for(let c=1;c<f;c++)this.frameScratch[2*c]=a[i+c*h+b],this.frameScratch[2*c+1]=a[r+c*h+b];o.set(this.frameScratch,p),this.mod._pffft_transform_ordered(this.setup,this.inPtr,this.outPtr,this.workPtr,1);let g=this.mod.HEAPF32,j=b*d;for(let a=0;a<c;a++){let b=g[q+a]/c*this.hannWindow[a];m[j+a]+=b}}let s=(2*g+b)*j;for(let a=0;a<j;a++)l[s+a]=m[f+a]/n[f+a]}return l}},hl=class extends hi{constructor(a,b){if(super(a),this.nBins=0,this.trim=0,this.chunkSize=0,this.genSize=0,this.timings=new Map,this.segmentSize=b.segmentSize||256,this.overlap=b.overlap||.25,this.batchSize=Math.max(1,b.batchSize??1),this.hopLength=b.hopLength||1024,this.enableDenoise=b.enableDenoise||!1,void 0!==b.stftBackend&&this.warning(`stftBackend (${b.stftBackend}) is deprecated and ignored; STFT/ISTFT always run through PffftSTFT now.`),this.executionProviders=b.executionProviders??["webgpu","wasm"],this.debug(`MDX arch params: batchSize=${this.batchSize}, segmentSize=${this.segmentSize}`),this.debug(`MDX arch params: overlap=${this.overlap}, hopLength=${this.hopLength}, enableDenoise=${this.enableDenoise}`),this.debug(`MDX arch params: executionProviders=${this.executionProviders}`),this.compensate=this.modelData.compensate||1,this.dimF=this.modelData.mdx_dim_f_set||3072,this.dimT=2**(this.modelData.mdx_dim_t_set||8),this.nFft=this.modelData.mdx_n_fft_scale_set||7680,this.configYaml=this.modelData.config_yaml,this.nFft%32!=0)throw Error(`MDXSeparator: nFft (${this.nFft}) must be a multiple of 32 (pffft real-transform requirement)`);this.debug(`MDX arch params: compensate=${this.compensate}, dimF=${this.dimF}, dimT=${this.dimT}, nFft=${this.nFft}`),this.debug(`MDX arch params: configYaml=${this.configYaml}`)}async loadModel(){this.debug("Loading ONNX model for inference..."),this.reportProgress({stage:hh.LoadingModel,fraction:0}),this.model||await this.downloadModel();let a={executionProviders:this.executionProviders,logSeverityLevel:3*("debug"!==this.logLevel)},b=k.versions.web;k.wasm.wasmPaths=`https://cdn.jsdelivr.net/npm/onnxruntime-web@${b}/dist/`;let c="u">typeof crossOriginIsolated&&crossOriginIsolated;c&&(k.wasm.numThreads=Math.min(navigator.hardwareConcurrency||1,4));let d="u">typeof navigator&&"gpu"in navigator;this.info(`Backend availability: webgpu=${d?"possible (navigator.gpu present)":"unavailable (no navigator.gpu)"}, crossOriginIsolated=${c}`),this.info(`WASM fallback threads: ${c?k.wasm.numThreads:"default (single-threaded; serve with COOP/COEP headers to enable multithreading)"}`),this.model=await I.create(this.modelPath,a),this.debug("Model loaded successfully using ONNXruntime inferencing session."),this.initializeModelSettings(),await this.stft.init(),this.reportProgress({stage:hh.LoadingModel,fraction:1})}async downloadModel(){let a=this.modelUrl??"https://huggingface.co/AI4future/RVC/resolve/main/UVR_MDXNET_KARA_2.onnx";this.info(`Downloading ${this.modelName} model from ${a}...`);try{let b=await this.fetchModelWithCache(a);this.modelPath=URL.createObjectURL(new Blob([b])),this.info("Model downloaded successfully")}catch(a){throw this.error(`Error downloading model: ${a}`),a}}async fetchModelWithCache(a){let b;if("u">typeof caches)try{b=await caches.open("web-demix2-models");let c=await b.match(a);if(c)return this.info("Model cache hit: using cached bytes, skipping network download"),await c.arrayBuffer();this.info("Model cache miss: downloading from network")}catch(a){this.debug(`Cache Storage unavailable, falling back to network: ${a}`),b=void 0}let c=await fetch(a);if(!c.ok)throw Error(`Failed to download model: ${c.statusText}`);if(b)try{await b.put(a,c.clone()),this.info("Model stored in Cache Storage for future runs")}catch(a){this.debug(`Failed to store model in Cache Storage: ${a}`)}return await c.arrayBuffer()}initializeModelSettings(){this.debug("Initializing model settings..."),this.nBins=Math.floor(this.nFft/2)+1,this.trim=Math.floor(this.nFft/2),this.chunkSize=this.hopLength*(this.segmentSize-1),this.genSize=this.chunkSize-2*this.trim,this.stft||=new hk(this.nFft,this.hopLength,this.dimF),this.debug(`Model input params: nFft=${this.nFft} hopLength=${this.hopLength} dimF=${this.dimF}`),this.debug(`Model settings: nBins=${this.nBins}, trim=${this.trim}, chunkSize=${this.chunkSize}, genSize=${this.genSize}`);let a=Math.floor((this.chunkSize-this.nFft)/this.hopLength)+1;this.debug(`Expected frames from chunk size: ${a}, Target: ${this.segmentSize}`)}async separate(a,b){this.audioFilePath=a,this.debug(`Loading audio file ${a}...`);let c=await hj.loadAudioFile(a,this.sampleRate);this.debug(`Preparing mix for input audio file ${this.audioFilePath}...`);let d=await this.prepareMix(c);this.debug("Normalizing mix before demixing...");let e=hf(d),f=await this.normalize(d,this.normalizationThreshold,this.amplificationThreshold),g=hg(await this.demix(f),e);this.debug("Demixing completed.");let h=[];if(this.debug("Processing output files..."),this.reportProgress({stage:hh.WritingOutput,fraction:0}),this.primarySource||=g,!this.secondarySource){if(this.debug("Producing secondary source"),this.invertUsingSpec)throw Error("invertUsingSpec is not implemented");this.debug("Inverting secondary stem by subtracting demixed stem from original mix"),this.secondarySource=function(a,b,c){let d=Math.max(a.length,b.length),e=Math.max(a[0]?.length??0,b[0]?.length??0),f=[];for(let g=0;g<d;g++){let d=a[g],h=b[g],i=new Float32Array(e);for(let a=0;a<e;a++){let b=d&&a<d.length?d[a]:0,e=h&&a<h.length?h[a]:0;i[a]=b-e*c}f.push(i)}return f}(f,this.primarySource,this.compensate)}let i=this.outputSingleStem?1:2;if(!this.outputSingleStem||this.outputSingleStem.toLowerCase()===this.secondaryStemName.toLowerCase()){let a=this.getStemOutputPath(this.secondaryStemName,b);this.info(`Saving secondary ${this.secondaryStemName} stem to ${a}...`);let c=await this.saveAudioOutput(a,this.secondarySource,this.secondaryStemName);h.push(c),this.reportProgress({stage:hh.WritingOutput,fraction:h.length/i})}if(!this.outputSingleStem||this.outputSingleStem.toLowerCase()===this.primaryStemName.toLowerCase()){let a=this.getStemOutputPath(this.primaryStemName,b);this.primarySource||=g,this.info(`Saving primary ${this.primaryStemName} stem to ${a}...`);let c=await this.saveAudioOutput(a,this.primarySource,this.primaryStemName);h.push(c),this.reportProgress({stage:hh.WritingOutput,fraction:h.length/i})}return h}async prepareMix(a){return this.debug("Preparing mix for input audio..."),super.prepareMix(a)}async normalize(a,b=1,c){return this.debug("Normalizing audio..."),super.normalize(a,b,c)}async demix(a,b=!1){let c,d,e=performance.now();this.timings.clear(),this.initializeModelSettings(),this.debug(`Original mix stored. Channels: ${a.length}, samples: ${a[0]?.length}`),b?(c=this.hopLength*(this.segmentSize-1),d=.02,this.debug(`Chunk size for matching mix: ${c}, Overlap: ${d}`)):(c=this.chunkSize,d=this.overlap,this.debug(`Standard chunk size: ${c}, Overlap: ${d}`));let f=c-2*this.trim;this.debug(`Generated size calculated: ${f}`);let g=a[0].length,h=f+this.trim-g%f,i=this.trim+g+h,j=new Float32Array(2*i);for(let b=0;b<2;b++){let c=b*i;j.set(a[b],c+this.trim)}this.debugArrayStats(j,"runModel: padded mixture");let k=Math.floor((1-d)*c);this.debug(`Step size for processing chunks: ${k} as overlap is set to ${d}.`);let l=[new Float32Array(i),new Float32Array(i)],m=new Float32Array(i),n=new Map,o=a=>{let b=n.get(a);return b||(b=0===d?new Float32Array(a).fill(1):this.hannWindowCpu(a),n.set(a,b)),b};this.debug(`Initialized CPU result/divider buffers of length ${i}`);let p=0,q=i-c,r=q>0?Math.floor(q/k)+1:1;this.debug(`Mixture length: ${i}, Effective length for stepping: ${q}`),this.debug(`Total chunks to process: ${r} in batches of ${this.batchSize}`);let s=[],t=(a,b)=>{let c=performance.now();for(let c=0;c<s.length;c++){let{start:d,actualChunkSize:e}=s[c],f=o(e);for(let g=0;g<2;g++){let h=(2*c+g)*b,i=l[g];for(let b=0;b<e;b++)i[d+b]+=a[h+b]*f[b]}for(let a=0;a<e;a++)m[d+a]+=f[a]}s.length=0,this.addTiming("overlapAdd",performance.now()-c)},u=0,v=async()=>{let a=s.length;if(0===a)return;let d=performance.now(),e=new Float32Array(2*a*c);for(let b=0;b<a;b++){let{start:a,actualChunkSize:d}=s[b];for(let f=0;f<2;f++){let g=f*i+a;e.set(j.subarray(g,g+d),(2*b+f)*c)}}this.addTiming("chunkPrep",performance.now()-d),this.debug(`Running STFT -> model -> ISTFT on batch of ${a} chunks`),t(await this.runModel(e,a,c,b),c),u+=a,this.reportProgress({stage:hh.Demixing,fraction:Math.min(u/r,1),chunk:u,totalChunks:r})};for(let a=0;a<=q&&a<i;a+=k){p++;let b=a,d=Math.min(a+c,i),e=d-b;if(e<this.nFft){this.debug(`Skipping chunk ${p} - too small (${e} < ${this.nFft})`);break}this.debug(`Collecting chunk ${p}/${r}: Start ${b}, End ${d}, Size ${e}`),s.push({start:b,actualChunkSize:e}),s.length>=this.batchSize&&await v()}await v();let w=performance.now(),x=this.trim;this.debug(`Extracting valid portion: start=${x}, end=${x+g}, length=${g}`);let y=[];for(let a=0;a<2;a++){let b=l[a],c=new Float32Array(g);for(let a=0;a<g;a++)c[a]=b[x+a]/(m[x+a]+1e-8);y.push(c)}this.debug(`Final source channels: ${y.length}, samples: ${y[0].length}`),this.addTiming("demixFinalize",performance.now()-w);let z=performance.now();return console.log(`demix took ${(z-e).toFixed(2)}ms`),this.logTimingSummary(z-e),console.debug("Demixing process completed."),y}hannWindowCpu(a){let b=1-a%2,c=new Float32Array(a);for(let d=0;d<a;++d){let e=2*Math.PI*d/(a+b-1);c[d]=.5-.5*Math.cos(e)}return c}addTiming(a,b){this.timings.set(a,(this.timings.get(a)??0)+b)}async timed(a,b){let c=performance.now(),d=await b();return this.addTiming(a,performance.now()-c),d}logTimingSummary(a){let b=0,c=[];for(let[d,e]of this.timings)b+=e,c.push(`${d}=${e.toFixed(0)}ms(${(e/a*100).toFixed(1)}%)`);let d=a-b;c.push(`other=${d.toFixed(0)}ms(${(d/a*100).toFixed(1)}%)`),console.log(`TIMING_SUMMARY demixTotal=${a.toFixed(0)}ms ${c.join(" ")}`)}async runModel(a,b,c,d){let e;this.debugArrayStats(a,`runModel input (isMatchMix=${d})`);let f=await this.timed("stftForward",()=>this.stft.forward(a,b,c));if(this.debugArrayStats(f,"STFT output"),d)e=f,this.debug("isMatchMix: spectrum prediction obtained directly from STFT output.");else{if(this.enableDenoise)throw Error("Denoising mode is not yet implemented");let a=new A("float32",f,[b,4,this.dimF,this.dimT]);e=(await this.timed("onnxRun",()=>this.model.run({input:a}))).output.data,this.debug("Model run on the spectrum without denoising.")}let g=await this.timed("istft",()=>this.stft.inverse(e,b));return this.debugArrayStats(g,`runModel output (isMatchMix=${d})`),g}async saveAudioOutput(a,b,c){this.debug(`Saving ${c} to ${a}`);try{this.debug(`Audio data has ${b.length} channels with ${b[0]?.length||0} samples each`);let d=await this.normalize(b,this.normalizationThreshold,this.amplificationThreshold),e=await hj.saveAudioFile(d,this.sampleRate,a),f=URL.createObjectURL(e);return this.info(`Created ${c} output blob: ${e.size} bytes`),f}catch(a){throw this.error(`Error saving ${c} output: ${a}`),a}}debugArrayStats(a,b){if("debug"!==this.logLevel)return;let c=0,d=0,e=0,f=0,g=0,h=a.length;for(let b=0;b<h;b++){let h=a[b];if(Number.isNaN(h)){f++;continue}if(!Number.isFinite(h)){g++;continue}let i=Math.abs(h);i>c&&(c=i),d+=i,i>1e-8&&e++}let i=d/h,j=(e/h*100).toFixed(2);console.log(`${f>0?"🚨 NaN":g>0?"⚠️ Inf":c<1e-8?"🤔 Zero":"✅ OK"} ${b}: length=${h}, max=${c.toFixed(6)}, mean=${i.toFixed(6)}, nonZero=${e}/${h} (${j}%)`),f>0&&console.error(`   └─ Contains ${f} NaN values!`),g>0&&console.error(`   └─ Contains ${g} Inf values!`),c<1e-8&&0===f&&console.warn("   └─ Array appears to be essentially zero")}},hm={UVR_MDXNET_KARA_2:{architecture:"mdx",name:"UVR_MDXNET_KARA_2",downloadUrl:"https://huggingface.co/AI4future/RVC/resolve/main/UVR_MDXNET_KARA_2.onnx",modelData:{compensate:1.065,mdx_dim_f_set:2048,mdx_dim_t_set:8,mdx_n_fft_scale_set:5120,primary_stem:"Instrumental",is_karaoke:!0},description:"Karaoke model: removes lead vocals but keeps backing vocals in the instrumental."},"UVR-MDX-NET-Voc_FT":{architecture:"mdx",name:"UVR-MDX-NET-Voc_FT",downloadUrl:"https://huggingface.co/Blane187/all_public_uvr_models/resolve/main/UVR-MDX-NET-Voc_FT.onnx",modelData:{compensate:1.021,mdx_dim_f_set:3072,mdx_dim_t_set:8,mdx_n_fft_scale_set:7680,primary_stem:"Vocals"},description:"Fine-tuned vocal model: removes all vocals (lead and backing) from the mix."},Kim_Vocal_2:{architecture:"mdx",name:"Kim_Vocal_2",downloadUrl:"https://huggingface.co/Blane187/all_public_uvr_models/resolve/main/Kim_Vocal_2.onnx",modelData:{compensate:1.009,mdx_dim_f_set:3072,mdx_dim_t_set:8,mdx_n_fft_scale_set:7680,primary_stem:"Vocals"},description:"High-accuracy vocal model: removes all vocals (lead and backing) from the mix."},UVR_MDXNET_Main:{architecture:"mdx",name:"UVR_MDXNET_Main",downloadUrl:"https://huggingface.co/Blane187/all_public_uvr_models/resolve/main/UVR_MDXNET_Main.onnx",modelData:{compensate:1.043,mdx_dim_f_set:3072,mdx_dim_t_set:8,mdx_n_fft_scale_set:7680,primary_stem:"Vocals"},description:"General-purpose vocal model: removes all vocals (lead and backing) from the mix."},"UVR-MDX-NET-Inst_HQ_3":{architecture:"mdx",name:"UVR-MDX-NET-Inst_HQ_3",downloadUrl:"https://huggingface.co/Blane187/all_public_uvr_models/resolve/main/UVR-MDX-NET-Inst_HQ_3.onnx",modelData:{compensate:1.022,mdx_dim_f_set:3072,mdx_dim_t_set:8,mdx_n_fft_scale_set:6144,primary_stem:"Instrumental"},description:"High-quality instrumental model: removes all vocals (lead and backing), tuned for cleaner instrumentals."}};a.s(["createSeparator",0,function(a,b){let c=hm[a];if(!c)throw Error(`createSeparator: unknown model "${a}". Known models: ${Object.keys(hm).join(", ")}`);let d="Vocals"===c.modelData.primary_stem?"vocals":"instrumental",e={modelPath:c.downloadUrl,modelName:c.name,modelData:c.modelData,modelUrl:c.downloadUrl,primaryStemName:d,secondaryStemName:"vocals"===d?"instrumental":"vocals",...b?.common};if("mdx"===c.architecture)return new hl(e,b?.mdx??{});{let a=c.architecture;throw Error(`createSeparator: unsupported architecture "${a}"`)}}],84883)},50203,a=>{a.q("/_next/static/media/ort.min.1xv7ymcd1s6oe.mjs")},97059,a=>{a.q("/_next/static/media/index.3xmyva_c5n6i1.js")}]);