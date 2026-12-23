(()=>{var Lf=Object.create;var Jo=Object.defineProperty;var Df=Object.getOwnPropertyDescriptor;var Uf=Object.getOwnPropertyNames;var Nf=Object.getPrototypeOf,Ff=Object.prototype.hasOwnProperty;var th=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Of=(n,t)=>()=>(n&&(t=n(n=0)),t);var ge=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports),kf=(n,t)=>{for(var e in t)Jo(n,e,{get:t[e],enumerable:!0})},Bf=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Uf(t))!Ff.call(n,s)&&s!==e&&Jo(n,s,{get:()=>t[s],enumerable:!(i=Df(t,s))||i.enumerable});return n};var zf=(n,t,e)=>(e=n!=null?Lf(Nf(n)):{},Bf(t||!n||!n.__esModule?Jo(e,"default",{value:n,enumerable:!0}):e,n));var Cd=ge((Lw,Cl)=>{var Rl=function(n){"use strict";var t=Object.prototype,e=t.hasOwnProperty,i=Object.defineProperty||function(L,R,N){L[R]=N.value},s,r=typeof Symbol=="function"?Symbol:{},o=r.iterator||"@@iterator",a=r.asyncIterator||"@@asyncIterator",c=r.toStringTag||"@@toStringTag";function l(L,R,N){return Object.defineProperty(L,R,{value:N,enumerable:!0,configurable:!0,writable:!0}),L[R]}try{l({},"")}catch{l=function(R,N,j){return R[N]=j}}function h(L,R,N,j){var K=R&&R.prototype instanceof m?R:m,rt=Object.create(K.prototype),Tt=new O(j||[]);return i(rt,"_invoke",{value:y(L,N,Tt)}),rt}n.wrap=h;function d(L,R,N){try{return{type:"normal",arg:L.call(R,N)}}catch(j){return{type:"throw",arg:j}}}var u="suspendedStart",f="suspendedYield",p="executing",_="completed",g={};function m(){}function M(){}function v(){}var x={};l(x,o,function(){return this});var S=Object.getPrototypeOf,E=S&&S(S(W([])));E&&E!==t&&e.call(E,o)&&(x=E);var A=v.prototype=m.prototype=Object.create(x);M.prototype=v,i(A,"constructor",{value:v,configurable:!0}),i(v,"constructor",{value:M,configurable:!0}),M.displayName=l(v,c,"GeneratorFunction");function I(L){["next","throw","return"].forEach(function(R){l(L,R,function(N){return this._invoke(R,N)})})}n.isGeneratorFunction=function(L){var R=typeof L=="function"&&L.constructor;return R?R===M||(R.displayName||R.name)==="GeneratorFunction":!1},n.mark=function(L){return Object.setPrototypeOf?Object.setPrototypeOf(L,v):(L.__proto__=v,l(L,c,"GeneratorFunction")),L.prototype=Object.create(A),L},n.awrap=function(L){return{__await:L}};function w(L,R){function N(rt,Tt,Z,it){var ht=d(L[rt],L,Tt);if(ht.type==="throw")it(ht.arg);else{var q=ht.arg,at=q.value;return at&&typeof at=="object"&&e.call(at,"__await")?R.resolve(at.__await).then(function(ft){N("next",ft,Z,it)},function(ft){N("throw",ft,Z,it)}):R.resolve(at).then(function(ft){q.value=ft,Z(q)},function(ft){return N("throw",ft,Z,it)})}}var j;function K(rt,Tt){function Z(){return new R(function(it,ht){N(rt,Tt,it,ht)})}return j=j?j.then(Z,Z):Z()}i(this,"_invoke",{value:K})}I(w.prototype),l(w.prototype,a,function(){return this}),n.AsyncIterator=w,n.async=function(L,R,N,j,K){K===void 0&&(K=Promise);var rt=new w(h(L,R,N,j),K);return n.isGeneratorFunction(R)?rt:rt.next().then(function(Tt){return Tt.done?Tt.value:rt.next()})};function y(L,R,N){var j=u;return function(rt,Tt){if(j===p)throw new Error("Generator is already running");if(j===_){if(rt==="throw")throw Tt;return X()}for(N.method=rt,N.arg=Tt;;){var Z=N.delegate;if(Z){var it=P(Z,N);if(it){if(it===g)continue;return it}}if(N.method==="next")N.sent=N._sent=N.arg;else if(N.method==="throw"){if(j===u)throw j=_,N.arg;N.dispatchException(N.arg)}else N.method==="return"&&N.abrupt("return",N.arg);j=p;var ht=d(L,R,N);if(ht.type==="normal"){if(j=N.done?_:f,ht.arg===g)continue;return{value:ht.arg,done:N.done}}else ht.type==="throw"&&(j=_,N.method="throw",N.arg=ht.arg)}}}function P(L,R){var N=R.method,j=L.iterator[N];if(j===s)return R.delegate=null,N==="throw"&&L.iterator.return&&(R.method="return",R.arg=s,P(L,R),R.method==="throw")||N!=="return"&&(R.method="throw",R.arg=new TypeError("The iterator does not provide a '"+N+"' method")),g;var K=d(j,L.iterator,R.arg);if(K.type==="throw")return R.method="throw",R.arg=K.arg,R.delegate=null,g;var rt=K.arg;if(!rt)return R.method="throw",R.arg=new TypeError("iterator result is not an object"),R.delegate=null,g;if(rt.done)R[L.resultName]=rt.value,R.next=L.nextLoc,R.method!=="return"&&(R.method="next",R.arg=s);else return rt;return R.delegate=null,g}I(A),l(A,c,"Generator"),l(A,o,function(){return this}),l(A,"toString",function(){return"[object Generator]"});function V(L){var R={tryLoc:L[0]};1 in L&&(R.catchLoc=L[1]),2 in L&&(R.finallyLoc=L[2],R.afterLoc=L[3]),this.tryEntries.push(R)}function H(L){var R=L.completion||{};R.type="normal",delete R.arg,L.completion=R}function O(L){this.tryEntries=[{tryLoc:"root"}],L.forEach(V,this),this.reset(!0)}n.keys=function(L){var R=Object(L),N=[];for(var j in R)N.push(j);return N.reverse(),function K(){for(;N.length;){var rt=N.pop();if(rt in R)return K.value=rt,K.done=!1,K}return K.done=!0,K}};function W(L){if(L){var R=L[o];if(R)return R.call(L);if(typeof L.next=="function")return L;if(!isNaN(L.length)){var N=-1,j=function K(){for(;++N<L.length;)if(e.call(L,N))return K.value=L[N],K.done=!1,K;return K.value=s,K.done=!0,K};return j.next=j}}return{next:X}}n.values=W;function X(){return{value:s,done:!0}}return O.prototype={constructor:O,reset:function(L){if(this.prev=0,this.next=0,this.sent=this._sent=s,this.done=!1,this.delegate=null,this.method="next",this.arg=s,this.tryEntries.forEach(H),!L)for(var R in this)R.charAt(0)==="t"&&e.call(this,R)&&!isNaN(+R.slice(1))&&(this[R]=s)},stop:function(){this.done=!0;var L=this.tryEntries[0],R=L.completion;if(R.type==="throw")throw R.arg;return this.rval},dispatchException:function(L){if(this.done)throw L;var R=this;function N(it,ht){return rt.type="throw",rt.arg=L,R.next=it,ht&&(R.method="next",R.arg=s),!!ht}for(var j=this.tryEntries.length-1;j>=0;--j){var K=this.tryEntries[j],rt=K.completion;if(K.tryLoc==="root")return N("end");if(K.tryLoc<=this.prev){var Tt=e.call(K,"catchLoc"),Z=e.call(K,"finallyLoc");if(Tt&&Z){if(this.prev<K.catchLoc)return N(K.catchLoc,!0);if(this.prev<K.finallyLoc)return N(K.finallyLoc)}else if(Tt){if(this.prev<K.catchLoc)return N(K.catchLoc,!0)}else if(Z){if(this.prev<K.finallyLoc)return N(K.finallyLoc)}else throw new Error("try statement without catch or finally")}}},abrupt:function(L,R){for(var N=this.tryEntries.length-1;N>=0;--N){var j=this.tryEntries[N];if(j.tryLoc<=this.prev&&e.call(j,"finallyLoc")&&this.prev<j.finallyLoc){var K=j;break}}K&&(L==="break"||L==="continue")&&K.tryLoc<=R&&R<=K.finallyLoc&&(K=null);var rt=K?K.completion:{};return rt.type=L,rt.arg=R,K?(this.method="next",this.next=K.finallyLoc,g):this.complete(rt)},complete:function(L,R){if(L.type==="throw")throw L.arg;return L.type==="break"||L.type==="continue"?this.next=L.arg:L.type==="return"?(this.rval=this.arg=L.arg,this.method="return",this.next="end"):L.type==="normal"&&R&&(this.next=R),g},finish:function(L){for(var R=this.tryEntries.length-1;R>=0;--R){var N=this.tryEntries[R];if(N.finallyLoc===L)return this.complete(N.completion,N.afterLoc),H(N),g}},catch:function(L){for(var R=this.tryEntries.length-1;R>=0;--R){var N=this.tryEntries[R];if(N.tryLoc===L){var j=N.completion;if(j.type==="throw"){var K=j.arg;H(N)}return K}}throw new Error("illegal catch attempt")},delegateYield:function(L,R,N){return this.delegate={iterator:W(L),resultName:R,nextLoc:N},this.method==="next"&&(this.arg=s),g}},n}(typeof Cl=="object"?Cl.exports:{});try{regeneratorRuntime=Rl}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=Rl:Function("r","regeneratorRuntime = r")(Rl)}});var zo=ge((Dw,Id)=>{"use strict";Id.exports=(n,t)=>`${n}-${t}-${Math.random().toString(16).slice(3,8)}`});var Il=ge((Uw,Ld)=>{"use strict";var Rv=zo(),Pd=0;Ld.exports=({id:n,action:t,payload:e={}})=>{let i=n;return typeof i>"u"&&(i=Rv("Job",Pd),Pd+=1),{id:i,action:t,payload:e}}});var Ho=ge(mr=>{"use strict";var Pl=!1;mr.logging=Pl;mr.setLogging=n=>{Pl=n};mr.log=(...n)=>Pl?console.log.apply(mr,n):null});var Fd=ge((Ud,Nd)=>{"use strict";var Cv=Il(),{log:Vo}=Ho(),Iv=zo(),Dd=0;Nd.exports=()=>{let n=Iv("Scheduler",Dd),t={},e={},i=[];Dd+=1;let s=()=>i.length,r=()=>Object.keys(t).length,o=()=>{if(i.length!==0){let d=Object.keys(t);for(let u=0;u<d.length;u+=1)if(typeof e[d[u]]>"u"){i[0](t[d[u]]);break}}},a=(d,u)=>new Promise((f,p)=>{let _=Cv({action:d,payload:u});i.push(async g=>{i.shift(),e[g.id]=_;try{f(await g[d].apply(Ud,[...u,_.id]))}catch(m){p(m)}finally{delete e[g.id],o()}}),Vo(`[${n}]: Add ${_.id} to JobQueue`),Vo(`[${n}]: JobQueue length=${i.length}`),o()});return{addWorker:d=>(t[d.id]=d,Vo(`[${n}]: Add ${d.id}`),Vo(`[${n}]: Number of workers=${r()}`),o(),d.id),addJob:async(d,...u)=>{if(r()===0)throw Error(`[${n}]: You need to have at least one worker before adding jobs`);return a(d,u)},terminate:async()=>{Object.keys(t).forEach(async d=>{await t[d].terminate()}),i=[]},getQueueLen:s,getNumWorkers:r}}});var kd=ge((Fw,Od)=>{"use strict";Od.exports=n=>{let t={};return typeof WorkerGlobalScope<"u"?t.type="webworker":typeof document=="object"?t.type="browser":typeof process=="object"&&typeof th=="function"&&(t.type="node"),typeof n>"u"?t:t[n]}});var zd=ge((kw,Bd)=>{"use strict";var Pv=kd()("type")==="browser",Lv=Pv?n=>new URL(n,window.location.href).href:n=>n;Bd.exports=n=>{let t={...n};return["corePath","workerPath","langPath"].forEach(e=>{n[e]&&(t[e]=Lv(t[e]))}),t}});var Ll=ge((Bw,Hd)=>{"use strict";Hd.exports={TESSERACT_ONLY:0,LSTM_ONLY:1,TESSERACT_LSTM_COMBINED:2,DEFAULT:3}});var Vd=ge((zw,Dv)=>{Dv.exports={name:"tesseract.js",version:"7.0.0",description:"Pure Javascript Multilingual OCR",main:"src/index.js",type:"commonjs",types:"src/index.d.ts",unpkg:"dist/tesseract.min.js",jsdelivr:"dist/tesseract.min.js",scripts:{start:"node scripts/server.js",build:"rimraf dist && webpack --config scripts/webpack.config.prod.js && rollup -c scripts/rollup.esm.mjs","profile:tesseract":"webpack-bundle-analyzer dist/tesseract-stats.json","profile:worker":"webpack-bundle-analyzer dist/worker-stats.json",prepublishOnly:"npm run build",wait:"rimraf dist && wait-on http://localhost:3000/dist/tesseract.min.js",test:"npm-run-all -p -r start test:all","test:all":"npm-run-all wait test:browser test:node:all","test:browser":"karma start karma.conf.js","test:node":"nyc mocha --exit --bail --require ./scripts/test-helper.mjs","test:node:all":"npm run test:node -- ./tests/*.test.mjs",lint:"eslint src","lint:fix":"eslint --fix src",postinstall:"opencollective-postinstall || true"},browser:{"./src/worker/node/index.js":"./src/worker/browser/index.js"},author:"",contributors:["jeromewu"],license:"Apache-2.0",devDependencies:{"@babel/core":"^7.21.4","@babel/eslint-parser":"^7.21.3","@babel/preset-env":"^7.21.4","@rollup/plugin-commonjs":"^24.1.0",acorn:"^8.8.2","babel-loader":"^9.1.2",buffer:"^6.0.3",cors:"^2.8.5",eslint:"^7.32.0","eslint-config-airbnb-base":"^14.2.1","eslint-plugin-import":"^2.27.5","expect.js":"^0.3.1",express:"^4.18.2",mocha:"^10.2.0","npm-run-all":"^4.1.5",karma:"^6.4.2","karma-chrome-launcher":"^3.2.0","karma-firefox-launcher":"^2.1.2","karma-mocha":"^2.0.1","karma-webpack":"^5.0.0",nyc:"^15.1.0",rimraf:"^5.0.0",rollup:"^3.20.7","wait-on":"^7.0.1",webpack:"^5.79.0","webpack-bundle-analyzer":"^4.8.0","webpack-cli":"^5.0.1","webpack-dev-middleware":"^6.0.2","rollup-plugin-sourcemaps":"^0.6.3"},dependencies:{"bmp-js":"^0.1.0","idb-keyval":"^6.2.0","is-url":"^1.2.4","node-fetch":"^2.6.9","opencollective-postinstall":"^2.0.3","regenerator-runtime":"^0.13.3","tesseract.js-core":"^7.0.0","wasm-feature-detect":"^1.8.0",zlibjs:"^0.3.1"},overrides:{"@rollup/pluginutils":"^5.0.2"},repository:{type:"git",url:"https://github.com/naptha/tesseract.js.git"},bugs:{url:"https://github.com/naptha/tesseract.js/issues"},homepage:"https://github.com/naptha/tesseract.js",collective:{type:"opencollective",url:"https://opencollective.com/tesseractjs"}}});var Wd=ge((Hw,Gd)=>{"use strict";Gd.exports={workerBlobURL:!0,logger:()=>{}}});var qd=ge((Vw,Xd)=>{"use strict";var Uv=Vd().version,Nv=Wd();Xd.exports={...Nv,workerPath:`https://cdn.jsdelivr.net/npm/tesseract.js@v${Uv}/dist/worker.min.js`}});var Zd=ge((Gw,Yd)=>{"use strict";Yd.exports=({workerPath:n,workerBlobURL:t})=>{let e;if(Blob&&URL&&t){let i=new Blob([`importScripts("${n}");`],{type:"application/javascript"});e=new Worker(URL.createObjectURL(i))}else e=new Worker(n);return e}});var jd=ge((Ww,$d)=>{"use strict";$d.exports=n=>{n.terminate()}});var Kd=ge((Xw,Jd)=>{"use strict";Jd.exports=(n,t)=>{n.onmessage=({data:e})=>{t(e)}}});var tf=ge((qw,Qd)=>{"use strict";Qd.exports=async(n,t)=>{n.postMessage(t)}});var nf=ge((Yw,ef)=>{"use strict";var Dl=n=>new Promise((t,e)=>{let i=new FileReader;i.onload=()=>{t(i.result)},i.onerror=({target:{error:{code:s}}})=>{e(Error(`File could not be read! Code=${s}`))},i.readAsArrayBuffer(n)}),Ul=async n=>{let t=n;if(typeof n>"u")return"undefined";if(typeof n=="string")/data:image\/([a-zA-Z]*);base64,([^"]*)/.test(n)?t=atob(n.split(",")[1]).split("").map(e=>e.charCodeAt(0)):t=await(await fetch(n)).arrayBuffer();else if(typeof HTMLElement<"u"&&n instanceof HTMLElement)n.tagName==="IMG"&&(t=await Ul(n.src)),n.tagName==="VIDEO"&&(t=await Ul(n.poster)),n.tagName==="CANVAS"&&await new Promise(e=>{n.toBlob(async i=>{t=await Dl(i),e()})});else if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let e=await n.convertToBlob();t=await Dl(e)}else(n instanceof File||n instanceof Blob)&&(t=await Dl(n));return new Uint8Array(t)};ef.exports=Ul});var rf=ge((Zw,sf)=>{"use strict";var Fv=qd(),Ov=Zd(),kv=jd(),Bv=Kd(),zv=tf(),Hv=nf();sf.exports={defaultOptions:Fv,spawnWorker:Ov,terminateWorker:kv,onMessage:Bv,send:zv,loadImage:Hv}});var Nl=ge(($w,lf)=>{"use strict";var Vv=zd(),Tn=Il(),{log:of}=Ho(),Gv=zo(),Pi=Ll(),{defaultOptions:Wv,spawnWorker:Xv,terminateWorker:qv,onMessage:Yv,loadImage:af,send:Zv}=rf(),cf=0;lf.exports=async(n="eng",t=Pi.LSTM_ONLY,e={},i={})=>{let s=Gv("Worker",cf),{logger:r,errorHandler:o,...a}=Vv({...Wv,...e}),c={},l=typeof n=="string"?n.split("+"):n,h=t,d=i,u=[Pi.DEFAULT,Pi.LSTM_ONLY].includes(t)&&!a.legacyCore,f,p,_=new Promise((L,R)=>{p=L,f=R}),g=L=>{f(L.message)},m=Xv(a);m.onerror=g,cf+=1;let M=({id:L,action:R,payload:N})=>new Promise((j,K)=>{of(`[${s}]: Start ${L}, action=${R}`);let rt=`${R}-${L}`;c[rt]={resolve:j,reject:K},Zv(m,{workerId:s,jobId:L,action:R,payload:N})}),v=()=>console.warn("`load` is depreciated and should be removed from code (workers now come pre-loaded)"),x=L=>M(Tn({id:L,action:"load",payload:{options:{lstmOnly:u,corePath:a.corePath,logging:a.logging}}})),S=(L,R,N)=>M(Tn({id:N,action:"FS",payload:{method:"writeFile",args:[L,R]}})),E=(L,R)=>M(Tn({id:R,action:"FS",payload:{method:"readFile",args:[L,{encoding:"utf8"}]}})),A=(L,R)=>M(Tn({id:R,action:"FS",payload:{method:"unlink",args:[L]}})),I=(L,R,N)=>M(Tn({id:N,action:"FS",payload:{method:L,args:R}})),w=(L,R)=>M(Tn({id:R,action:"loadLanguage",payload:{langs:L,options:{langPath:a.langPath,dataPath:a.dataPath,cachePath:a.cachePath,cacheMethod:a.cacheMethod,gzip:a.gzip,lstmOnly:[Pi.DEFAULT,Pi.LSTM_ONLY].includes(h)&&!a.legacyLang}}})),y=(L,R,N,j)=>M(Tn({id:j,action:"initialize",payload:{langs:L,oem:R,config:N}})),P=(L="eng",R,N,j)=>{if(u&&[Pi.TESSERACT_ONLY,Pi.TESSERACT_LSTM_COMBINED].includes(R))throw Error("Legacy model requested but code missing.");let K=R||h;h=K;let rt=N||d;d=rt;let Z=(typeof L=="string"?L.split("+"):L).filter(it=>!l.includes(it));return l.push(...Z),Z.length>0?w(Z,j).then(()=>y(L,K,rt,j)):y(L,K,rt,j)},V=(L={},R)=>M(Tn({id:R,action:"setParameters",payload:{params:L}})),H=async(L,R={},N={text:!0},j)=>M(Tn({id:j,action:"recognize",payload:{image:await af(L),options:R,output:N}})),O=async(L,R)=>{if(u)throw Error("`worker.detect` requires Legacy model, which was not loaded.");return M(Tn({id:R,action:"detect",payload:{image:await af(L)}}))},W=async()=>(m!==null&&(qv(m),m=null),Promise.resolve());Yv(m,({workerId:L,jobId:R,status:N,action:j,data:K})=>{let rt=`${j}-${R}`;if(N==="resolve")of(`[${L}]: Complete ${R}`),c[rt].resolve({jobId:R,data:K}),delete c[rt];else if(N==="reject")if(c[rt].reject(K),delete c[rt],j==="load"&&f(K),o)o(K);else throw Error(K);else N==="progress"&&r({...K,userJobId:R})});let X={id:s,worker:m,load:v,writeText:S,readText:E,removeFile:A,FS:I,reinitialize:P,setParameters:V,recognize:H,detect:O,terminate:W};return x().then(()=>w(n)).then(()=>y(n,t,i)).then(()=>p(X)).catch(()=>{}),_}});var df=ge((jw,uf)=>{"use strict";var hf=Nl(),$v=async(n,t,e)=>{let i=await hf(t,1,e);return i.recognize(n).finally(async()=>{await i.terminate()})},jv=async(n,t)=>{let e=await hf("osd",0,t);return e.detect(n).finally(async()=>{await e.terminate()})};uf.exports={recognize:$v,detect:jv}});var pf=ge((Jw,ff)=>{"use strict";ff.exports={AFR:"afr",AMH:"amh",ARA:"ara",ASM:"asm",AZE:"aze",AZE_CYRL:"aze_cyrl",BEL:"bel",BEN:"ben",BOD:"bod",BOS:"bos",BUL:"bul",CAT:"cat",CEB:"ceb",CES:"ces",CHI_SIM:"chi_sim",CHI_TRA:"chi_tra",CHR:"chr",CYM:"cym",DAN:"dan",DEU:"deu",DZO:"dzo",ELL:"ell",ENG:"eng",ENM:"enm",EPO:"epo",EST:"est",EUS:"eus",FAS:"fas",FIN:"fin",FRA:"fra",FRK:"frk",FRM:"frm",GLE:"gle",GLG:"glg",GRC:"grc",GUJ:"guj",HAT:"hat",HEB:"heb",HIN:"hin",HRV:"hrv",HUN:"hun",IKU:"iku",IND:"ind",ISL:"isl",ITA:"ita",ITA_OLD:"ita_old",JAV:"jav",JPN:"jpn",KAN:"kan",KAT:"kat",KAT_OLD:"kat_old",KAZ:"kaz",KHM:"khm",KIR:"kir",KOR:"kor",KUR:"kur",LAO:"lao",LAT:"lat",LAV:"lav",LIT:"lit",MAL:"mal",MAR:"mar",MKD:"mkd",MLT:"mlt",MSA:"msa",MYA:"mya",NEP:"nep",NLD:"nld",NOR:"nor",ORI:"ori",PAN:"pan",POL:"pol",POR:"por",PUS:"pus",RON:"ron",RUS:"rus",SAN:"san",SIN:"sin",SLK:"slk",SLV:"slv",SPA:"spa",SPA_OLD:"spa_old",SQI:"sqi",SRP:"srp",SRP_LATN:"srp_latn",SWA:"swa",SWE:"swe",SYR:"syr",TAM:"tam",TEL:"tel",TGK:"tgk",TGL:"tgl",THA:"tha",TIR:"tir",TUR:"tur",UIG:"uig",UKR:"ukr",URD:"urd",UZB:"uzb",UZB_CYRL:"uzb_cyrl",VIE:"vie",YID:"yid"}});var gf=ge((Kw,mf)=>{"use strict";mf.exports={OSD_ONLY:"0",AUTO_OSD:"1",AUTO_ONLY:"2",AUTO:"3",SINGLE_COLUMN:"4",SINGLE_BLOCK_VERT_TEXT:"5",SINGLE_BLOCK:"6",SINGLE_LINE:"7",SINGLE_WORD:"8",CIRCLE_WORD:"9",SINGLE_CHAR:"10",SPARSE_TEXT:"11",SPARSE_TEXT_OSD:"12",RAW_LINE:"13"}});var xf=ge((Qw,_f)=>{"use strict";Cd();var Jv=Fd(),Kv=Nl(),Qv=df(),tM=pf(),eM=Ll(),nM=gf(),{setLogging:iM}=Ho();_f.exports={languages:tM,OEM:eM,PSM:nM,createScheduler:Jv,createWorker:Kv,setLogging:iM,...Qv}});var kl={};kf(kl,{pickReading:()=>Fl,prepare:()=>Ol,readMeterPhoto:()=>cM,readSegments:()=>vf,toMetres:()=>yf});function rM(){return gr||(gr=(async()=>{let{createWorker:n}=await Promise.resolve().then(()=>zf(xf(),1)),t=new URL(sM,location.href).href,e=await n("eng",1,{workerPath:t+"worker.min.js",corePath:t+"tesseract-core-simd-lstm.wasm.js",langPath:t.replace(/\/$/,""),cacheMethod:"none",workerBlobURL:!1,gzip:!0});return await e.setParameters({tessedit_char_whitelist:"0123456789.,m",tessedit_pageseg_mode:"11"}),e})(),gr.catch(()=>{gr=null})),gr}function yf(n){let t=String(n||"").replace(/\s+/g,"").replace(/m+$/i,""),e=/^(\d{1,3})[.,](\d{1,4})$/.exec(t),i=null;return e?i=parseFloat(e[1]+"."+e[2]):(e=/^\d{4}$/.exec(t))&&(i=parseInt(t,10)/1e3),i===null||!(i>=.3&&i<=60)?null:i}function Fl(n){let t=null;for(let e of n){let i=yf(e.text);if(i===null)continue;let s=e.bbox.y1-e.bbox.y0,r=s*(.5+Math.max(0,Math.min(100,e.confidence))/200);(!t||r>t.score)&&(t={metres:i,text:e.text.replace(/m$/i,"")+" m",confidence:e.confidence,height:s,score:r})}return t}function Ol(n,{thicken:t=0}={}){let e=n.videoWidth||n.naturalWidth||n.width,i=n.videoHeight||n.naturalHeight||n.height,s=Math.min(3,1200/e),r=Math.max(1,Math.round(e*s)),o=Math.max(1,Math.round(i*s)),a=document.createElement("canvas");a.width=r,a.height=o;let c=a.getContext("2d",{willReadFrequently:!0});c.imageSmoothingQuality="high",c.drawImage(n,0,0,r,o);let l=c.getImageData(0,0,r,o),h=l.data,d=new Uint8ClampedArray(r*o),u=new Uint32Array(256);for(let S=0;S<r*o;S++){let E=(h[4*S]*299+h[4*S+1]*587+h[4*S+2]*114)/1e3;d[S]=E,u[d[S]]++}let f=0;for(let S=0;S<256;S++)f+=S*u[S];let p=0,_=0,g=0,m=128;for(let S=0;S<256;S++){if(_+=u[S],!_)continue;let E=r*o-_;if(!E)break;p+=S*u[S];let A=p/_,I=(f-p)/E,w=_*E*(A-I)**2;w>g&&(g=w,m=S)}let M=0;for(let S=0;S<r*o;S++)d[S]<m&&M++;let v=M>r*o/2,x=new Uint8Array(r*o);for(let S=0;S<r*o;S++)x[S]=(v?d[S]>m:d[S]<m)?1:0;if(t>0){let S=t,E=new Uint8Array(r*o);for(let I=0;I<o;I++){let w=-1e9;for(let y=0;y<r;y++)x[I*r+y]&&(w=y),E[I*r+y]=y-w<=S?1:0;w=1e9;for(let y=r-1;y>=0;y--)x[I*r+y]&&(w=y),w-y<=S&&(E[I*r+y]=1)}let A=new Uint8Array(r*o);for(let I=0;I<r;I++){let w=-1e9;for(let y=0;y<o;y++)E[y*r+I]&&(w=y),A[y*r+I]=y-w<=S?1:0;w=1e9;for(let y=o-1;y>=0;y--)E[y*r+I]&&(w=y),w-y<=S&&(A[y*r+I]=1)}x=A}for(let S=0;S<r*o;S++){let E=x[S]?0:255;h[4*S]=h[4*S+1]=h[4*S+2]=E,h[4*S+3]=255}return c.putImageData(l,0,0),a}function vf(n){let t=n.width,e=n.height,i=n.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,e).data,s=(S,E)=>i[4*(E*t+S)]<128,r=new Uint32Array(e);for(let S=0;S<e;S++){let E=0;for(let A=0;A<t;A++)s(A,S)&&E++;r[S]=E}let o=Math.max(2,t*.01),a=null;for(let S=0;S<e;){if(r[S]<o){S++;continue}let E=S;for(;E<e&&r[E]>=o;)E++;(!a||E-S>a[1]-a[0])&&(a=[S,E]),S=E}if(!a||a[1]-a[0]<12)return null;let[c,l]=a,h=l-c,d=S=>{let E=new Uint32Array(t+h);for(let A=c;A<l;A++){let I=Math.round((l-A)*S);for(let w=0;w<t;w++)s(w,A)&&(E[w-I+h]+=1)}return E},u=0,f=-1;for(let S=0;S<=.3;S+=.025){let E=d(S),A=0;for(let I=0;I<E.length;I++)E[I]===0&&A++;A>f&&(f=A,u=S)}let p=(S,E)=>{let A=S+Math.round((l-E)*u)-h;return A>=0&&A<t&&s(A,E)},_=d(u),g=[];for(let S=0;S<_.length;){if(_[S]===0){S++;continue}let E=S;for(;E<_.length&&_[E]>0;)E++;g.push([S,E]),S=E}let m="",M=0,v=1/0,x=-1/0;for(let[S,E]of g){let A=E-S,I=l,w=c;for(let W=c;W<l;W++)for(let X=S;X<E;X++)p(X,W)&&(W<I&&(I=W),W>w&&(w=W));let y=w-I+1;if(y<h*.3&&I>c+h*.55&&A<h*.35){m+=".";continue}if(y<h*.6){M++;continue}if(v=Math.min(v,S),x=Math.max(x,E),A<h*.3){m+="1";continue}let P=(W,X,L,R)=>{let N=0,j=0,K=Math.round(S+W*A),rt=Math.round(S+X*A),Tt=Math.round(I+L*y),Z=Math.round(I+R*y);for(let it=Tt;it<Z;it++)for(let ht=K;ht<rt;ht++)j++,p(ht,it)&&N++;return j?N/j:0},V={a:P(.3,.7,0,.12),g:P(.3,.7,.44,.56),d:P(.3,.7,.88,1),f:P(0,.22,.18,.4),b:P(.78,1,.18,.4),e:P(0,.22,.6,.82),c:P(.78,1,.6,.82)},H="abcdefg".split("").filter(W=>V[W]>.35).join(""),O=oM[H];O?m+=O:(m+="?",M++)}return m=m.replace(/^\.+|\.+$/g,""),/^\d+(\.\d+)?$/.test(m)?{text:m,confidence:Math.max(0,92-M*15),bbox:{x0:v-h,x1:x-h,y0:c,y1:l}}:null}async function aM(n){if(typeof createImageBitmap=="function")try{return await createImageBitmap(n,{imageOrientation:"from-image"})}catch{}let t=URL.createObjectURL(n);try{let e=new Image;return e.src=t,await e.decode(),e}finally{URL.revokeObjectURL(t)}}async function cM(n){let t=n instanceof Blob?await aM(n):n,e=await rM(),i=[],s=t.videoWidth||t.naturalWidth||t.width,r=Math.max(2,Math.round(Math.min(3,1200/s)*s/300)),o=Ol(t),a=vf(o),c=null;for(let d of[0,r]){let{data:u}=await e.recognize(d?Ol(t,{thicken:d}):o,{},{blocks:!0});for(let f of u.blocks||[])for(let p of f.paragraphs)for(let _ of p.lines){for(let g of _.words)i.push({text:g.text,confidence:g.confidence,bbox:g.bbox});i.push({text:_.text.replace(/\s+/g,""),confidence:_.confidence,bbox:_.bbox})}if(c=Fl(i),c&&c.confidence>=75)break}let l=a?Fl([a]):null;if(c&&l&&Math.abs(c.metres-l.metres)<1e-9)return{...c,confidence:Math.max(c.confidence,l.confidence)};let h=d=>/[.,]/.test(d.text);return c&&c.confidence>=70&&(h(c)||!l||!h(l))?c:l||c}var sM,gr,oM,Bl=Of(()=>{sM="ocr/",gr=null;oM={abcdef:"0",bc:"1",abdeg:"2",abcdg:"3",bcfg:"4",acdfg:"5",acdefg:"6",abc:"7",abcdefg:"8",abcdfg:"9",abcdf:"9",acdef:"6",abcf:"7"}});var er="170",Ti={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hf=0,eh=1,Vf=2;var ru=1,Gf=2,Un=3,Ge=0,Fe=1,je=2,ti=0,es=1,nh=2,ih=3,sh=4,Wf=5,_i=100,Xf=101,qf=102,Yf=103,Zf=104,$f=200,jf=201,Jf=202,Kf=203,Ea=204,Ta=205,Qf=206,tp=207,ep=208,np=209,ip=210,sp=211,rp=212,op=213,ap=214,Aa=0,Ra=1,Ca=2,rs=3,Ia=4,Pa=5,La=6,Da=7,ou=0,cp=1,lp=2,ei=0,hp=1,up=2,dp=3,fp=4,pp=5,mp=6,gp=7;var au=300,os=301,as=302,Ua=303,Na=304,mo=306,vi=1e3,gn=1001,Ws=1002,Ke=1003,kc=1004;var Ki=1005;var Ve=1006,zs=1007;var _n=1008;var kn=1009,cu=1010,lu=1011,Xs=1012,Bc=1013,Mi=1014,Nn=1015,nr=1016,zc=1017,Hc=1018,cs=1020,hu=35902,uu=1021,du=1022,Je=1023,fu=1024,pu=1025,ns=1026,ls=1027,mu=1028,Vc=1029,gu=1030,Gc=1031;var Wc=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Fa=35840,Oa=35841,ka=35842,Ba=35843,za=36196,Ha=37492,Va=37496,Ga=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,$a=37814,ja=37815,Ja=37816,Ka=37817,Qa=37818,tc=37819,ec=37820,nc=37821,Zr=36492,ic=36494,sc=36495,_u=36283,rc=36284,oc=36285,ac=36286;var hs=2300,qs=2301,Ko=2302,rh=2400,oh=2401,ah=2402;var _p=3200,xp=3201;var yp=0,vp=1,sn="",Ue="srgb",_s="srgb-linear",go="linear",le="srgb";var Oi=7680;var ch=519,Mp=512,wp=513,bp=514,xu=515,Sp=516,Ep=517,Tp=518,Ap=519,lh=35044;var hh="300 es",Fn=2e3,$r=2001,Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uh=1234567,Hs=Math.PI/180,Ys=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Xc(n,t){return(n%t+t)%t}function Rp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Cp(n,t,e){return n!==t?(e-n)/(t-n):0}function Vs(n,t,e){return(1-e)*n+e*t}function Ip(n,t,e,i){return Vs(n,t,1-Math.exp(-e*i))}function Pp(n,t=1){return t-Math.abs(Xc(n,t*2)-t)}function Lp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Dp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Up(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Np(n,t){return n+Math.random()*(t-n)}function Fp(n){return n*(.5-Math.random())}function Op(n){n!==void 0&&(uh=n);let t=uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(n){return n*Hs}function Bp(n){return n*Ys}function zp(n){return(n&n-1)===0&&n!==0}function Hp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ke(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ys={DEG2RAD:Hs,RAD2DEG:Ys,generateUUID:xs,clamp:Ne,euclideanModulo:Xc,mapLinear:Rp,inverseLerp:Cp,lerp:Vs,damp:Ip,pingpong:Pp,smoothstep:Lp,smootherstep:Dp,randInt:Up,randFloat:Np,randFloatSpread:Fp,seededRandom:Op,degToRad:kp,radToDeg:Bp,isPowerOfTwo:zp,ceilPowerOfTwo:Hp,floorPowerOfTwo:Vp,setQuaternionFromProperEuler:Gp,normalize:ke,denormalize:Ji},Wt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],M=s[1],v=s[4],x=s[7],S=s[2],E=s[5],A=s[8];return r[0]=o*_+a*M+c*S,r[3]=o*g+a*v+c*E,r[6]=o*m+a*x+c*A,r[1]=l*_+h*M+d*S,r[4]=l*g+h*v+d*E,r[7]=l*m+h*x+d*A,r[2]=u*_+f*M+p*S,r[5]=u*g+f*v+p*E,r[8]=u*m+f*x+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new Gt;function yu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wp(){let n=jr("canvas");return n.style.display="block",n}var dh={};function ks(n){n in dh||(dh[n]=!0,console.warn(n))}function Xp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function qp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(n.r=is(n.r),n.g=is(n.g),n.b=is(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===sn?go:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function On(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fh=[.64,.33,.3,.6,.15,.06],ph=[.2126,.7152,.0722],mh=[.3127,.329],gh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[_s]:{primaries:fh,whitePoint:mh,transfer:go,toXYZ:gh,fromXYZ:_h,luminanceCoefficients:ph,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:fh,whitePoint:mh,transfer:le,toXYZ:gh,fromXYZ:_h,luminanceCoefficients:ph,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});var ki,cc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ki===void 0&&(ki=jr("canvas")),ki.width=t.width,ki.height=t.height;let i=ki.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(On(e[i]/255)*255):e[i]=On(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zp=0,us=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ta(s[o].image)):r.push(ta(s[o]))}else r=ta(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $p=0,We=class n extends Bn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gn,s=gn,r=Ve,o=_n,a=Je,c=kn,l=n.DEFAULT_ANISOTROPY,h=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=xs(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case Ws:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case Ws:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=au;We.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(f+1)/2,S=(m+1)/2,E=(h+u)/4,A=(d+_)/4,I=(p+g)/4;return v>x&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=A/i):x>S?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=I/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=A/r,s=I/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends Bn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new We(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new us(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends lc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Jr=class extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ue=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==p){let g=1-a,m=c*u+l*f+h*p+d*_,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let S=Math.sqrt(v),E=Math.atan2(S,m*M);g=Math.sin(g*E)/S,a=Math.sin(a*E)/S}let x=a*M;if(c=c*g+u*x,l=l*g+f*x,h=h*g+p*x,d=d*g+_*x,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=S,l*=S,h*=S,d*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new F,xh=new ue,wi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mr.copy(i.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),wr.subVectors(this.max,Us),Bi.subVectors(t.a,Us),zi.subVectors(t.b,Us),Hi.subVectors(t.c,Us),Zn.subVectors(zi,Bi),$n.subVectors(Hi,zi),hi.subVectors(Bi,Hi);let e=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-hi.z,hi.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,hi.z,0,-hi.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-hi.y,hi.x,0];return!na(e,Bi,zi,Hi,wr)||(e=[1,0,0,0,1,0,0,0,1],!na(e,Bi,zi,Hi,wr))?!1:(br.crossVectors(Zn,$n),e=[br.x,br.y,br.z],na(e,Bi,zi,Hi,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cn=[new F,new F,new F,new F,new F,new F,new F,new F],dn=new F,Mr=new wi,Bi=new F,zi=new F,Hi=new F,Zn=new F,$n=new F,hi=new F,Us=new F,wr=new F,br=new F,ui=new F;function na(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ui.fromArray(n,r);let a=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),c=t.dot(ui),l=e.dot(ui),h=i.dot(ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var jp=new wi,Ns=new F,ia=new F,Zs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ns,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(ia)),this.expandByPoint(Ns.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new F,sa=new F,Sr=new F,jn=new F,ra=new F,Er=new F,oa=new F,$s=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sa.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sr),a=jn.dot(this.direction),c=-jn.dot(Sr),l=jn.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sa).addScaledVector(Sr,u),f}intersectSphere(t,e){In.subVectors(t.center,this.origin);let i=In.dot(this.direction),s=In.dot(In)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,i,s,r){ra.subVectors(e,t),Er.subVectors(i,t),oa.crossVectors(ra,Er);let o=this.direction.dot(oa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let c=a*this.direction.dot(Er.crossVectors(jn,Er));if(c<0)return null;let l=a*this.direction.dot(ra.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(oa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,o,a,c,l,h,d,u,f,p,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,f,p,_,g)}set(t,e,i,s,r,o,a,c,l,h,d,u,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,_=l*d;e[0]=u+_*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,_=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,Kp)}lookAt(t,e,i){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Jn.crossVectors(i,Ze),Jn.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Jn.crossVectors(i,Ze)),Jn.normalize(),Tr.crossVectors(Ze,Jn),s[0]=Jn.x,s[4]=Tr.x,s[8]=Ze.x,s[1]=Jn.y,s[5]=Tr.y,s[9]=Ze.y,s[2]=Jn.z,s[6]=Tr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],M=i[3],v=i[7],x=i[11],S=i[15],E=s[0],A=s[4],I=s[8],w=s[12],y=s[1],P=s[5],V=s[9],H=s[13],O=s[2],W=s[6],X=s[10],L=s[14],R=s[3],N=s[7],j=s[11],K=s[15];return r[0]=o*E+a*y+c*O+l*R,r[4]=o*A+a*P+c*W+l*N,r[8]=o*I+a*V+c*X+l*j,r[12]=o*w+a*H+c*L+l*K,r[1]=h*E+d*y+u*O+f*R,r[5]=h*A+d*P+u*W+f*N,r[9]=h*I+d*V+u*X+f*j,r[13]=h*w+d*H+u*L+f*K,r[2]=p*E+_*y+g*O+m*R,r[6]=p*A+_*P+g*W+m*N,r[10]=p*I+_*V+g*X+m*j,r[14]=p*w+_*H+g*L+m*K,r[3]=M*E+v*y+x*O+S*R,r[7]=M*A+v*P+x*W+S*N,r[11]=M*I+v*V+x*X+S*j,r[15]=M*w+v*H+x*L+S*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*c*d-s*l*d-r*a*u+i*l*u+s*a*f-i*c*f)+_*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+g*(+e*l*d-e*a*f-r*o*d+i*o*f+r*a*h-i*l*h)+m*(-s*a*h-e*c*d+e*a*u+s*o*d-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],M=d*g*l-_*u*l+_*c*f-a*g*f-d*c*m+a*u*m,v=p*u*l-h*g*l-p*c*f+o*g*f+h*c*m-o*u*m,x=h*_*l-p*d*l+p*a*f-o*_*f-h*a*m+o*d*m,S=p*d*c-h*_*c-p*a*u+o*_*u+h*a*g-o*d*g,E=e*M+i*v+s*x+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=M*A,t[1]=(_*u*r-d*g*r-_*s*f+i*g*f+d*s*m-i*u*m)*A,t[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*m+i*c*m)*A,t[3]=(d*c*r-a*u*r-d*s*l+i*u*l+a*s*f-i*c*f)*A,t[4]=v*A,t[5]=(h*g*r-p*u*r+p*s*f-e*g*f-h*s*m+e*u*m)*A,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*A,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*A,t[8]=x*A,t[9]=(p*d*r-h*_*r-p*i*f+e*_*f+h*i*m-e*d*m)*A,t[10]=(o*_*r-p*a*r+p*i*l-e*_*l-o*i*m+e*a*m)*A,t[11]=(h*a*r-o*d*r-h*i*l+e*d*l+o*i*f-e*a*f)*A,t[12]=S*A,t[13]=(h*_*s-p*d*s+p*i*u-e*_*u-h*i*g+e*d*g)*A,t[14]=(p*a*s-o*_*s-p*i*c+e*_*c+o*i*g-e*a*g)*A,t[15]=(o*d*s-h*a*s+h*i*c-e*d*c-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,_=o*h,g=o*d,m=a*d,M=c*l,v=c*h,x=c*d,S=i.x,E=i.y,A=i.z;return s[0]=(1-(_+m))*S,s[1]=(f+x)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(u+m))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(p+v)*A,s[9]=(g-M)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),a=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);let l=1/r,h=1/o,d=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,e.setFromRotationMatrix(fn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Fn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,p;if(a===Fn)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===$r)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Fn){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*l,f=(i+s)*h,p,_;if(a===Fn)p=(o+r)*d,_=-2*d;else if(a===$r)p=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Vi=new F,fn=new de,Jp=new F(0,0,0),Kp=new F(1,1,1),Jn=new F,Tr=new F,Ze=new F,yh=new de,vh=new ue,Hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,Mh=new F,Gi=new ue,Pn=new de,Ar=new F,Fs=new F,tm=new F,em=new ue,wh=new F(1,0,0),bh=new F(0,1,0),Sh=new F(0,0,1),Eh={type:"added"},nm={type:"removed"},Wi={type:"childadded",child:null},aa={type:"childremoved",child:null},yn=class n extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Hn,i=new ue,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Gt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(bh,t)}rotateZ(t){return this.rotateOnAxis(Sh,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(bh,t)}translateZ(t){return this.translateOnAxis(Sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ar.copy(t):Ar.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Fs,Ar,this.up):Pn.lookAt(Ar,Fs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};yn.DEFAULT_UP=new F(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new F,Ln=new F,ca=new F,Dn=new F,Xi=new F,qi=new F,Th=new F,la=new F,ha=new F,ua=new F,da=new _e,fa=new _e,pa=new _e,xi=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pn.subVectors(s,e),Ln.subVectors(i,e),ca.subVectors(t,e);let o=pn.dot(pn),a=pn.dot(Ln),c=pn.dot(ca),l=Ln.dot(Ln),h=Ln.dot(ca),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,i),pa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(da,r.x),o.addScaledVector(fa,r.y),o.addScaledVector(pa,r.z),o}static isFrontFacing(t,e,i,s){return pn.subVectors(i,e),Ln.subVectors(t,e),pn.cross(Ln).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),pn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Xi.subVectors(s,i),qi.subVectors(r,i),la.subVectors(t,i);let c=Xi.dot(la),l=qi.dot(la);if(c<=0&&l<=0)return e.copy(i);ha.subVectors(t,s);let h=Xi.dot(ha),d=qi.dot(ha);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Xi,o);ua.subVectors(t,r);let f=Xi.dot(ua),p=qi.dot(ua);if(p>=0&&f<=p)return e.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(qi,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Th.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Th,a);let m=1/(g+_+u);return o=_*m,a=u*m,e.copy(i).addScaledVector(Xi,o).addScaledVector(qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function ma(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Xc(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ma(o,r,t+1/3),this.g=ma(o,r,t),this.b=ma(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let i=vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ne.fromWorkingColorSpace(De.copy(this),t),Math.round(Ne(De.r*255,0,255))*65536+Math.round(Ne(De.g*255,0,255))*256+Math.round(Ne(De.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(De.copy(this),e);let i=De.r,s=De.g,r=De.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Ue){ne.fromWorkingColorSpace(De.copy(this),t);let e=De.r,i=De.g,s=De.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Rr);let i=Vs(Kn.h,Rr.h,e),s=Vs(Kn.s,Rr.s,e),r=Vs(Kn.l,Rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new re;re.NAMES=vu;var im=0,ds=class extends Bn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=xs(),this.name="",this.blending=es,this.side=Ge,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Ta,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(i.blending=this.blending),this.side!==Ge&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ea&&(i.blendSrc=this.blendSrc),this.blendDst!==Ta&&(i.blendDst=this.blendDst),this.blendEquation!==_i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vn=class extends ds{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new F,Cr=new Wt,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lh,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ke(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lh&&(t.usage=this.usage),t}};var Qr=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var to=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},sm=0,nn=new de,ga=new yn,Yi=new F,$e=new wi,Os=new wi,Te=new F,ze=class n extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yu(t)?to:Qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,i){return nn.makeTranslation(t,e,i),this.applyMatrix4(nn),this}scale(t,e,i){return nn.makeScale(t,e,i),this.applyMatrix4(nn),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors($e.min,Os.min),$e.expandByPoint(Te),Te.addVectors($e.max,Os.max),$e.expandByPoint(Te)):($e.expandByPoint(Os.min),$e.expandByPoint(Os.max))}$e.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Te.fromBufferAttribute(a,l),c&&(Yi.fromBufferAttribute(t,l),Te.add(Yi)),s=Math.max(s,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new F,c[I]=new F;let l=new F,h=new F,d=new F,u=new Wt,f=new Wt,p=new Wt,_=new F,g=new F;function m(I,w,y){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,y),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),h.sub(l),d.sub(l),f.sub(u),p.sub(u);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),a[I].add(_),a[w].add(_),a[y].add(_),c[I].add(g),c[w].add(g),c[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,w=M.length;I<w;++I){let y=M[I],P=y.start,V=y.count;for(let H=P,O=P+V;H<O;H+=3)m(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new F,x=new F,S=new F,E=new F;function A(I){S.fromBufferAttribute(s,I),E.copy(S);let w=a[I];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),x.crossVectors(E,w);let P=x.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,w=M.length;I<w;++I){let y=M[I],P=y.start,V=y.count;for(let H=P,O=P+V;H<O;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new ye(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new de,di=new $s,Ir=new Zs,Rh=new F,Pr=new F,Lr=new F,Dr=new F,_a=new F,Ur=new F,Ch=new F,Nr=new F,xe=class extends yn{constructor(t=new ze,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(_a.fromBufferAttribute(d,t),o?Ur.addScaledVector(_a,h):Ur.addScaledVector(_a.sub(e),h))}e.add(Ur)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(Ir.containsPoint(di.origin)===!1&&(di.intersectSphere(Ir,Rh)===null||di.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ah.copy(r).invert(),di.copy(t.ray).applyMatrix4(Ah),!(i.boundingBox!==null&&di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,S=v;x<S;x+=3){let E=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);s=Fr(this,m,t,i,l,h,d,E,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let M=a.getX(g),v=a.getX(g+1),x=a.getX(g+2);s=Fr(this,o,t,i,l,h,d,M,v,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,S=v;x<S;x+=3){let E=x,A=x+1,I=x+2;s=Fr(this,m,t,i,l,h,d,E,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let M=g,v=g+1,x=g+2;s=Fr(this,o,t,i,l,h,d,M,v,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function rm(n,t,e,i,s,r,o,a){let c;if(t.side===Fe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ge,a),c===null)return null;Nr.copy(a),Nr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Nr);return l<e.near||l>e.far?null:{distance:l,point:Nr.clone(),object:n}}function Fr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Pr),n.getVertexPosition(c,Lr),n.getVertexPosition(l,Dr);let h=rm(n,t,e,i,Pr,Lr,Dr,Ch);if(h){let d=new F;xi.getBarycoord(Ch,Pr,Lr,Dr,d),s&&(h.uv=xi.getInterpolatedAttribute(s,a,c,l,d,new Wt)),r&&(h.uv1=xi.getInterpolatedAttribute(r,a,c,l,d,new Wt)),o&&(h.normal=xi.getInterpolatedAttribute(o,a,c,l,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};xi.getNormal(Pr,Lr,Dr,u.normal),h.face=u,h.barycoord=d}return h}var js=class n extends ze{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function p(_,g,m,M,v,x,S,E,A,I,w){let y=x/A,P=S/I,V=x/2,H=S/2,O=E/2,W=A+1,X=I+1,L=0,R=0,N=new F;for(let j=0;j<X;j++){let K=j*P-H;for(let rt=0;rt<W;rt++){let Tt=rt*y-V;N[_]=Tt*M,N[g]=K*v,N[m]=O,l.push(N.x,N.y,N.z),N[_]=0,N[g]=0,N[m]=E>0?1:-1,h.push(N.x,N.y,N.z),d.push(rt/A),d.push(1-j/I),L+=1}}for(let j=0;j<I;j++)for(let K=0;K<A;K++){let rt=u+K+W*j,Tt=u+K+W*(j+1),Z=u+(K+1)+W*(j+1),it=u+(K+1)+W*j;c.push(rt,Tt,it),c.push(Tt,Z,it),R+=6}a.addGroup(f,R,w),f+=R,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Be(n){let t={};for(let e=0;e<n.length;e++){let i=fs(n[e]);for(let s in i)t[s]=i[s]}return t}function om(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Mu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var am={clone:fs,merge:Be},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ds{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},eo=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new F,Ih=new Wt,Ph=new Wt,Ie=class extends eo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Ph),e.subVectors(Ph,Ih)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zi=-90,$i=1,uc=class extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Zi,$i,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Zi,$i,t,e);r.layers=this.layers,this.add(r);let o=new Ie(Zi,$i,t,e);o.layers=this.layers,this.add(o);let a=new Ie(Zi,$i,t,e);a.layers=this.layers,this.add(a);let c=new Ie(Zi,$i,t,e);c.layers=this.layers,this.add(c);let l=new Ie(Zi,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},no=class extends We{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:os,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dc=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new no(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:ti});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===_n&&(e.minFilter=Ve),new uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},xa=new F,hm=new F,um=new Gt,mn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xa.subVectors(i,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(xa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||um.getNormalMatrix(t),s=this.coplanarPoint(xa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new Zs,Or=new F,io=class{constructor(t=new mn,e=new mn,i=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],_=s[10],g=s[11],m=s[12],M=s[13],v=s[14],x=s[15];if(i[0].setComponents(c-r,u-l,g-f,x-m).normalize(),i[1].setComponents(c+r,u+l,g+f,x+m).normalize(),i[2].setComponents(c+o,u+h,g+p,x+M).normalize(),i[3].setComponents(c-o,u-h,g-p,x-M).normalize(),i[4].setComponents(c-a,u-d,g-_,x-v).normalize(),e===Fn)i[5].setComponents(c+a,u+d,g+_,x+v).normalize();else if(e===$r)i[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dm(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let _=d[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var so=class n extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let M=m*u-o;for(let v=0;v<l;v++){let x=v*d-r;p.push(x,-M,0),_.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let v=M+l*m,x=M+l*(m+1),S=M+1+l*(m+1),E=M+1+l*m;f.push(v,x,E),f.push(x,S,E)}this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`struct PhysicalMaterial {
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
}`,dg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,v0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,I0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,B0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:_m,alphatest_pars_fragment:xm,aomap_fragment:ym,aomap_pars_fragment:vm,batching_pars_vertex:Mm,batching_vertex:wm,begin_vertex:bm,beginnormal_vertex:Sm,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Um,color_vertex:Nm,common:Fm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:km,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Ym,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:rg,envmap_vertex:$m,fog_vertex:jm,fog_pars_vertex:Jm,fog_fragment:Km,fog_pars_fragment:Qm,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:cg,lights_phong_pars_fragment:lg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:dg,lights_fragment_maps:fg,lights_fragment_end:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:xg,map_fragment:yg,map_pars_fragment:vg,map_particle_fragment:Mg,map_particle_pars_fragment:wg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:Eg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Ig,normal_fragment_maps:Pg,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ug,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:kg,iridescence_pars_fragment:Bg,opaque_fragment:zg,packing:Hg,premultiplied_alpha_fragment:Vg,project_vertex:Gg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:$g,shadowmap_vertex:jg,shadowmask_pars_fragment:Jg,skinbase_vertex:Kg,skinning_pars_vertex:Qg,skinning_vertex:t0,skinnormal_vertex:e0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:o0,transmission_pars_fragment:a0,uv_pars_fragment:c0,uv_pars_vertex:l0,uv_vertex:h0,worldpos_vertex:u0,background_vert:d0,background_frag:f0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:_0,depth_vert:x0,depth_frag:y0,distanceRGBA_vert:v0,distanceRGBA_frag:M0,equirect_vert:w0,equirect_frag:b0,linedashed_vert:S0,linedashed_frag:E0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:I0,meshmatcap_frag:P0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:U0,meshphong_frag:N0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:k0,meshtoon_frag:B0,points_vert:z0,points_frag:H0,shadow_vert:V0,shadow_frag:G0,sprite_vert:W0,sprite_frag:X0},gt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},bn={basic:{uniforms:Be([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Be([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new re(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Be([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Be([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Be([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new re(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Be([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Be([gt.points,gt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Be([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Be([gt.common,gt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Be([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Be([gt.sprite,gt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Be([gt.common,gt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Be([gt.lights,gt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};bn.physical={uniforms:Be([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var kr={r:0,b:0,g:0},pi=new Hn,q0=new de;function Y0(n,t,e,i,s,r,o){let a=new re(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1,x=p(M);x===null?m(a,c):x&&x.isColor&&(m(x,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,v){let x=p(v);x&&(x.isCubeTexture||x.mapping===mo)?(h===void 0&&(h=new xe(new js(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:fs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(v.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(pi)),h.material.toneMapped=ne.getTransfer(x.colorSpace)!==le,(d!==x||u!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xe(new so(2,2),new rn({name:"BackgroundMaterial",uniforms:fs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(kr,Mu(n)),i.buffers.color.setClear(kr.r,kr.g,kr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:_,addToRenderList:g}}function Z0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(y,P,V,H,O){let W=!1,X=d(H,V,P);r!==X&&(r=X,l(r.object)),W=f(y,H,V,O),W&&p(y,H,V,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(y,P,V,H),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function d(y,P,V){let H=V.wireframe===!0,O=i[y.id];O===void 0&&(O={},i[y.id]=O);let W=O[P.id];W===void 0&&(W={},O[P.id]=W);let X=W[H];return X===void 0&&(X=u(c()),W[H]=X),X}function u(y){let P=[],V=[],H=[];for(let O=0;O<e;O++)P[O]=0,V[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:H,object:y,attributes:{},index:null}}function f(y,P,V,H){let O=r.attributes,W=P.attributes,X=0,L=V.getAttributes();for(let R in L)if(L[R].location>=0){let j=O[R],K=W[R];if(K===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),j===void 0||j.attribute!==K||K&&j.data!==K.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function p(y,P,V,H){let O={},W=P.attributes,X=0,L=V.getAttributes();for(let R in L)if(L[R].location>=0){let j=W[R];j===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(j=y.instanceColor));let K={};K.attribute=j,j&&j.data&&(K.data=j.data),O[R]=K,X++}r.attributes=O,r.attributesNum=X,r.index=H}function _(){let y=r.newAttributes;for(let P=0,V=y.length;P<V;P++)y[P]=0}function g(y){m(y,0)}function m(y,P){let V=r.newAttributes,H=r.enabledAttributes,O=r.attributeDivisors;V[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),O[y]!==P&&(n.vertexAttribDivisor(y,P),O[y]=P)}function M(){let y=r.newAttributes,P=r.enabledAttributes;for(let V=0,H=P.length;V<H;V++)P[V]!==y[V]&&(n.disableVertexAttribArray(V),P[V]=0)}function v(y,P,V,H,O,W,X){X===!0?n.vertexAttribIPointer(y,P,V,O,W):n.vertexAttribPointer(y,P,V,H,O,W)}function x(y,P,V,H){_();let O=H.attributes,W=V.getAttributes(),X=P.defaultAttributeValues;for(let L in W){let R=W[L];if(R.location>=0){let N=O[L];if(N===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(N=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(N=y.instanceColor)),N!==void 0){let j=N.normalized,K=N.itemSize,rt=t.get(N);if(rt===void 0)continue;let Tt=rt.buffer,Z=rt.type,it=rt.bytesPerElement,ht=Z===n.INT||Z===n.UNSIGNED_INT||N.gpuType===Bc;if(N.isInterleavedBufferAttribute){let q=N.data,at=q.stride,ft=N.offset;if(q.isInstancedInterleavedBuffer){for(let _t=0;_t<R.locationSize;_t++)m(R.location+_t,q.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _t=0;_t<R.locationSize;_t++)g(R.location+_t);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let _t=0;_t<R.locationSize;_t++)v(R.location+_t,K/R.locationSize,Z,j,at*it,(ft+K/R.locationSize*_t)*it,ht)}else{if(N.isInstancedBufferAttribute){for(let q=0;q<R.locationSize;q++)m(R.location+q,N.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let q=0;q<R.locationSize;q++)g(R.location+q);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let q=0;q<R.locationSize;q++)v(R.location+q,K/R.locationSize,Z,j,K*it,K/R.locationSize*q*it,ht)}}else if(X!==void 0){let j=X[L];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(R.location,j);break;case 3:n.vertexAttrib3fv(R.location,j);break;case 4:n.vertexAttrib4fv(R.location,j);break;default:n.vertexAttrib1fv(R.location,j)}}}}M()}function S(){I();for(let y in i){let P=i[y];for(let V in P){let H=P[V];for(let O in H)h(H[O].object),delete H[O];delete P[V]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let P=i[y.id];for(let V in P){let H=P[V];for(let O in H)h(H[O].object),delete H[O];delete P[V]}delete i[y.id]}function A(y){for(let P in i){let V=i[P];if(V[y.id]===void 0)continue;let H=V[y.id];for(let O in H)h(H[O].object),delete H[O];delete V[y.id]}}function I(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function $0(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,i,1)}function c(l,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_]*u[_];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function j0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Je&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Nn&&!I)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:E}}function J0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new mn,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let M=r?0:i,v=M*4,x=m.clippingState||null;c.value=x,x=h(p,u,v,f);for(let S=0;S!==v;++S)x[S]=e[S];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function K0(n){let t=new WeakMap;function e(o,a){return a===Ua?o.mapping=os:a===Na&&(o.mapping=as),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ua||a===Na)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new dc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var fc=class extends eo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qi=4,Lh=[.125,.215,.35,.446,.526,.582],yi=20,ya=new fc,Dh=new re,va=null,Ma=0,wa=0,ba=!1,gi=(1+Math.sqrt(5))/2,ji=1/gi,Uh=[new F(-gi,ji,0),new F(gi,ji,0),new F(-ji,0,gi),new F(ji,0,gi),new F(0,gi,-ji),new F(0,gi,ji),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ro=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){va=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(va,Ma,wa),this._renderer.xr.enabled=ba,t.scissorTest=!1,Br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),va=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:nr,format:Je,colorSpace:_s,depthBuffer:!1},s=Nh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(r)),this._blurMaterial=t_(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,i,s){let a=new Ie(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Dh),h.toneMapping=ei,h.autoClear=!1;let f=new Vn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),p=new xe(new js,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Dh),_=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let v=this._cubeSize;Br(s,M*v,m>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===os||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Br(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ya)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uh[(s-r-1)%Uh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new xe(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*yi-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):yi;g>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yi}`);let m=[],M=0;for(let A=0;A<yi;++A){let I=A/_,w=Math.exp(-I*I/2);m.push(w),A===0?M+=w:A<g&&(M+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let x=this._sizeLods[s],S=3*x*(s>v-Qi?s-v+Qi:0),E=4*(this._cubeSize-x);Br(e,S,E,3*x,2*x),c.setRenderTarget(e),c.render(d,ya)}};function Q0(n){let t=[],e=[],i=[],s=n,r=n-Qi+1+Lh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Qi?c=Lh[o-n+Qi-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,_=3,g=2,m=1,M=new Float32Array(_*p*f),v=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,I=E>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];M.set(w,_*p*E),v.set(u,g*p*E);let y=[E,E,E,E,E,E];x.set(y,m*p*E)}let S=new ze;S.setAttribute("position",new ye(M,_)),S.setAttribute("uv",new ye(v,g)),S.setAttribute("faceIndex",new ye(x,m)),t.push(S),s>Qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nh(n,t,e){let i=new zn(n,t,e);return i.texture.mapping=mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Br(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function t_(n,t,e){let i=new Float32Array(yi),s=new F(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fh(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Oh(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function e_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ua||c===Na,h=c===os||c===as;if(l||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ro(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ro(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function n_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i_(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let _=u.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let _=f[p];for(let g=0,m=_.length;g<m;g++)t.update(_[g],n.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,p=d.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){let S=M[v+0],E=M[v+1],A=M[v+2];u.push(S,E,E,A,A,S)}}else if(p!==void 0){let M=p.array;_=p.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let S=v+0,E=v+1,A=v+2;u.push(S,E,E,A,A,S)}}else return;let g=new(yu(u)?to:Qr)(u,1);g.version=_;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function s_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*o,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,i,1)}function d(u,f,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*_[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function r_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function o_(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*S*4*d),A=new Jr(E,x,S,d);A.type=Nn,A.needsUpdate=!0;let I=v*4;for(let y=0;y<d;y++){let P=g[y],V=m[y],H=M[y],O=x*S*4*y;for(let W=0;W<P.count;W++){let X=W*I;f===!0&&(s.fromBufferAttribute(P,W),E[O+X+0]=s.x,E[O+X+1]=s.y,E[O+X+2]=s.z,E[O+X+3]=0),p===!0&&(s.fromBufferAttribute(V,W),E[O+X+4]=s.x,E[O+X+5]=s.y,E[O+X+6]=s.z,E[O+X+7]=0),_===!0&&(s.fromBufferAttribute(H,W),E[O+X+8]=s.x,E[O+X+9]=s.y,E[O+X+10]=s.z,E[O+X+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new Wt(x,S)},i.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function a_(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var oo=class extends We{constructor(t,e,i,s,r,o,a,c,l,h=ns){if(h!==ns&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ns&&(i=Mi),i===void 0&&h===ls&&(i=cs),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=c!==void 0?c:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bu=new We,kh=new oo(1,1),Su=new Jr,Eu=new hc,Tu=new no,Bh=[],zh=[],Hh=new Float32Array(16),Vh=new Float32Array(9),Gh=new Float32Array(4);function vs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Se(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _o(n,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function c_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2fv(this.addr,t),Se(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;n.uniform3fv(this.addr,t),Se(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4fv(this.addr,t),Se(e,t)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;Gh.set(i),n.uniformMatrix2fv(this.addr,!1,Gh),Se(e,i)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;Vh.set(i),n.uniformMatrix3fv(this.addr,!1,Vh),Se(e,i)}}function p_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;Hh.set(i),n.uniformMatrix4fv(this.addr,!1,Hh),Se(e,i)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2iv(this.addr,t),Se(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3iv(this.addr,t),Se(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4iv(this.addr,t),Se(e,t)}}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2uiv(this.addr,t),Se(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3uiv(this.addr,t),Se(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4uiv(this.addr,t),Se(e,t)}}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kh.compareFunction=xu,r=kh):r=bu,e.setTexture2D(t||r,s)}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Eu,s)}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Tu,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Su,s)}function A_(n){switch(n){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return v_;case 36295:return M_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}function R_(n,t){n.uniform1fv(this.addr,t)}function C_(n,t){let e=vs(t,this.size,2);n.uniform2fv(this.addr,e)}function I_(n,t){let e=vs(t,this.size,3);n.uniform3fv(this.addr,e)}function P_(n,t){let e=vs(t,this.size,4);n.uniform4fv(this.addr,e)}function L_(n,t){let e=vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function D_(n,t){let e=vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function U_(n,t){let e=vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function N_(n,t){n.uniform1iv(this.addr,t)}function F_(n,t){n.uniform2iv(this.addr,t)}function O_(n,t){n.uniform3iv(this.addr,t)}function k_(n,t){n.uniform4iv(this.addr,t)}function B_(n,t){n.uniform1uiv(this.addr,t)}function z_(n,t){n.uniform2uiv(this.addr,t)}function H_(n,t){n.uniform3uiv(this.addr,t)}function V_(n,t){n.uniform4uiv(this.addr,t)}function G_(n,t,e){let i=this.cache,s=t.length,r=_o(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bu,r[o])}function W_(n,t,e){let i=this.cache,s=t.length,r=_o(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eu,r[o])}function X_(n,t,e){let i=this.cache,s=t.length,r=_o(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Tu,r[o])}function q_(n,t,e){let i=this.cache,s=t.length,r=_o(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Su,r[o])}function Y_(n){switch(n){case 5126:return R_;case 35664:return C_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return B_;case 36294:return z_;case 36295:return H_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Sa=/(\w+)(\])?(\[|\.)?/g;function Wh(n,t){n.seq.push(t),n.map[t.id]=t}function Z_(n,t,e){let i=n.name,s=i.length;for(Sa.lastIndex=0;;){let r=Sa.exec(i),o=Sa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Wh(e,l===void 0?new pc(a,n,t):new mc(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new gc(a),Wh(e,d)),e=d}}}var ss=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Xh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var $_=37297,j_=0;function J_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var qh=new Gt;function K_(n){ne._getMatrix(qh,ne.workingColorSpace,n);let t=`mat3( ${qh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case go:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+J_(n.getShaderSource(t),o)}else return s}function Q_(n,t){let e=K_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tx(n,t){let e;switch(t){case hp:e="Linear";break;case up:e="Reinhard";break;case dp:e="Cineon";break;case fp:e="ACESFilmic";break;case mp:e="AgX";break;case gp:e="Neutral";break;case pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zr=new F;function ex(){ne.getLuminanceCoefficients(zr);let n=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function ix(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Bs(n){return n!==""}function Zh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(rx,ax)}var ox=new Map;function ax(n,t){let e=qt[t];if(e===void 0){let i=ox.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(n){return n.replace(cx,lx)}function lx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function ux(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case os:case as:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function fx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case cp:t="ENVMAP_BLENDING_MIX";break;case lp:t="ENVMAP_BLENDING_ADD";break}return t}function px(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function mx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=hx(e),l=ux(e),h=dx(e),d=fx(e),u=px(e),f=nx(e),p=ix(r),_=s.createProgram(),g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(g=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?qt.tonemapping_pars_fragment:"",e.toneMapping!==ei?tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),o=_c(o),o=Zh(o,e),o=$h(o,e),a=_c(a),a=Zh(a,e),a=$h(a,e),o=jh(o),a=jh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=M+g+o,x=M+m+a,S=Xh(s,s.VERTEX_SHADER,v),E=Xh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,S),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(_).trim(),H=s.getShaderInfoLog(S).trim(),O=s.getShaderInfoLog(E).trim(),W=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,S,E);else{let L=Yh(s,S,"vertex"),R=Yh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+L+`
`+R)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||O==="")&&(X=!1);X&&(P.diagnostics={runnable:W,programLog:V,vertexShader:{log:H,prefix:g},fragmentShader:{log:O,prefix:m}})}s.deleteShader(S),s.deleteShader(E),I=new ss(s,_),w=sx(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,$_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}var gx=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yc(t),e.set(t,i)),i}},yc=class{constructor(t){this.id=gx++,this.code=t,this.usedTimes=0}};function _x(n,t,e,i,s,r,o){let a=new Kr,c=new xc,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,y,P,V,H){let O=V.fog,W=H.geometry,X=w.isMeshStandardMaterial?V.environment:null,L=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),R=L&&L.mapping===mo?L.image.height:null,N=p[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let j=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,K=j!==void 0?j.length:0,rt=0;W.morphAttributes.position!==void 0&&(rt=1),W.morphAttributes.normal!==void 0&&(rt=2),W.morphAttributes.color!==void 0&&(rt=3);let Tt,Z,it,ht;if(N){let Jt=bn[N];Tt=Jt.vertexShader,Z=Jt.fragmentShader}else Tt=w.vertexShader,Z=w.fragmentShader,c.update(w),it=c.getVertexShaderID(w),ht=c.getFragmentShaderID(w);let q=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),ft=H.isInstancedMesh===!0,_t=H.isBatchedMesh===!0,kt=!!w.map,It=!!w.matcap,Xt=!!L,D=!!w.aoMap,Qt=!!w.lightMap,Lt=!!w.bumpMap,Bt=!!w.normalMap,bt=!!w.displacementMap,At=!!w.emissiveMap,vt=!!w.metalnessMap,C=!!w.roughnessMap,b=w.anisotropy>0,z=w.clearcoat>0,tt=w.dispersion>0,et=w.iridescence>0,Q=w.sheen>0,wt=w.transmission>0,ut=b&&!!w.anisotropyMap,pt=z&&!!w.clearcoatMap,Vt=z&&!!w.clearcoatNormalMap,st=z&&!!w.clearcoatRoughnessMap,Mt=et&&!!w.iridescenceMap,Dt=et&&!!w.iridescenceThicknessMap,Ut=Q&&!!w.sheenColorMap,yt=Q&&!!w.sheenRoughnessMap,Nt=!!w.specularMap,zt=!!w.specularColorMap,Zt=!!w.specularIntensityMap,U=wt&&!!w.transmissionMap,dt=wt&&!!w.thicknessMap,J=!!w.gradientMap,nt=!!w.alphaMap,mt=w.alphaTest>0,ct=!!w.alphaHash,Ft=!!w.extensions,te=ei;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(te=n.toneMapping);let me={shaderID:N,shaderType:w.type,shaderName:w.name,vertexShader:Tt,fragmentShader:Z,defines:w.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:_t,batchingColor:_t&&H._colorsTexture!==null,instancing:ft,instancingColor:ft&&H.instanceColor!==null,instancingMorph:ft&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:_s,alphaToCoverage:!!w.alphaToCoverage,map:kt,matcap:It,envMap:Xt,envMapMode:Xt&&L.mapping,envMapCubeUVHeight:R,aoMap:D,lightMap:Qt,bumpMap:Lt,normalMap:Bt,displacementMap:u&&bt,emissiveMap:At,normalMapObjectSpace:Bt&&w.normalMapType===vp,normalMapTangentSpace:Bt&&w.normalMapType===yp,metalnessMap:vt,roughnessMap:C,anisotropy:b,anisotropyMap:ut,clearcoat:z,clearcoatMap:pt,clearcoatNormalMap:Vt,clearcoatRoughnessMap:st,dispersion:tt,iridescence:et,iridescenceMap:Mt,iridescenceThicknessMap:Dt,sheen:Q,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Nt,specularColorMap:zt,specularIntensityMap:Zt,transmission:wt,transmissionMap:U,thicknessMap:dt,gradientMap:J,opaque:w.transparent===!1&&w.blending===es&&w.alphaToCoverage===!1,alphaMap:nt,alphaTest:mt,alphaHash:ct,combine:w.combine,mapUv:kt&&_(w.map.channel),aoMapUv:D&&_(w.aoMap.channel),lightMapUv:Qt&&_(w.lightMap.channel),bumpMapUv:Lt&&_(w.bumpMap.channel),normalMapUv:Bt&&_(w.normalMap.channel),displacementMapUv:bt&&_(w.displacementMap.channel),emissiveMapUv:At&&_(w.emissiveMap.channel),metalnessMapUv:vt&&_(w.metalnessMap.channel),roughnessMapUv:C&&_(w.roughnessMap.channel),anisotropyMapUv:ut&&_(w.anisotropyMap.channel),clearcoatMapUv:pt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(w.sheenRoughnessMap.channel),specularMapUv:Nt&&_(w.specularMap.channel),specularColorMapUv:zt&&_(w.specularColorMap.channel),specularIntensityMapUv:Zt&&_(w.specularIntensityMap.channel),transmissionMapUv:U&&_(w.transmissionMap.channel),thicknessMapUv:dt&&_(w.thicknessMap.channel),alphaMapUv:nt&&_(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Bt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(kt||nt),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:at,skinning:H.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:kt&&w.map.isVideoTexture===!0&&ne.getTransfer(w.map.colorSpace)===le,decodeVideoTextureEmissive:At&&w.emissiveMap.isVideoTexture===!0&&ne.getTransfer(w.emissiveMap.colorSpace)===le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===je,flipSided:w.side===Fe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ft&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&w.extensions.multiDraw===!0||_t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function m(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(M(y,w),v(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let y=p[w.type],P;if(y){let V=bn[y];P=am.clone(V.uniforms)}else P=w.uniforms;return P}function S(w,y){let P;for(let V=0,H=h.length;V<H;V++){let O=h[V];if(O.cacheKey===y){P=O,++P.usedTimes;break}}return P===void 0&&(P=new mx(n,y,w,r),h.push(P)),P}function E(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:S,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:I}}function xx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Kh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,p,_,g){let m=n[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:_,group:g},n[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=_,m.group=g),t++,m}function a(d,u,f,p,_,g){let m=o(d,u,f,p,_,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(d,u,f,p,_,g){let m=o(d,u,f,p,_,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||yx),i.length>1&&i.sort(u||Kh),s.length>1&&s.sort(u||Kh)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function vx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Qh,n.set(i,[o])):s>=r.length?(o=new Qh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new re};break;case"SpotLight":e={position:new F,direction:new F,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function wx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var bx=0;function Sx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ex(n){let t=new Mx,e=wx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new de,o=new de;function a(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,M=0,v=0,x=0,S=0,E=0,A=0;l.sort(Sx);for(let w=0,y=l.length;w<y;w++){let P=l[w],V=P.color,H=P.intensity,O=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*H,d+=V.g*H,u+=V.b*H;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],H);A++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,R=e.get(P);R.shadowIntensity=L.intensity,R.shadowBias=L.bias,R.shadowNormalBias=L.normalBias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,i.directionalShadow[f]=R,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=P.shadow.matrix,M++}i.directional[f]=X,f++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(V).multiplyScalar(H),X.distance=O,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[_]=X;let L=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,L.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[_]=L.matrix,P.castShadow){let R=e.get(P);R.shadowIntensity=L.intensity,R.shadowBias=L.bias,R.shadowNormalBias=L.normalBias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,i.spotShadow[_]=R,i.spotShadowMap[_]=W,x++}_++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(V).multiplyScalar(H),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=X,g++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let L=P.shadow,R=e.get(P);R.shadowIntensity=L.intensity,R.shadowBias=L.bias,R.shadowNormalBias=L.normalBias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,R.shadowCameraNear=L.camera.near,R.shadowCameraFar=L.camera.far,i.pointShadow[p]=R,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=P.shadow.matrix,v++}i.point[p]=X,p++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(H),X.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[m]=X,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==f||I.pointLength!==p||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==M||I.numPointShadows!==v||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,I.directionalLength=f,I.pointLength=p,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=M,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=A,i.version=bx++)}function c(l,h){let d=0,u=0,f=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let v=l[m];if(v.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(v.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function tu(n){let t=new Ex(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Tx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new tu(n),t.set(s,[a])):r>=o.length?(a=new tu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var vc=class extends ds{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends ds{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ax=`void main() {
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
}`;function Cx(n,t,e){let i=new io,s=new Wt,r=new Wt,o=new _e,a=new vc({depthPacking:xp}),c=new Mc,l={},h=e.maxTextureSize,d={[Ge]:Fe,[Fe]:Ge,[je]:je},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Ax,fragmentShader:Rx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let m=this.type;this.render=function(E,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),V=n.state;V.setBlending(ti),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let H=m!==Un&&this.type===Un,O=m===Un&&this.type!==Un;for(let W=0,X=E.length;W<X;W++){let L=E[W],R=L.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let N=R.getFrameExtents();if(s.multiply(N),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,R.mapSize.y=r.y)),R.map===null||H===!0||O===!0){let K=this.type!==Un?{minFilter:Ke,magFilter:Ke}:{};R.map!==null&&R.map.dispose(),R.map=new zn(s.x,s.y,K),R.map.texture.name=L.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();let j=R.getViewportCount();for(let K=0;K<j;K++){let rt=R.getViewport(K);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),V.viewport(o),R.updateMatrices(L,K),i=R.getFrustum(),x(A,I,R.camera,L,this.type)}R.isPointLightShadow!==!0&&this.type===Un&&M(R,I),R.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,y,P)};function M(E,A){let I=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new zn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,I,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,I,f,_,null)}function v(E,A,I,w){let y=null,P=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=y.uuid,H=A.uuid,O=l[V];O===void 0&&(O={},l[V]=O);let W=O[H];W===void 0&&(W=y.clone(),O[H]=W,A.addEventListener("dispose",S)),y=W}if(y.visible=A.visible,y.wireframe=A.wireframe,w===Un?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=n.properties.get(y);V.light=I}return y}function x(E,A,I,w,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Un)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let H=t.update(E),O=E.material;if(Array.isArray(O)){let W=H.groups;for(let X=0,L=W.length;X<L;X++){let R=W[X],N=O[R.materialIndex];if(N&&N.visible){let j=v(E,N,w,y);E.onBeforeShadow(n,E,A,I,H,j,R),n.renderBufferDirect(I,null,H,j,E,R),E.onAfterShadow(n,E,A,I,H,j,R)}}}else if(O.visible){let W=v(E,O,w,y);E.onBeforeShadow(n,E,A,I,H,W,null),n.renderBufferDirect(I,null,H,W,E,null),E.onAfterShadow(n,E,A,I,H,W,null)}}let V=E.children;for(let H=0,O=V.length;H<O;H++)x(V[H],A,I,w,y)}function S(E){E.target.removeEventListener("dispose",S);for(let I in l){let w=l[I],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var Ix={[Aa]:Ra,[Ca]:La,[Ia]:Da,[rs]:Pa,[Ra]:Aa,[La]:Ca,[Da]:Ia,[Pa]:rs};function Px(n,t){function e(){let U=!1,dt=new _e,J=null,nt=new _e(0,0,0,0);return{setMask:function(mt){J!==mt&&!U&&(n.colorMask(mt,mt,mt,mt),J=mt)},setLocked:function(mt){U=mt},setClear:function(mt,ct,Ft,te,me){me===!0&&(mt*=te,ct*=te,Ft*=te),dt.set(mt,ct,Ft,te),nt.equals(dt)===!1&&(n.clearColor(mt,ct,Ft,te),nt.copy(dt))},reset:function(){U=!1,J=null,nt.set(-1,0,0,0)}}}function i(){let U=!1,dt=!1,J=null,nt=null,mt=null;return{setReversed:function(ct){if(dt!==ct){let Ft=t.get("EXT_clip_control");dt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let te=mt;mt=null,this.setClear(te)}dt=ct},getReversed:function(){return dt},setTest:function(ct){ct?q(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(ct){J!==ct&&!U&&(n.depthMask(ct),J=ct)},setFunc:function(ct){if(dt&&(ct=Ix[ct]),nt!==ct){switch(ct){case Aa:n.depthFunc(n.NEVER);break;case Ra:n.depthFunc(n.ALWAYS);break;case Ca:n.depthFunc(n.LESS);break;case rs:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=ct}},setLocked:function(ct){U=ct},setClear:function(ct){mt!==ct&&(dt&&(ct=1-ct),n.clearDepth(ct),mt=ct)},reset:function(){U=!1,J=null,nt=null,mt=null,dt=!1}}}function s(){let U=!1,dt=null,J=null,nt=null,mt=null,ct=null,Ft=null,te=null,me=null;return{setTest:function(Jt){U||(Jt?q(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(Jt){dt!==Jt&&!U&&(n.stencilMask(Jt),dt=Jt)},setFunc:function(Jt,Me,qe){(J!==Jt||nt!==Me||mt!==qe)&&(n.stencilFunc(Jt,Me,qe),J=Jt,nt=Me,mt=qe)},setOp:function(Jt,Me,qe){(ct!==Jt||Ft!==Me||te!==qe)&&(n.stencilOp(Jt,Me,qe),ct=Jt,Ft=Me,te=qe)},setLocked:function(Jt){U=Jt},setClear:function(Jt){me!==Jt&&(n.clearStencil(Jt),me=Jt)},reset:function(){U=!1,dt=null,J=null,nt=null,mt=null,ct=null,Ft=null,te=null,me=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,_=!1,g=null,m=null,M=null,v=null,x=null,S=null,E=null,A=new re(0,0,0),I=0,w=!1,y=null,P=null,V=null,H=null,O=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,L=0,R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(R)[1]),X=L>=1):R.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),X=L>=2);let N=null,j={},K=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),Tt=new _e().fromArray(K),Z=new _e().fromArray(rt);function it(U,dt,J,nt){let mt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(U,ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<J;Ft++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(dt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return ct}let ht={};ht[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(rs),Lt(!1),Bt(eh),q(n.CULL_FACE),D(ti);function q(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function at(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function ft(U,dt){return d[U]!==dt?(n.bindFramebuffer(U,dt),d[U]=dt,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=dt),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function _t(U,dt){let J=f,nt=!1;if(U){J=u.get(dt),J===void 0&&(J=[],u.set(dt,J));let mt=U.textures;if(J.length!==mt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Ft=mt.length;ct<Ft;ct++)J[ct]=n.COLOR_ATTACHMENT0+ct;J.length=mt.length,nt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,nt=!0);nt&&n.drawBuffers(J)}function kt(U){return p!==U?(n.useProgram(U),p=U,!0):!1}let It={[_i]:n.FUNC_ADD,[Xf]:n.FUNC_SUBTRACT,[qf]:n.FUNC_REVERSE_SUBTRACT};It[Yf]=n.MIN,It[Zf]=n.MAX;let Xt={[$f]:n.ZERO,[jf]:n.ONE,[Jf]:n.SRC_COLOR,[Ea]:n.SRC_ALPHA,[ip]:n.SRC_ALPHA_SATURATE,[ep]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[Ta]:n.ONE_MINUS_SRC_ALPHA,[np]:n.ONE_MINUS_DST_COLOR,[tp]:n.ONE_MINUS_DST_ALPHA,[sp]:n.CONSTANT_COLOR,[rp]:n.ONE_MINUS_CONSTANT_COLOR,[op]:n.CONSTANT_ALPHA,[ap]:n.ONE_MINUS_CONSTANT_ALPHA};function D(U,dt,J,nt,mt,ct,Ft,te,me,Jt){if(U===ti){_===!0&&(at(n.BLEND),_=!1);return}if(_===!1&&(q(n.BLEND),_=!0),U!==Wf){if(U!==g||Jt!==w){if((m!==_i||x!==_i)&&(n.blendEquation(n.FUNC_ADD),m=_i,x=_i),Jt)switch(U){case es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFunc(n.ONE,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,v=null,S=null,E=null,A.set(0,0,0),I=0,g=U,w=Jt}return}mt=mt||dt,ct=ct||J,Ft=Ft||nt,(dt!==m||mt!==x)&&(n.blendEquationSeparate(It[dt],It[mt]),m=dt,x=mt),(J!==M||nt!==v||ct!==S||Ft!==E)&&(n.blendFuncSeparate(Xt[J],Xt[nt],Xt[ct],Xt[Ft]),M=J,v=nt,S=ct,E=Ft),(te.equals(A)===!1||me!==I)&&(n.blendColor(te.r,te.g,te.b,me),A.copy(te),I=me),g=U,w=!1}function Qt(U,dt){U.side===je?at(n.CULL_FACE):q(n.CULL_FACE);let J=U.side===Fe;dt&&(J=!J),Lt(J),U.blending===es&&U.transparent===!1?D(ti):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let nt=U.stencilWrite;a.setTest(nt),nt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),At(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function Bt(U){U!==Hf?(q(n.CULL_FACE),U!==P&&(U===eh?n.cullFace(n.BACK):U===Vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),P=U}function bt(U){U!==V&&(X&&n.lineWidth(U),V=U)}function At(U,dt,J){U?(q(n.POLYGON_OFFSET_FILL),(H!==dt||O!==J)&&(n.polygonOffset(dt,J),H=dt,O=J)):at(n.POLYGON_OFFSET_FILL)}function vt(U){U?q(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function C(U){U===void 0&&(U=n.TEXTURE0+W-1),N!==U&&(n.activeTexture(U),N=U)}function b(U,dt,J){J===void 0&&(N===null?J=n.TEXTURE0+W-1:J=N);let nt=j[J];nt===void 0&&(nt={type:void 0,texture:void 0},j[J]=nt),(nt.type!==U||nt.texture!==dt)&&(N!==J&&(n.activeTexture(J),N=J),n.bindTexture(U,dt||ht[U]),nt.type=U,nt.texture=dt)}function z(){let U=j[N];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(U){Tt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Tt.copy(U))}function yt(U){Z.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Nt(U,dt){let J=l.get(dt);J===void 0&&(J=new WeakMap,l.set(dt,J));let nt=J.get(U);nt===void 0&&(nt=n.getUniformBlockIndex(dt,U.name),J.set(U,nt))}function zt(U,dt){let nt=l.get(dt).get(U);c.get(dt)!==nt&&(n.uniformBlockBinding(dt,nt,U.__bindingPointIndex),c.set(dt,nt))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},N=null,j={},d={},u=new WeakMap,f=[],p=null,_=!1,g=null,m=null,M=null,v=null,x=null,S=null,E=null,A=new re(0,0,0),I=0,w=!1,y=null,P=null,V=null,H=null,O=null,Tt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:at,bindFramebuffer:ft,drawBuffers:_t,useProgram:kt,setBlending:D,setMaterial:Qt,setFlipSided:Lt,setCullFace:Bt,setLineWidth:bt,setPolygonOffset:At,setScissorTest:vt,activeTexture:C,bindTexture:b,unbindTexture:z,compressedTexImage2D:tt,compressedTexImage3D:et,texImage2D:Mt,texImage3D:Dt,updateUBOMapping:Nt,uniformBlockBinding:zt,texStorage2D:Vt,texStorage3D:st,texSubImage2D:Q,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:pt,scissor:Ut,viewport:yt,reset:Zt}}function eu(n,t,e,i){let s=Lx(i);switch(e){case uu:return n*t;case fu:return n*t;case pu:return n*t*2;case mu:return n*t/s.components*s.byteLength;case Vc:return n*t/s.components*s.byteLength;case gu:return n*t*2/s.components*s.byteLength;case Gc:return n*t*2/s.components*s.byteLength;case du:return n*t*3/s.components*s.byteLength;case Je:return n*t*4/s.components*s.byteLength;case Wc:return n*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Ba:return Math.max(n,16)*Math.max(t,8)/4;case Fa:case ka:return Math.max(n,8)*Math.max(t,8)/2;case za:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zr:case ic:case sc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _u:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lx(n){switch(n){case kn:case cu:return{byteLength:1,components:1};case Xs:case lu:case nr:return{byteLength:2,components:1};case zc:case Hc:return{byteLength:2,components:4};case Mi:case Bc:case Nn:return{byteLength:4,components:1};case hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Dx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return f?new OffscreenCanvas(C,b):jr("canvas")}function _(C,b,z){let tt=1,et=vt(C);if((et.width>z||et.height>z)&&(tt=z/Math.max(et.width,et.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(tt*et.width),wt=Math.floor(tt*et.height);d===void 0&&(d=p(Q,wt));let ut=b?p(Q,wt):d;return ut.width=Q,ut.height=wt,ut.getContext("2d").drawImage(C,0,0,Q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Q+"x"+wt+")."),ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,b,z,tt,et=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=b;if(b===n.RED&&(z===n.FLOAT&&(Q=n.R32F),z===n.HALF_FLOAT&&(Q=n.R16F),z===n.UNSIGNED_BYTE&&(Q=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.R8UI),z===n.UNSIGNED_SHORT&&(Q=n.R16UI),z===n.UNSIGNED_INT&&(Q=n.R32UI),z===n.BYTE&&(Q=n.R8I),z===n.SHORT&&(Q=n.R16I),z===n.INT&&(Q=n.R32I)),b===n.RG&&(z===n.FLOAT&&(Q=n.RG32F),z===n.HALF_FLOAT&&(Q=n.RG16F),z===n.UNSIGNED_BYTE&&(Q=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),z===n.UNSIGNED_INT&&(Q=n.RG32UI),z===n.BYTE&&(Q=n.RG8I),z===n.SHORT&&(Q=n.RG16I),z===n.INT&&(Q=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),z===n.UNSIGNED_INT&&(Q=n.RGB32UI),z===n.BYTE&&(Q=n.RGB8I),z===n.SHORT&&(Q=n.RGB16I),z===n.INT&&(Q=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),z===n.BYTE&&(Q=n.RGBA8I),z===n.SHORT&&(Q=n.RGBA16I),z===n.INT&&(Q=n.RGBA32I)),b===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),b===n.RGBA){let wt=et?go:ne.getTransfer(tt);z===n.FLOAT&&(Q=n.RGBA32F),z===n.HALF_FLOAT&&(Q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Q=wt===le?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,b){let z;return C?b===null||b===Mi||b===cs?z=n.DEPTH24_STENCIL8:b===Nn?z=n.DEPTH32F_STENCIL8:b===Xs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===cs?z=n.DEPTH_COMPONENT24:b===Nn?z=n.DEPTH_COMPONENT32F:b===Xs&&(z=n.DEPTH_COMPONENT16),z}function S(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ke&&C.minFilter!==Ve?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){let b=C.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&h.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),y(b)}function I(C){let b=i.get(C);if(b.__webglInit===void 0)return;let z=C.source,tt=u.get(z);if(tt){let et=tt[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(C),Object.keys(tt).length===0&&u.delete(z)}i.remove(C)}function w(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let z=C.source,tt=u.get(z);delete tt[b.__cacheKey],o.memory.textures--}function y(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let et=0;et<b.__webglFramebuffer[tt].length;et++)n.deleteFramebuffer(b.__webglFramebuffer[tt][et]);else n.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)n.deleteFramebuffer(b.__webglFramebuffer[tt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=C.textures;for(let tt=0,et=z.length;tt<et;tt++){let Q=i.get(z[tt]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(z[tt])}i.remove(C)}let P=0;function V(){P=0}function H(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function O(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function W(C,b){let z=i.get(C);if(C.isVideoTexture&&bt(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,C,b);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function X(C,b){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Z(z,C,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function L(C,b){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Z(z,C,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function R(C,b){let z=i.get(C);if(C.version>0&&z.__version!==C.version){it(z,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let N={[vi]:n.REPEAT,[gn]:n.CLAMP_TO_EDGE,[Ws]:n.MIRRORED_REPEAT},j={[Ke]:n.NEAREST,[kc]:n.NEAREST_MIPMAP_NEAREST,[Ki]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[zs]:n.LINEAR_MIPMAP_NEAREST,[_n]:n.LINEAR_MIPMAP_LINEAR},K={[Mp]:n.NEVER,[Ap]:n.ALWAYS,[wp]:n.LESS,[xu]:n.LEQUAL,[bp]:n.EQUAL,[Tp]:n.GEQUAL,[Sp]:n.GREATER,[Ep]:n.NOTEQUAL};function rt(C,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ve||b.magFilter===zs||b.magFilter===Ki||b.magFilter===_n||b.minFilter===Ve||b.minFilter===zs||b.minFilter===Ki||b.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,N[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,N[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,N[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,j[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,K[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ke||b.minFilter!==Ki&&b.minFilter!==_n||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Tt(C,b){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));let tt=b.source,et=u.get(tt);et===void 0&&(et={},u.set(tt,et));let Q=O(b);if(Q!==C.__cacheKey){et[Q]===void 0&&(et[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[Q].usedTimes++;let wt=et[C.__cacheKey];wt!==void 0&&(et[C.__cacheKey].usedTimes--,wt.usedTimes===0&&w(b)),C.__cacheKey=Q,C.__webglTexture=et[Q].texture}return z}function Z(C,b,z){let tt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=n.TEXTURE_3D);let et=Tt(C,b),Q=b.source;e.bindTexture(tt,C.__webglTexture,n.TEXTURE0+z);let wt=i.get(Q);if(Q.version!==wt.__version||et===!0){e.activeTexture(n.TEXTURE0+z);let ut=ne.getPrimaries(ne.workingColorSpace),pt=b.colorSpace===sn?null:ne.getPrimaries(b.colorSpace),Vt=b.colorSpace===sn||ut===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let st=_(b.image,!1,s.maxTextureSize);st=At(b,st);let Mt=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type),Ut=v(b.internalFormat,Mt,Dt,b.colorSpace,b.isVideoTexture);rt(tt,b);let yt,Nt=b.mipmaps,zt=b.isVideoTexture!==!0,Zt=wt.__version===void 0||et===!0,U=Q.dataReady,dt=S(b,st);if(b.isDepthTexture)Ut=x(b.format===ls,b.type),Zt&&(zt?e.texStorage2D(n.TEXTURE_2D,1,Ut,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Ut,st.width,st.height,0,Mt,Dt,null));else if(b.isDataTexture)if(Nt.length>0){zt&&Zt&&e.texStorage2D(n.TEXTURE_2D,dt,Ut,Nt[0].width,Nt[0].height);for(let J=0,nt=Nt.length;J<nt;J++)yt=Nt[J],zt?U&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,yt.width,yt.height,Mt,Dt,yt.data):e.texImage2D(n.TEXTURE_2D,J,Ut,yt.width,yt.height,0,Mt,Dt,yt.data);b.generateMipmaps=!1}else zt?(Zt&&e.texStorage2D(n.TEXTURE_2D,dt,Ut,st.width,st.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,Mt,Dt,st.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,st.width,st.height,0,Mt,Dt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){zt&&Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,Ut,Nt[0].width,Nt[0].height,st.depth);for(let J=0,nt=Nt.length;J<nt;J++)if(yt=Nt[J],b.format!==Je)if(Mt!==null)if(zt){if(U)if(b.layerUpdates.size>0){let mt=eu(yt.width,yt.height,b.format,b.type);for(let ct of b.layerUpdates){let Ft=yt.data.subarray(ct*mt/yt.data.BYTES_PER_ELEMENT,(ct+1)*mt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,ct,yt.width,yt.height,1,Mt,Ft)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,yt.width,yt.height,st.depth,Mt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Ut,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,yt.width,yt.height,st.depth,Mt,Dt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,Ut,yt.width,yt.height,st.depth,0,Mt,Dt,yt.data)}else{zt&&Zt&&e.texStorage2D(n.TEXTURE_2D,dt,Ut,Nt[0].width,Nt[0].height);for(let J=0,nt=Nt.length;J<nt;J++)yt=Nt[J],b.format!==Je?Mt!==null?zt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?U&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,yt.width,yt.height,Mt,Dt,yt.data):e.texImage2D(n.TEXTURE_2D,J,Ut,yt.width,yt.height,0,Mt,Dt,yt.data)}else if(b.isDataArrayTexture)if(zt){if(Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,Ut,st.width,st.height,st.depth),U)if(b.layerUpdates.size>0){let J=eu(st.width,st.height,b.format,b.type);for(let nt of b.layerUpdates){let mt=st.data.subarray(nt*J/st.data.BYTES_PER_ELEMENT,(nt+1)*J/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,st.width,st.height,1,Mt,Dt,mt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Dt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,st.width,st.height,st.depth,0,Mt,Dt,st.data);else if(b.isData3DTexture)zt?(Zt&&e.texStorage3D(n.TEXTURE_3D,dt,Ut,st.width,st.height,st.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Dt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,st.width,st.height,st.depth,0,Mt,Dt,st.data);else if(b.isFramebufferTexture){if(Zt)if(zt)e.texStorage2D(n.TEXTURE_2D,dt,Ut,st.width,st.height);else{let J=st.width,nt=st.height;for(let mt=0;mt<dt;mt++)e.texImage2D(n.TEXTURE_2D,mt,Ut,J,nt,0,Mt,Dt,null),J>>=1,nt>>=1}}else if(Nt.length>0){if(zt&&Zt){let J=vt(Nt[0]);e.texStorage2D(n.TEXTURE_2D,dt,Ut,J.width,J.height)}for(let J=0,nt=Nt.length;J<nt;J++)yt=Nt[J],zt?U&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Mt,Dt,yt):e.texImage2D(n.TEXTURE_2D,J,Ut,Mt,Dt,yt);b.generateMipmaps=!1}else if(zt){if(Zt){let J=vt(st);e.texStorage2D(n.TEXTURE_2D,dt,Ut,J.width,J.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Dt,st)}else e.texImage2D(n.TEXTURE_2D,0,Ut,Mt,Dt,st);g(b)&&m(tt),wt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function it(C,b,z){if(b.image.length!==6)return;let tt=Tt(C,b),et=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let Q=i.get(et);if(et.version!==Q.__version||tt===!0){e.activeTexture(n.TEXTURE0+z);let wt=ne.getPrimaries(ne.workingColorSpace),ut=b.colorSpace===sn?null:ne.getPrimaries(b.colorSpace),pt=b.colorSpace===sn||wt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Vt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let nt=0;nt<6;nt++)!Vt&&!st?Mt[nt]=_(b.image[nt],!0,s.maxCubemapSize):Mt[nt]=st?b.image[nt].image:b.image[nt],Mt[nt]=At(b,Mt[nt]);let Dt=Mt[0],Ut=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),Nt=v(b.internalFormat,Ut,yt,b.colorSpace),zt=b.isVideoTexture!==!0,Zt=Q.__version===void 0||tt===!0,U=et.dataReady,dt=S(b,Dt);rt(n.TEXTURE_CUBE_MAP,b);let J;if(Vt){zt&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Nt,Dt.width,Dt.height);for(let nt=0;nt<6;nt++){J=Mt[nt].mipmaps;for(let mt=0;mt<J.length;mt++){let ct=J[mt];b.format!==Je?Ut!==null?zt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,0,0,ct.width,ct.height,Ut,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,Nt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,0,0,ct.width,ct.height,Ut,yt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,Nt,ct.width,ct.height,0,Ut,yt,ct.data)}}}else{if(J=b.mipmaps,zt&&Zt){J.length>0&&dt++;let nt=vt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Nt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(st){zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Mt[nt].width,Mt[nt].height,Ut,yt,Mt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Nt,Mt[nt].width,Mt[nt].height,0,Ut,yt,Mt[nt].data);for(let mt=0;mt<J.length;mt++){let Ft=J[mt].image[nt].image;zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,0,0,Ft.width,Ft.height,Ut,yt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,Nt,Ft.width,Ft.height,0,Ut,yt,Ft.data)}}else{zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,yt,Mt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Nt,Ut,yt,Mt[nt]);for(let mt=0;mt<J.length;mt++){let ct=J[mt];zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,0,0,Ut,yt,ct.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,Nt,Ut,yt,ct.image[nt])}}}g(b)&&m(n.TEXTURE_CUBE_MAP),Q.__version=et.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ht(C,b,z,tt,et,Q){let wt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),pt=v(z.internalFormat,wt,ut,z.colorSpace),Vt=i.get(b),st=i.get(z);if(st.__renderTarget=b,!Vt.__hasExternalTextures){let Mt=Math.max(1,b.width>>Q),Dt=Math.max(1,b.height>>Q);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,pt,Mt,Dt,b.depth,0,wt,ut,null):e.texImage2D(et,Q,pt,Mt,Dt,0,wt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Bt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,et,st.__webglTexture,0,Lt(b)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,et,st.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function q(C,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let tt=b.depthTexture,et=tt&&tt.isDepthTexture?tt.type:null,Q=x(b.stencilBuffer,et),wt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=Lt(b);Bt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,Q,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,C)}else{let tt=b.textures;for(let et=0;et<tt.length;et++){let Q=tt[et],wt=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),pt=v(Q.internalFormat,wt,ut,Q.colorSpace),Vt=Lt(b);z&&Bt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,pt,b.width,b.height):Bt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt,pt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,pt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let et=tt.__webglTexture,Q=Lt(b);if(b.depthTexture.format===ns)Bt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(b.depthTexture.format===ls)Bt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ft(C){let b=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",et)};tt.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=tt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");at(b.__webglFramebuffer,C)}else if(z){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=n.createRenderbuffer(),q(b.__webglDepthbuffer[tt],C,!1);else{let et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),q(b.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(C,b,z){let tt=i.get(C);b!==void 0&&ht(tt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ft(C)}function kt(C){let b=C.texture,z=i.get(C),tt=i.get(b);C.addEventListener("dispose",A);let et=C.textures,Q=C.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=b.version,o.memory.textures++),Q){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let pt=0;pt<b.mipmaps.length;pt++)z.__webglFramebuffer[ut][pt]=n.createFramebuffer()}else z.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)z.__webglFramebuffer[ut]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ut=0,pt=et.length;ut<pt;ut++){let Vt=i.get(et[ut]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Bt(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let pt=et[ut];z.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);let Vt=r.convert(pt.format,pt.colorSpace),st=r.convert(pt.type),Mt=v(pt.internalFormat,Vt,st,pt.colorSpace,C.isXRRenderTarget===!0),Dt=Lt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Mt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),q(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),rt(n.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)ht(z.__webglFramebuffer[ut][pt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,pt);else ht(z.__webglFramebuffer[ut],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,pt=et.length;ut<pt;ut++){let Vt=et[ut],st=i.get(Vt);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),rt(n.TEXTURE_2D,Vt),ht(z.__webglFramebuffer,C,Vt,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),g(Vt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,tt.__webglTexture),rt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)ht(z.__webglFramebuffer[pt],C,b,n.COLOR_ATTACHMENT0,ut,pt);else ht(z.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,ut,0);g(b)&&m(ut),e.unbindTexture()}C.depthBuffer&&ft(C)}function It(C){let b=C.textures;for(let z=0,tt=b.length;z<tt;z++){let et=b[z];if(g(et)){let Q=M(C),wt=i.get(et).__webglTexture;e.bindTexture(Q,wt),m(Q),e.unbindTexture()}}}let Xt=[],D=[];function Qt(C){if(C.samples>0){if(Bt(C)===!1){let b=C.textures,z=C.width,tt=C.height,et=n.COLOR_BUFFER_BIT,Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(C),ut=b.length>1;if(ut)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[pt]);let Vt=i.get(b[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,z,tt,0,0,z,tt,et,n.NEAREST),c===!0&&(Xt.length=0,D.length=0,Xt.push(n.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Xt.push(Q),D.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[pt]);let Vt=i.get(b[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Lt(C){return Math.min(s.maxSamples,C.samples)}function Bt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function bt(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function At(C,b){let z=C.colorSpace,tt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==_s&&z!==sn&&(ne.getTransfer(z)===le?(tt!==Je||et!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=L,this.setTextureCube=R,this.rebindTextures=_t,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Bt}function Ux(n,t){function e(i,s=sn){let r,o=ne.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return n.BYTE;if(i===lu)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===nr)return n.HALF_FLOAT;if(i===uu)return n.ALPHA;if(i===du)return n.RGB;if(i===Je)return n.RGBA;if(i===fu)return n.LUMINANCE;if(i===pu)return n.LUMINANCE_ALPHA;if(i===ns)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===mu)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===gu)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===Wc)return n.RGBA_INTEGER;if(i===Wr||i===Xr||i===qr||i===Yr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fa||i===Oa||i===ka||i===Ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===za||i===Ha||i===Va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===za||i===Ha)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Va)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===Za||i===$a||i===ja||i===Ja||i===Ka||i===Qa||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ga)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ya)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Za)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$a)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ja)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ka)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ec)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zr||i===ic||i===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_u||i===rc||i===oc||i===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wc=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new rn({vertexShader:Fx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new so(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends Bn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,_=new bc,g=e.getContextAttributes(),m=null,M=null,v=[],x=[],S=new Wt,E=null,A=new Ie;A.viewport=new _e;let I=new Ie;I.viewport=new _e;let w=[A,I],y=new wc,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=v[Z];return it===void 0&&(it=new Gs,v[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=v[Z];return it===void 0&&(it=new Gs,v[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=v[Z];return it===void 0&&(it=new Gs,v[Z]=it),it.getHandSpace()};function H(Z){let it=x.indexOf(Z.inputSource);if(it===-1)return;let ht=v[it];ht!==void 0&&(ht.update(Z.inputSource,Z.frame,l||o),ht.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<v.length;Z++){let it=x[Z];it!==null&&(x[Z]=null,v[Z].disconnect(it))}P=null,V=null,_.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,M=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new zn(f.framebufferWidth,f.framebufferHeight,{format:Je,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,ht=null,q=null;g.depth&&(q=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?ls:ns,ht=g.stencil?cs:Mi);let at={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(at),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new zn(u.textureWidth,u.textureHeight,{format:Je,type:kn,depthTexture:new oo(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Z){for(let it=0;it<Z.removed.length;it++){let ht=Z.removed[it],q=x.indexOf(ht);q>=0&&(x[q]=null,v[q].disconnect(ht))}for(let it=0;it<Z.added.length;it++){let ht=Z.added[it],q=x.indexOf(ht);if(q===-1){for(let ft=0;ft<v.length;ft++)if(ft>=x.length){x.push(ht),q=ft;break}else if(x[ft]===null){x[ft]=ht,q=ft;break}if(q===-1)break}let at=v[q];at&&at.connect(ht)}}let X=new F,L=new F;function R(Z,it,ht){X.setFromMatrixPosition(it.matrixWorld),L.setFromMatrixPosition(ht.matrixWorld);let q=X.distanceTo(L),at=it.projectionMatrix.elements,ft=ht.projectionMatrix.elements,_t=at[14]/(at[10]-1),kt=at[14]/(at[10]+1),It=(at[9]+1)/at[5],Xt=(at[9]-1)/at[5],D=(at[8]-1)/at[0],Qt=(ft[8]+1)/ft[0],Lt=_t*D,Bt=_t*Qt,bt=q/(-D+Qt),At=bt*-D;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(At),Z.translateZ(bt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),at[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let vt=_t+bt,C=kt+bt,b=Lt-At,z=Bt+(q-At),tt=It*kt/C*vt,et=Xt*kt/C*vt;Z.projectionMatrix.makePerspective(b,z,tt,et,vt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function N(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,ht=Z.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),y.near=I.near=A.near=it,y.far=I.far=A.far=ht,(P!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,V=y.far),A.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,y.layers.mask=A.layers.mask|I.layers.mask;let q=Z.parent,at=y.cameras;N(y,q);for(let ft=0;ft<at.length;ft++)N(at[ft],q);at.length===2?R(y,A,I):y.projectionMatrix.copy(A.projectionMatrix),j(Z,y,q)};function j(Z,it,ht){ht===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(ht.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ys*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let K=null;function rt(Z,it){if(h=it.getViewerPose(l||o),p=it,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let q=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,q=!0);for(let ft=0;ft<ht.length;ft++){let _t=ht[ft],kt=null;if(f!==null)kt=f.getViewport(_t);else{let Xt=d.getViewSubImage(u,_t);kt=Xt.viewport,ft===0&&(t.setRenderTargetTextures(M,Xt.colorTexture,u.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(M))}let It=w[ft];It===void 0&&(It=new Ie,It.layers.enable(ft),It.viewport=new _e,w[ft]=It),It.matrix.fromArray(_t.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(_t.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(kt.x,kt.y,kt.width,kt.height),ft===0&&(y.matrix.copy(It.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),q===!0&&y.cameras.push(It)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let ft=d.getDepthInformation(ht[0]);ft&&ft.isValid&&ft.texture&&_.init(t,ft,s.renderState)}}for(let ht=0;ht<v.length;ht++){let q=x[ht],at=v[ht];q!==null&&at!==void 0&&at.update(q,it,l||o)}K&&K(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let Tt=new wu;Tt.setAnimationLoop(rt),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},mi=new Hn,kx=new de;function Bx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Mu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Fe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Fe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),v=M.envMap,x=M.envMapRotation;v&&(g.envMap.value=v,mi.copy(x),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),g.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(mi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zx(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let x=v.program;i.uniformBlockBinding(M,x)}function l(M,v){let x=s[M.id];x===void 0&&(p(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(M,S);let E=t.render.frame;r[M.id]!==E&&(u(M),r[M.id]=E)}function h(M){let v=d();M.__bindingPointIndex=v;let x=n.createBuffer(),S=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],x=M.uniforms,S=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,A=x.length;E<A;E++){let I=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,y=I.length;w<y;w++){let P=I[w];if(f(P,E,w,S)===!0){let V=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],O=0;for(let W=0;W<H.length;W++){let X=H[W],L=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,V+O,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,O),O+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,x,S){let E=M.value,A=v+"_"+x;if(S[A]===void 0)return typeof E=="number"||typeof E=="boolean"?S[A]=E:S[A]=E.clone(),!0;{let I=S[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return S[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function p(M){let v=M.uniforms,x=0,S=16;for(let A=0,I=v.length;A<I;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,P=w.length;y<P;y++){let V=w[y],H=Array.isArray(V.value)?V.value:[V.value];for(let O=0,W=H.length;O<W;O++){let X=H[O],L=_(X),R=x%S,N=R%L.boundary,j=R+N;x+=N,j!==0&&S-j<L.storage&&(x+=S-j),V.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=L.storage}}}let E=x%S;return E>0&&(x+=S-E),M.__size=x,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var ao=class{constructor(t={}){let{canvas:e=Wp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=ei,this.toneMappingExposure=1;let x=this,S=!1,E=0,A=0,I=null,w=-1,y=null,P=new _e,V=new _e,H=null,O=new re(0),W=0,X=e.width,L=e.height,R=1,N=null,j=null,K=new _e(0,0,X,L),rt=new _e(0,0,X,L),Tt=!1,Z=new io,it=!1,ht=!1,q=new de,at=new de,ft=new F,_t=new _e,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Xt(){return I===null?R:1}let D=i;function Qt(T,k){return e.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${er}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){let k="webgl2";if(D=Qt(k,T),D===null)throw Qt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Lt,Bt,bt,At,vt,C,b,z,tt,et,Q,wt,ut,pt,Vt,st,Mt,Dt,Ut,yt,Nt,zt,Zt,U;function dt(){Lt=new n_(D),Lt.init(),zt=new Ux(D,Lt),Bt=new j0(D,Lt,t,zt),bt=new Px(D,Lt),Bt.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),At=new r_(D),vt=new xx,C=new Dx(D,Lt,bt,vt,Bt,zt,At),b=new K0(x),z=new e_(x),tt=new dm(D),Zt=new Z0(D,tt),et=new i_(D,tt,At,Zt),Q=new a_(D,et,tt,At),Ut=new o_(D,Bt,C),st=new J0(vt),wt=new _x(x,b,z,Lt,Bt,Zt,st),ut=new Bx(x,vt),pt=new vx,Vt=new Tx(Lt),Dt=new Y0(x,b,z,bt,Q,f,c),Mt=new Cx(x,Q,Bt),U=new zx(D,At,Bt,bt),yt=new $0(D,Lt,At),Nt=new s_(D,Lt,At),At.programs=wt.programs,x.capabilities=Bt,x.extensions=Lt,x.properties=vt,x.renderLists=pt,x.shadowMap=Mt,x.state=bt,x.info=At}dt();let J=new Sc(x,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(T){T!==void 0&&(R=T,this.setSize(X,L,!1))},this.getSize=function(T){return T.set(X,L)},this.setSize=function(T,k,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,L=k,e.width=Math.floor(T*R),e.height=Math.floor(k*R),$===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(X*R,L*R).floor()},this.setDrawingBufferSize=function(T,k,$){X=T,L=k,R=$,e.width=Math.floor(T*$),e.height=Math.floor(k*$),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,k,$,Y){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,k,$,Y),bt.viewport(P.copy(K).multiplyScalar(R).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,k,$,Y){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,k,$,Y),bt.scissor(V.copy(rt).multiplyScalar(R).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(T){bt.setScissorTest(Tt=T)},this.setOpaqueSort=function(T){N=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(T=!0,k=!0,$=!0){let Y=0;if(T){let B=!1;if(I!==null){let lt=I.texture.format;B=lt===Wc||lt===Gc||lt===Vc}if(B){let lt=I.texture.type,xt=lt===kn||lt===Mi||lt===Xs||lt===cs||lt===zc||lt===Hc,Rt=Dt.getClearColor(),Ct=Dt.getClearAlpha(),Ot=Rt.r,Ht=Rt.g,St=Rt.b;xt?(p[0]=Ot,p[1]=Ht,p[2]=St,p[3]=Ct,D.clearBufferuiv(D.COLOR,0,p)):(_[0]=Ot,_[1]=Ht,_[2]=St,_[3]=Ct,D.clearBufferiv(D.COLOR,0,_))}else Y|=D.COLOR_BUFFER_BIT}k&&(Y|=D.DEPTH_BUFFER_BIT),$&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),pt.dispose(),Vt.dispose(),vt.dispose(),b.dispose(),z.dispose(),Q.dispose(),Zt.dispose(),U.dispose(),wt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ui),J.removeEventListener("sessionend",Ni),an.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=At.autoReset,k=Mt.enabled,$=Mt.autoUpdate,Y=Mt.needsUpdate,B=Mt.type;dt(),At.autoReset=T,Mt.enabled=k,Mt.autoUpdate=$,Mt.needsUpdate=Y,Mt.type=B}function ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){let k=T.target;k.removeEventListener("dispose",Ft),te(k)}function te(T){me(T),vt.remove(T)}function me(T){let k=vt.get(T).programs;k!==void 0&&(k.forEach(function($){wt.releaseProgram($)}),T.isShaderMaterial&&wt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,$,Y,B,lt){k===null&&(k=kt);let xt=B.isMesh&&B.matrixWorld.determinant()<0,Rt=ci(T,k,$,Y,B);bt.setMaterial(Y,xt);let Ct=$.index,Ot=1;if(Y.wireframe===!0){if(Ct=et.getWireframeAttribute($),Ct===void 0)return;Ot=2}let Ht=$.drawRange,St=$.attributes.position,Yt=Ht.start*Ot,oe=(Ht.start+Ht.count)*Ot;lt!==null&&(Yt=Math.max(Yt,lt.start*Ot),oe=Math.min(oe,(lt.start+lt.count)*Ot)),Ct!==null?(Yt=Math.max(Yt,0),oe=Math.min(oe,Ct.count)):St!=null&&(Yt=Math.max(Yt,0),oe=Math.min(oe,St.count));let ce=oe-Yt;if(ce<0||ce===1/0)return;Zt.setup(B,Y,Rt,$,Ct);let Re,ee=yt;if(Ct!==null&&(Re=tt.get(Ct),ee=Nt,ee.setIndex(Re)),B.isMesh)Y.wireframe===!0?(bt.setLineWidth(Y.wireframeLinewidth*Xt()),ee.setMode(D.LINES)):ee.setMode(D.TRIANGLES);else if(B.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),bt.setLineWidth(Pt*Xt()),B.isLineSegments?ee.setMode(D.LINES):B.isLineLoop?ee.setMode(D.LINE_LOOP):ee.setMode(D.LINE_STRIP)}else B.isPoints?ee.setMode(D.POINTS):B.isSprite&&ee.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ee.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))ee.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Pt=B._multiDrawStarts,ln=B._multiDrawCounts,ie=B._multiDrawCount,Ye=Ct?tt.get(Ct).bytesPerElement:1,wn=vt.get(Y).currentProgram.getUniforms();for(let we=0;we<ie;we++)wn.setValue(D,"_gl_DrawID",we),ee.render(Pt[we]/Ye,ln[we])}else if(B.isInstancedMesh)ee.renderInstances(Yt,ce,B.count);else if($.isInstancedBufferGeometry){let Pt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ln=Math.min($.instanceCount,Pt);ee.renderInstances(Yt,ce,ln)}else ee.render(Yt,ce)};function Jt(T,k,$){T.transparent===!0&&T.side===je&&T.forceSinglePass===!1?(T.side=Fe,T.needsUpdate=!0,ai(T,k,$),T.side=Ge,T.needsUpdate=!0,ai(T,k,$),T.side=je):ai(T,k,$)}this.compile=function(T,k,$=null){$===null&&($=T),m=Vt.get($),m.init(k),v.push(m),$.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==$&&T.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let Y=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let lt=B.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){let Rt=lt[xt];Jt(Rt,$,B),Y.add(Rt)}else Jt(lt,$,B),Y.add(lt)}),v.pop(),m=null,Y},this.compileAsync=function(T,k,$=null){let Y=this.compile(T,k,$);return new Promise(B=>{function lt(){if(Y.forEach(function(xt){vt.get(xt).currentProgram.isReady()&&Y.delete(xt)}),Y.size===0){B(T);return}setTimeout(lt,10)}Lt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Me=null;function qe(T){Me&&Me(T)}function Ui(){an.stop()}function Ni(){an.start()}let an=new wu;an.setAnimationLoop(qe),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(T){Me=T,J.setAnimationLoop(T),T===null?an.stop():an.start()},J.addEventListener("sessionstart",Ui),J.addEventListener("sessionend",Ni),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(k),k=J.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,k,I),m=Vt.get(T,v.length),m.init(k),v.push(m),at.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(at),ht=this.localClippingEnabled,it=st.init(this.clippingPlanes,ht),g=pt.get(T,M.length),g.init(),M.push(g),J.enabled===!0&&J.isPresenting===!0){let lt=x.xr.getDepthSensingMesh();lt!==null&&Is(lt,k,-1/0,x.sortObjects)}Is(T,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(N,j),It=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,It&&Dt.addToRenderList(g,T),this.info.render.frame++,it===!0&&st.beginShadows();let $=m.state.shadowsArray;Mt.render($,T,k),it===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,B=g.transmissive;if(m.setupLights(),k.isArrayCamera){let lt=k.cameras;if(B.length>0)for(let xt=0,Rt=lt.length;xt<Rt;xt++){let Ct=lt[xt];An(Y,B,T,Ct)}It&&Dt.render(T);for(let xt=0,Rt=lt.length;xt<Rt;xt++){let Ct=lt[xt];vr(g,T,Ct,Ct.viewport)}}else B.length>0&&An(Y,B,T,k),It&&Dt.render(T),vr(g,T,k);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(x,T,k),Zt.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],it===!0&&st.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Is(T,k,$,Y){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){Y&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(at);let xt=Q.update(T),Rt=T.material;Rt.visible&&g.push(T,xt,Rt,$,_t.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){let xt=Q.update(T),Rt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),_t.copy(xt.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(at)),Array.isArray(Rt)){let Ct=xt.groups;for(let Ot=0,Ht=Ct.length;Ot<Ht;Ot++){let St=Ct[Ot],Yt=Rt[St.materialIndex];Yt&&Yt.visible&&g.push(T,xt,Yt,$,_t.z,St)}}else Rt.visible&&g.push(T,xt,Rt,$,_t.z,null)}}let lt=T.children;for(let xt=0,Rt=lt.length;xt<Rt;xt++)Is(lt[xt],k,$,Y)}function vr(T,k,$,Y){let B=T.opaque,lt=T.transmissive,xt=T.transparent;m.setupLightsView($),it===!0&&st.setGlobalState(x.clippingPlanes,$),Y&&bt.viewport(P.copy(Y)),B.length>0&&cn(B,k,$),lt.length>0&&cn(lt,k,$),xt.length>0&&cn(xt,k,$),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function An(T,k,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new zn(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?nr:kn,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let lt=m.state.transmissionRenderTarget[Y.id],xt=Y.viewport||P;lt.setSize(xt.z,xt.w);let Rt=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(O),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),It&&Dt.render($);let Ct=x.toneMapping;x.toneMapping=ei;let Ot=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),it===!0&&st.setGlobalState(x.clippingPlanes,Y),cn(T,$,Y),C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let St=0,Yt=k.length;St<Yt;St++){let oe=k[St],ce=oe.object,Re=oe.geometry,ee=oe.material,Pt=oe.group;if(ee.side===je&&ce.layers.test(Y.layers)){let ln=ee.side;ee.side=Fe,ee.needsUpdate=!0,Zo(ce,$,Y,Re,ee,Pt),ee.side=ln,ee.needsUpdate=!0,Ht=!0}}Ht===!0&&(C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt))}x.setRenderTarget(Rt),x.setClearColor(O,W),Ot!==void 0&&(Y.viewport=Ot),x.toneMapping=Ct}function cn(T,k,$){let Y=k.isScene===!0?k.overrideMaterial:null;for(let B=0,lt=T.length;B<lt;B++){let xt=T[B],Rt=xt.object,Ct=xt.geometry,Ot=Y===null?xt.material:Y,Ht=xt.group;Rt.layers.test($.layers)&&Zo(Rt,k,$,Ct,Ot,Ht)}}function Zo(T,k,$,Y,B,lt){T.onBeforeRender(x,k,$,Y,B,lt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(x,k,$,Y,T,lt),B.transparent===!0&&B.side===je&&B.forceSinglePass===!1?(B.side=Fe,B.needsUpdate=!0,x.renderBufferDirect($,k,Y,B,T,lt),B.side=Ge,B.needsUpdate=!0,x.renderBufferDirect($,k,Y,B,T,lt),B.side=je):x.renderBufferDirect($,k,Y,B,T,lt),T.onAfterRender(x,k,$,Y,B,lt)}function ai(T,k,$){k.isScene!==!0&&(k=kt);let Y=vt.get(T),B=m.state.lights,lt=m.state.shadowsArray,xt=B.state.version,Rt=wt.getParameters(T,B.state,lt,k,$),Ct=wt.getProgramCacheKey(Rt),Ot=Y.programs;Y.environment=T.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(T.isMeshStandardMaterial?z:b).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",Ft),Ot=new Map,Y.programs=Ot);let Ht=Ot.get(Ct);if(Ht!==void 0){if(Y.currentProgram===Ht&&Y.lightsStateVersion===xt)return Ps(T,Rt),Ht}else Rt.uniforms=wt.getUniforms(T),T.onBeforeCompile(Rt,x),Ht=wt.acquireProgram(Rt,Ct),Ot.set(Ct,Ht),Y.uniforms=Rt.uniforms;let St=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=st.uniform),Ps(T,Rt),Y.needsLights=Ls(T),Y.lightsStateVersion=xt,Y.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.lightProbe.value=B.state.probe,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.directionalShadowMap.value=B.state.directionalShadowMap,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotShadowMap.value=B.state.spotShadowMap,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMap.value=B.state.pointShadowMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Ht,Y.uniformsList=null,Ht}function Fi(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=ss.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ps(T,k){let $=vt.get(T);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function ci(T,k,$,Y,B){k.isScene!==!0&&(k=kt),C.resetTextureUnits();let lt=k.fog,xt=Y.isMeshStandardMaterial?k.environment:null,Rt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:_s,Ct=(Y.isMeshStandardMaterial?z:b).get(Y.envMap||xt),Ot=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ht=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),St=!!$.morphAttributes.position,Yt=!!$.morphAttributes.normal,oe=!!$.morphAttributes.color,ce=ei;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ce=x.toneMapping);let Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ee=Re!==void 0?Re.length:0,Pt=vt.get(Y),ln=m.state.lights;if(it===!0&&(ht===!0||T!==y)){let Pe=T===y&&Y.id===w;st.setState(Y,T,Pe)}let ie=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ln.state.version||Pt.outputColorSpace!==Rt||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==Ct||Y.fog===!0&&Pt.fog!==lt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==Ot||Pt.vertexTangents!==Ht||Pt.morphTargets!==St||Pt.morphNormals!==Yt||Pt.morphColors!==oe||Pt.toneMapping!==ce||Pt.morphTargetsCount!==ee)&&(ie=!0):(ie=!0,Pt.__version=Y.version);let Ye=Pt.currentProgram;ie===!0&&(Ye=ai(Y,k,B));let wn=!1,we=!1,hn=!1,se=Ye.getUniforms(),He=Pt.uniforms;if(bt.useProgram(Ye.program)&&(wn=!0,we=!0,hn=!0),Y.id!==w&&(w=Y.id,we=!0),wn||y!==T){bt.buffers.depth.getReversed()?(q.copy(T.projectionMatrix),qp(q),Yp(q),se.setValue(D,"projectionMatrix",q)):se.setValue(D,"projectionMatrix",T.projectionMatrix),se.setValue(D,"viewMatrix",T.matrixWorldInverse);let un=se.map.cameraPosition;un!==void 0&&un.setValue(D,ft.setFromMatrixPosition(T.matrixWorld)),Bt.logarithmicDepthBuffer&&se.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&se.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,we=!0,hn=!0)}if(B.isSkinnedMesh){se.setOptional(D,B,"bindMatrix"),se.setOptional(D,B,"bindMatrixInverse");let Pe=B.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),se.setValue(D,"boneTexture",Pe.boneTexture,C))}B.isBatchedMesh&&(se.setOptional(D,B,"batchingTexture"),se.setValue(D,"batchingTexture",B._matricesTexture,C),se.setOptional(D,B,"batchingIdTexture"),se.setValue(D,"batchingIdTexture",B._indirectTexture,C),se.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&se.setValue(D,"batchingColorTexture",B._colorsTexture,C));let Rn=$.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Ut.update(B,$,Ye),(we||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,se.setValue(D,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(He.envMap.value=Ct,He.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(He.envMapIntensity.value=k.environmentIntensity),we&&(se.setValue(D,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&li(He,hn),lt&&Y.fog===!0&&ut.refreshFogUniforms(He,lt),ut.refreshMaterialUniforms(He,Y,R,L,m.state.transmissionRenderTarget[T.id]),ss.upload(D,Fi(Pt),He,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ss.upload(D,Fi(Pt),He,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&se.setValue(D,"center",B.center),se.setValue(D,"modelViewMatrix",B.modelViewMatrix),se.setValue(D,"normalMatrix",B.normalMatrix),se.setValue(D,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Pe=Y.uniformsGroups;for(let un=0,Ce=Pe.length;un<Ce;un++){let Ds=Pe[un];U.update(Ds,Ye),U.bind(Ds,Ye)}}return Ye}function li(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Ls(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,k,$){vt.get(T.texture).__webglTexture=k,vt.get(T.depthTexture).__webglTexture=$;let Y=vt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||Lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){let $=vt.get(T);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,$=0){I=T,E=k,A=$;let Y=!0,B=null,lt=!1,xt=!1;if(T){let Ct=vt.get(T);if(Ct.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Ct.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ct.__hasExternalTextures)C.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let St=T.depthTexture;if(Ct.__boundDepthTexture!==St){if(St!==null&&vt.has(St)&&(T.width!==St.image.width||T.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(xt=!0);let Ht=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?B=Ht[k][$]:B=Ht[k],lt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?B=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[$]:B=Ht,P.copy(T.viewport),V.copy(T.scissor),H=T.scissorTest}else P.copy(K).multiplyScalar(R).floor(),V.copy(rt).multiplyScalar(R).floor(),H=Tt;if(bt.bindFramebuffer(D.FRAMEBUFFER,B)&&Y&&bt.drawBuffers(T,B),bt.viewport(P),bt.scissor(V),bt.setScissorTest(H),lt){let Ct=vt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ct.__webglTexture,$)}else if(xt){let Ct=vt.get(T.texture),Ot=k||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.__webglTexture,$||0,Ot)}w=-1},this.readRenderTargetPixels=function(T,k,$,Y,B,lt,xt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){bt.bindFramebuffer(D.FRAMEBUFFER,Rt);try{let Ct=T.texture,Ot=Ct.format,Ht=Ct.type;if(!Bt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Y&&$>=0&&$<=T.height-B&&D.readPixels(k,$,Y,B,zt.convert(Ot),zt.convert(Ht),lt)}finally{let Ct=I!==null?vt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,k,$,Y,B,lt,xt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){let Ct=T.texture,Ot=Ct.format,Ht=Ct.type;if(!Bt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-Y&&$>=0&&$<=T.height-B){bt.bindFramebuffer(D.FRAMEBUFFER,Rt);let St=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),D.readPixels(k,$,Y,B,zt.convert(Ot),zt.convert(Ht),0);let Yt=I!==null?vt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Yt);let oe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xp(D,oe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(St),D.deleteSync(oe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,$=0){T.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-$),B=Math.floor(T.image.width*Y),lt=Math.floor(T.image.height*Y),xt=k!==null?k.x:0,Rt=k!==null?k.y:0;C.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,xt,Rt,B,lt),bt.unbindTexture()},this.copyTextureToTexture=function(T,k,$=null,Y=null,B=0){T.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],k=arguments[2],B=arguments[3]||0,$=null);let lt,xt,Rt,Ct,Ot,Ht,St,Yt,oe,ce=T.isCompressedTexture?T.mipmaps[B]:T.image;$!==null?(lt=$.max.x-$.min.x,xt=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,Ct=$.min.x,Ot=$.min.y,Ht=$.isBox3?$.min.z:0):(lt=ce.width,xt=ce.height,Rt=ce.depth||1,Ct=0,Ot=0,Ht=0),Y!==null?(St=Y.x,Yt=Y.y,oe=Y.z):(St=0,Yt=0,oe=0);let Re=zt.convert(k.format),ee=zt.convert(k.type),Pt;k.isData3DTexture?(C.setTexture3D(k,0),Pt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Pt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Pt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let ln=D.getParameter(D.UNPACK_ROW_LENGTH),ie=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ye=D.getParameter(D.UNPACK_SKIP_PIXELS),wn=D.getParameter(D.UNPACK_SKIP_ROWS),we=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ce.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ct),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht);let hn=T.isDataArrayTexture||T.isData3DTexture,se=k.isDataArrayTexture||k.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let He=vt.get(T),Rn=vt.get(k),Pe=vt.get(He.__renderTarget),un=vt.get(Rn.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Pe.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Ce=0;Ce<Rt;Ce++)hn&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(T).__webglTexture,B,Ht+Ce),T.isDepthTexture?(se&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(k).__webglTexture,B,oe+Ce),D.blitFramebuffer(Ct,Ot,lt,xt,St,Yt,lt,xt,D.DEPTH_BUFFER_BIT,D.NEAREST)):se?D.copyTexSubImage3D(Pt,B,St,Yt,oe+Ce,Ct,Ot,lt,xt):D.copyTexSubImage2D(Pt,B,St,Yt,oe+Ce,Ct,Ot,lt,xt);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else se?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Pt,B,St,Yt,oe,lt,xt,Rt,Re,ee,ce.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Pt,B,St,Yt,oe,lt,xt,Rt,Re,ce.data):D.texSubImage3D(Pt,B,St,Yt,oe,lt,xt,Rt,Re,ee,ce):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,B,St,Yt,lt,xt,Re,ee,ce.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,B,St,Yt,ce.width,ce.height,Re,ce.data):D.texSubImage2D(D.TEXTURE_2D,B,St,Yt,lt,xt,Re,ee,ce);D.pixelStorei(D.UNPACK_ROW_LENGTH,ln),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ie),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,wn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,we),B===0&&k.generateMipmaps&&D.generateMipmap(Pt),bt.unbindTexture()},this.copyTextureToTexture3D=function(T,k,$=null,Y=null,B=0){return T.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],k=arguments[3],B=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,$,Y,B)},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),bt.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,bt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Gn=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ps=class extends We{constructor(t,e,i,s,r,o,a,c,l,h,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var ms=class extends We{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ec=class n extends ze{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],g=i/2,m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function M(){let x=new F,S=new F,E=0,A=(e-t)/i;for(let I=0;I<=r;I++){let w=[],y=I/r,P=y*(e-t)+t;for(let V=0;V<=s;V++){let H=V/s,O=H*c+a,W=Math.sin(O),X=Math.cos(O);S.x=P*W,S.y=-y*i+g,S.z=P*X,d.push(S.x,S.y,S.z),x.set(W,A,X).normalize(),u.push(x.x,x.y,x.z),f.push(H,1-y),w.push(p++)}_.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let y=_[w][I],P=_[w+1][I],V=_[w+1][I+1],H=_[w][I+1];(t>0||w!==0)&&(h.push(y,P,H),E+=3),(e>0||w!==r-1)&&(h.push(P,V,H),E+=3)}l.addGroup(m,E,0),m+=E}function v(x){let S=p,E=new Wt,A=new F,I=0,w=x===!0?t:e,y=x===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,g*y,0),u.push(0,y,0),f.push(.5,.5),p++;let P=p;for(let V=0;V<=s;V++){let O=V/s*c+a,W=Math.cos(O),X=Math.sin(O);A.x=w*X,A.y=g*y,A.z=w*W,d.push(A.x,A.y,A.z),u.push(0,y,0),E.x=W*.5+.5,E.y=X*.5*y+.5,f.push(E.x,E.y),p++}for(let V=0;V<s;V++){let H=S+V,O=P+V;x===!0?h.push(O,O+1,H):h.push(O+1,O,H),I+=3}l.addGroup(m,I,x===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class n extends Ec{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Au(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,u,f;if(i&&(r=qx(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let p=e;p<s;p+=e)d=n[p],u=n[p+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Js(r,o,e,a,c,f,0),o}};function Au(n,t,e,i,s){let r,o;if(s===iy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=nu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=nu(r,n[r],n[r+1],o);return o&&xo(o,o.next)&&(Qs(o),o=o.next),o}function bi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(xo(e,e.next)||pe(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Js(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Jx(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Gx(n,i,s,r):Vx(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Qs(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Wx(bi(n),t,e),Js(n,t,e,i,s,r,2)):o===2&&Xx(n,t,e,i,s,r):Js(bi(n),t,e,i,s,r,1);break}}}function Vx(n){let t=n.prev,e=n,i=n.next;if(pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ts(s,a,r,c,o,l,p.x,p.y)&&pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(pe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=a<c?a<l?a:l:c<l?c:l,p=h<d?h<u?h:u:d<u?d:u,_=a>c?a>l?a:l:c>l?c:l,g=h>d?h>u?h:u:d>u?d:u,m=Tc(f,p,t,e,i),M=Tc(_,g,t,e,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=m&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ts(a,h,c,d,l,u,v.x,v.y)&&pe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ts(a,h,c,d,l,u,x.x,x.y)&&pe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ts(a,h,c,d,l,u,v.x,v.y)&&pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ts(a,h,c,d,l,u,x.x,x.y)&&pe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!xo(s,r)&&Ru(s,i,i.next,r)&&Ks(s,r)&&Ks(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Qs(i),Qs(i.next),i=n=r),i=i.next}while(i!==n);return bi(i)}function Xx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ty(o,a)){let c=Cu(o,a);o=bi(o,o.next),c=bi(c,c.next),Js(o,t,e,i,s,r,0),Js(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function qx(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Au(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Qx(l));for(s.sort(Yx),r=0;r<s.length;r++)e=Zx(s[r],e);return e}function Yx(n,t){return n.x-t.x}function Zx(n,t){let e=$x(n,t);if(!e)return t;let i=Cu(e,n);return bi(i,i.next),bi(e,e.next)}function $x(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ts(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ks(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&jx(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function jx(n,t){return pe(n.prev,n,t.prev)<0&&pe(t.next,n,n.next)<0}function Jx(n,t,e,i){let s=n;do s.z===0&&(s.z=Tc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kx(s)}function Kx(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Tc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Qx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ts(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ty(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ey(n,t)&&(Ks(n,t)&&Ks(t,n)&&ny(n,t)&&(pe(n.prev,n,t.prev)||pe(n,t.prev,t))||xo(n,t)&&pe(n.prev,n,n.next)>0&&pe(t.prev,t,t.next)>0)}function pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function xo(n,t){return n.x===t.x&&n.y===t.y}function Ru(n,t,e,i){let s=Vr(pe(n,t,e)),r=Vr(pe(n,t,i)),o=Vr(pe(e,i,n)),a=Vr(pe(e,i,t));return!!(s!==r&&o!==a||s===0&&Hr(n,e,t)||r===0&&Hr(n,i,t)||o===0&&Hr(e,n,i)||a===0&&Hr(e,t,i))}function Hr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Vr(n){return n>0?1:n<0?-1:0}function ey(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ru(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ks(n,t){return pe(n.prev,n,n.next)<0?pe(n,t,n.next)>=0&&pe(n,n.prev,t)>=0:pe(n,t,n.prev)<0||pe(n,n.next,t)<0}function ny(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Cu(n,t){let e=new Ac(n.i,n.x,n.y),i=new Ac(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function nu(n,t,e,i){let s=new Ac(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ac(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var lo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];iu(t),su(i,t);let o=t.length;e.forEach(iu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,su(i,e[c]);let a=Hx.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function iu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function su(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ho=class n extends ze{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/s,f=new F,p=new Wt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let M=m+g,v=M,x=M+i+1,S=M+i+2,E=M+1;a.push(v,x,E),a.push(x,S,E)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var uo=class n extends ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new F,u=new F,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let M=[],v=m/i,x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let E=S/e;d.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(E+x,1-v),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let v=h[m][M+1],x=h[m][M],S=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&f.push(v,x,E),(m!==i-1||c<Math.PI)&&f.push(x,S,E)}this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends gs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=t,a=2*e-i;break;case ah:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case oh:o=t,c=2*i-e;break;case ah:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,m=-u*g+2*u*_-u*p,M=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,v=(-1-f)*g+(1.5+f)*_+.5*p,x=f*g-f*_;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+M*o[l+S]+v*o[c+S]+x*o[d+S];return r}},Cc=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Ic=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hs:e=this.InterpolantFactoryMethodDiscrete;break;case qs:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=qs;var Si=class extends vn{constructor(t,e,i){super(t,e,i)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=hs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends vn{};Pc.prototype.ValueTypeName="color";var Lc=class extends vn{};Lc.prototype.ValueTypeName="number";var Dc=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ue.slerpFlat(r,0,o,l-a,o,l,c);return r}},fo=class extends vn{InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends vn{constructor(t,e,i){super(t,e,i)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=hs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends vn{};Uc.prototype.ValueTypeName="vector";var Nc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},ry=new Nc,Fc=class{constructor(t){this.manager=t!==void 0?t:ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yc="\\[\\]\\.:\\/",oy=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",ay="[^"+Yc.replace("\\.","")+"]",cy=/((?:WC+[\/:])*)/.source.replace("WC",Zc),ly=/(WCOD+)?/.source.replace("WCOD",ay),hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),dy=new RegExp("^"+cy+ly+hy+uy+"$"),fy=["material","materials","bones","map"],Oc=class{constructor(t,e,i){let s=i||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oy,"")}static parseTrackName(t){let e=dy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Oc;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var tr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var po=class extends Bn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:er}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=er);var Iu=`
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Pu=`
uniform sampler2D uPano;
uniform mat3 uTilt;
uniform mat3 uWarp; // from the room as measured back to the room as photographed (identity unless lengths were entered)
varying vec3 vPos;
const float PI = 3.14159265358979;

void main() {
  vec3 d = uTilt * normalize(uWarp * vPos);
  float lon = atan(d.x, -d.z);
  float lat = asin(clamp(d.y, -1.0, 1.0));
  vec2 uv = vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);

  // Use gradients from whichever form of u is continuous here, so the wrap seam has no line.
  vec2 uvb = vec2(fract(uv.x + 0.5) - 0.5, uv.y);
  vec2 dx1 = dFdx(uv), dy1 = dFdy(uv), dx2 = dFdx(uvb), dy2 = dFdy(uvb);
  bool alt = (abs(dx1.x) + abs(dy1.x)) > (abs(dx2.x) + abs(dy2.x));
  vec2 gx = alt ? dx2 : dx1;
  vec2 gy = alt ? dy2 : dy1;

  gl_FragColor = vec4(textureGrad(uPano, uv, gx, gy).rgb, 1.0);
}
`;var Et=Math.PI/180,ir=Math.PI*2;function Lu(n,t,e){let i=Math.hypot(n,t,e)||1,s=Math.atan2(n,-e),r=Math.asin(Math.max(-1,Math.min(1,t/i)));return[s/ir+.5,.5-r/Math.PI]}function Mn(n,t){let e=Math.cos(t);return[e*Math.sin(n),Math.sin(t),-e*Math.cos(n)]}function ws(n){let t=Math.hypot(n[0],n[1],n[2])||1;return{yaw:Math.atan2(n[0],-n[2]),pitch:Math.asin(Math.max(-1,Math.min(1,n[1]/t)))}}function bs(n){let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function yo(n,t){let e=new Array(9);for(let i=0;i<3;i++)for(let s=0;s<3;s++)e[i*3+s]=n[i*3]*t[s]+n[i*3+1]*t[3+s]+n[i*3+2]*t[6+s];return e}function Du(n){let t=Math.cos(n),e=Math.sin(n);return[1,0,0,0,t,-e,0,e,t]}function py(n){let t=Math.cos(n),e=Math.sin(n);return[t,0,e,0,1,0,-e,0,t]}function Uu(n){let t=Math.cos(n),e=Math.sin(n);return[t,-e,0,e,t,0,0,0,1]}function vo(n=0,t=0){return yo(Uu(t*Et),Du(n*Et))}var Nu=[1,0,0,0,1,0,0,0,1];function Ae(n,t,e){return Math.min(e,Math.max(t,n))}var my=[1,0,0,0,0,1,0,-1,0];function Fu(n,t,e){let i=yo(Uu(n*Et),yo(Du(t*Et),py(e*Et)));return yo(my,i)}var Mo=class{constructor(t){this.canvas=t,this.renderer=new ao({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(724240,1),this.dprCap=2,this.view=null,this.running=!1,this.last=0,this.width=0,this.height=0,this.texture=null,this.uniforms={uPano:{value:null},uTilt:{value:new Gt},uWarp:{value:new Gt}},this.setTilt(0,0),this.onFrame=null,this.needsRender=!0,t.addEventListener("webglcontextlost",e=>e.preventDefault()),t.addEventListener("webglcontextrestored",()=>this.invalidate()),this._loop=e=>{if(!this.running)return;requestAnimationFrame(this._loop);let i=Math.min(.1,(e-this.last)/1e3||0);this.last=e,this.view&&(this.view.update(i),this.needsRender&&(this.needsRender=!1,this.view.render(this.renderer))),this.onFrame&&this.onFrame(i)}}invalidate(){this.needsRender=!0}makeMaterial(t=Ge){return new rn({vertexShader:Iu,fragmentShader:Pu,uniforms:this.uniforms,side:t})}setPano(t){this.texture&&this.texture.dispose();let e=new ms(t);e.flipY=!1,e.colorSpace=sn,e.wrapS=vi,e.wrapT=gn,e.minFilter=_n,e.magFilter=Ve,e.generateMipmaps=!0,e.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),e.needsUpdate=!0,this.texture=e,this.uniforms.uPano.value=e,this.invalidate()}setUnwarp(t=[1,0,0,1]){this.uniforms.uWarp.value.set(t[0],0,t[1],0,1,0,t[2],0,t[3]),this.invalidate()}setTilt(t,e){this.uniforms.uTilt.value.set(...vo(t,e)),this.invalidate()}setView(t){this.view&&this.view.detach&&this.view.detach(),this.view=t,t&&t.attach&&t.attach(this),this.invalidate(),this.resize()}resize(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight;if(!t||!e)return;let i=Math.min(window.devicePixelRatio||1,this.dprCap);this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.width=t,this.height=e,this.invalidate(),this.view&&this.view.resize&&this.view.resize(t,e)}start(){this.running||(this.running=!0,this.last=performance.now(),requestAnimationFrame(this._loop))}stop(){this.running=!1}};var Ou=18,ku=110,wo=class{constructor(t){this.overlay=t,this.octx=t.getContext("2d"),this.yaw=0,this.pitch=-.45,this.fov=72,this.camera=new Ie(this.fov,1,.1,100),this.camera.rotation.order="YXZ",this.scene=new Gn,this.items={lines:[],points:[]},this.crosshair=!0,this._touch(),this.onView=null,this.onTap=null,this.ptrs=new Map,this.lastDist=0,this.multi=!1,this._v=new F}attach(t){this.stage=t,this.mesh=new xe(new uo(10,48,32),t.makeMaterial(Fe)),this.scene.add(this.mesh);let e=t.canvas;e.style.touchAction="none",this._h={down:i=>this._down(i),move:i=>this._move(i),up:i=>this._up(i),wheel:i=>this._wheel(i),key:i=>this._key(i)},e.addEventListener("pointerdown",this._h.down),e.addEventListener("pointermove",this._h.move),e.addEventListener("pointerup",this._h.up),e.addEventListener("pointercancel",this._h.up),e.addEventListener("wheel",this._h.wheel,{passive:!1}),window.addEventListener("keydown",this._h.key),this._touch()}detach(){let t=this.stage.canvas;t.removeEventListener("pointerdown",this._h.down),t.removeEventListener("pointermove",this._h.move),t.removeEventListener("pointerup",this._h.up),t.removeEventListener("pointercancel",this._h.up),t.removeEventListener("wheel",this._h.wheel),window.removeEventListener("keydown",this._h.key),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.octx.clearRect(0,0,this.overlay.width,this.overlay.height)}resize(t,e){let i=Math.min(window.devicePixelRatio||1,2);this.overlay.width=Math.round(t*i),this.overlay.height=Math.round(e*i),this.octx.setTransform(i,0,0,i,0,0),this.camera.aspect=t/e,this._touch()}centerDir(){return Mn(this.yaw,this.pitch)}lookAt(t){this.yaw=Math.atan2(t[0],-t[2]),this.pitch=Math.asin(Ae(t[1],-1,1)),this._clampPitch(),this._touch(),this._notify()}setItems(t){this.items={lines:t.lines||[],points:t.points||[]},this._touch()}requestDraw(){this._touch()}rayDirAt(t,e){this._sync();let i=new F(t/this.stage.width*2-1,-(e/this.stage.height)*2+1,.5);return i.unproject(this.camera).normalize(),[i.x,i.y,i.z]}project(t){let e=this._v.set(t[0],t[1],t[2]).multiplyScalar(10).applyMatrix4(this.camera.matrixWorldInverse);return e.z>-.01?null:(e.applyMatrix4(this.camera.projectionMatrix),[(e.x*.5+.5)*this.stage.width,(-e.y*.5+.5)*this.stage.height])}_down(t){this.stage.canvas.setPointerCapture(t.pointerId),this.ptrs.set(t.pointerId,{x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,t0:performance.now(),moved:0}),this.multi=this.ptrs.size>1||this.multi,this.ptrs.size===2&&(this.lastDist=this._dist())}_move(t){let e=this.ptrs.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,s=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,e.moved=Math.max(e.moved,Math.hypot(e.x-e.x0,e.y-e.y0)),this.ptrs.size===1){let r=this.fov*Et/this.stage.height;this.yaw-=i*r,this.pitch+=s*r,this._clampPitch(),this._touch(),this._notify()}else if(this.ptrs.size===2){let r=this._dist();this.lastDist>0&&r>0&&(this.fov=Ae(this.fov/(r/this.lastDist),Ou,ku),this._touch()),this.lastDist=r}}_up(t){let e=this.ptrs.get(t.pointerId);if(this.ptrs.delete(t.pointerId),this.lastDist=0,e&&!this.multi&&e.moved<8&&performance.now()-e.t0<350&&this.onTap){let i=this.stage.canvas.getBoundingClientRect();this.onTap(e.x-i.left,e.y-i.top)}this.ptrs.size===0&&(this.multi=!1)}_wheel(t){t.preventDefault(),this.fov=Ae(this.fov*Math.exp(t.deltaY*.0012),Ou,ku),this._touch()}_key(t){let e=this.fov*Et*.08,i=t.target&&t.target.tagName||"";if(!(i==="INPUT"||i==="TEXTAREA")){if(t.key==="ArrowLeft")this.yaw-=e;else if(t.key==="ArrowRight")this.yaw+=e;else if(t.key==="ArrowUp")this.pitch+=e;else if(t.key==="ArrowDown")this.pitch-=e;else return;this._clampPitch(),this._touch(),this._notify()}}_dist(){let t=[...this.ptrs.values()];return t.length<2?0:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)}_clampPitch(){this.pitch=Ae(this.pitch,-89*Et,89*Et),this.yaw>Math.PI&&(this.yaw-=2*Math.PI),this.yaw<-Math.PI&&(this.yaw+=2*Math.PI)}_touch(){this.dirty=!0,this.stage&&this.stage.invalidate()}_notify(){this.onView&&this.onView(this.centerDir())}_sync(){this.camera.rotation.set(this.pitch,-this.yaw,0),this.camera.fov=this.fov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0)}update(){}render(t){this._sync(),t.render(this.scene,this.camera),this.dirty&&(this.dirty=!1,this._drawOverlay())}_drawOverlay(){let t=this.octx,e=this.stage.width,i=this.stage.height;t.clearRect(0,0,e,i),t.lineJoin="round",t.lineCap="round";for(let s of this.items.lines){let r=[],o=null;for(let c of s.pts){let l=c?this.project(c):null;if(!l){o=null;continue}o||(o=[],r.push(o)),o.push(l)}let a=(c,l,h)=>{t.lineWidth=c,t.strokeStyle=l,t.setLineDash(h||[]);for(let d of r)if(!(d.length<2)){t.beginPath(),t.moveTo(d[0][0],d[0][1]);for(let u=1;u<d.length;u++)t.lineTo(d[u][0],d[u][1]);t.stroke()}};a((s.width||2)+2.5,"rgba(0,0,0,0.55)",s.dash),a(s.width||2,s.color,s.dash)}t.setLineDash([]);for(let s of this.items.points){let r=this.project(s.dir);if(!r||r[0]<-30||r[0]>e+30||r[1]<-30||r[1]>i+30)continue;let o=s.selected?14:11;t.beginPath(),t.arc(r[0],r[1],o+2,0,Math.PI*2),t.fillStyle="rgba(0,0,0,0.55)",t.fill(),t.beginPath(),t.arc(r[0],r[1],o,0,Math.PI*2),t.fillStyle=s.color||"#ffc857",t.fill(),s.selected&&(t.lineWidth=2.5,t.strokeStyle="#fff",t.stroke()),s.label&&(t.fillStyle="#10130f",t.font='700 12px "Space Grotesk", system-ui, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(s.label,r[0],r[1]+.5))}if(this.crosshair){let s=e/2,r=i/2,o=(a,c)=>{t.lineWidth=a,t.strokeStyle=c,t.beginPath(),t.arc(s,r,15,0,Math.PI*2);for(let[l,h]of[[1,0],[-1,0],[0,1],[0,-1]])t.moveTo(s+l*8,r+h*8),t.lineTo(s+l*26,r+h*26);t.stroke()};o(4,"rgba(0,0,0,0.6)"),o(1.75,"#ffffff")}}};var Bu={type:"change"},jc={type:"start"},Hu={type:"end"},bo=new $s,zu=new mn,gy=Math.cos(70*ys.DEG2RAD),Ee=new F,Xe=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$c=1e-6,So=class extends po{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ti.ROTATE,MIDDLE:Ti.DOLLY,RIGHT:Ti.PAN},this.touches={ONE:Ai.ROTATE,TWO:Ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new ue,this._lastTargetPosition=new F,this._quat=new ue().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tr,this._sphericalDelta=new tr,this._scale=1,this._panOffset=new F,this._rotateStart=new Wt,this._rotateEnd=new Wt,this._rotateDelta=new Wt,this._panStart=new Wt,this._panEnd=new Wt,this._panDelta=new Wt,this._dollyStart=new Wt,this._dollyEnd=new Wt,this._dollyDelta=new Wt,this._dollyDirection=new F,this._mouse=new Wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xy.bind(this),this._onPointerDown=_y.bind(this),this._onPointerUp=yy.bind(this),this._onContextMenu=Ty.bind(this),this._onMouseWheel=wy.bind(this),this._onKeyDown=by.bind(this),this._onTouchStart=Sy.bind(this),this._onTouchMove=Ey.bind(this),this._onMouseDown=vy.bind(this),this._onMouseMove=My.bind(this),this._interceptControlDown=Ay.bind(this),this._interceptControlUp=Ry.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bu),this.update(),this.state=he.NONE}update(t=null){let e=this.object.position;Ee.copy(e).sub(this.target),Ee.applyQuaternion(this._quat),this._spherical.setFromVector3(Ee),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Xe:i>Math.PI&&(i-=Xe),s<-Math.PI?s+=Xe:s>Math.PI&&(s-=Xe),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ee.setFromSpherical(this._spherical),Ee.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ee),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ee.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ee.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bo.origin.copy(this.object.position),bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bo.direction))<gy?this.object.lookAt(this.target):(zu.setFromNormalAndCoplanarPoint(this.object.up,this.target),bo.intersectPlane(zu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$c||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$c||this._lastTargetPosition.distanceToSquared(this.target)>$c?(this.dispatchEvent(Bu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ee.setFromMatrixColumn(e,0),Ee.multiplyScalar(-t),this._panOffset.add(Ee)}_panUp(t,e){this.screenSpacePanning===!0?Ee.setFromMatrixColumn(e,1):(Ee.setFromMatrixColumn(e,0),Ee.crossVectors(this.object.up,Ee)),Ee.multiplyScalar(t),this._panOffset.add(Ee)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ee.copy(s).sub(this.target);let r=Ee.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function _y(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function xy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function yy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hu),this.state=he.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ti.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=he.DOLLY;break;case Ti.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=he.ROTATE}break;case Ti.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(jc)}function My(n){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function wy(n){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(n.preventDefault(),this.dispatchEvent(jc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Hu))}function by(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Sy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=he.TOUCH_ROTATE;break;case Ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=he.TOUCH_DOLLY_PAN;break;case Ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(jc)}function Ey(n){switch(this._trackPointer(n),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=he.NONE}}function Ty(n){this.enabled!==!1&&n.preventDefault()}function Ay(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ry(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Kc=1.5,Eo=.7,Jc=.02;function Vu(n,t=1){let e=bs(n);if(e[1]>-Jc)return null;let i=t/-e[1];return[e[0]*i,e[2]*i]}function Gu(n,t){let e=bs(n);if(e[1]>-Jc)return null;let i=bs(t),s=Math.hypot(i[0],i[2]);return i[1]<=Jc||s<1e-6?null:Math.hypot(e[0],e[2])/-e[1]*i[1]/s}function ni(n){let t=0;for(let e=0;e<n.length;e++){let[i,s]=n[e],[r,o]=n[(e+1)%n.length];t+=i*o-r*s}return t/2}function Qc(n,t){let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let[r,o]=t[i],[a,c]=t[s];o>n[1]!=c>n[1]&&n[0]<(a-r)*(n[1]-o)/(c-o)+r&&(e=!e)}return e}function Cy(n,t,e,i){let s=(l,h,d)=>(h[0]-l[0])*(d[1]-l[1])-(h[1]-l[1])*(d[0]-l[0]),r=s(n,t,e),o=s(n,t,i),a=s(e,i,n),c=s(e,i,t);return r*o<0&&a*c<0}function Iy(n){let t=n.length;for(let e=0;e<t;e++){let i=n[e],s=n[(e+1)%t];for(let r=e+1;r<t;r++){if(r===e||(r+1)%t===e||(e+1)%t===r)continue;let o=n[r],a=n[(r+1)%t];if(Cy(i,s,o,a))return!0}}return!1}function Py(n){let t="",e=n;do t=String.fromCharCode(65+e%26)+t,e=Math.floor(e/26)-1;while(e>=0);return t}function tl(n){let t=n.length,e=0,i=0;for(let a=0;a<t;a++){let c=n[a],l=n[(a+1)%t],h=Math.hypot(l[0]-c[0],l[1]-c[1]),d=Math.atan2(l[1]-c[1],l[0]-c[0]);e+=h*Math.cos(4*d),i+=h*Math.sin(4*d)}let s=Math.atan2(i,e)/4,r=[[Math.cos(s),Math.sin(s)],[-Math.sin(s),Math.cos(s)]],o=r.map(a=>{let c=1/0,l=-1/0,h=1/0,d=-1/0;for(let u=0;u<t;u++){let f=n[u],p=n[(u+1)%t],_=f[0]*a[0]+f[1]*a[1],g=p[0]*a[0]+p[1]*a[1];h=Math.min(h,_),d=Math.max(d,_);let m=Math.hypot(p[0]-f[0],p[1]-f[1]);if(m<1e-6||Math.abs((p[0]-f[0])*a[0]+(p[1]-f[1])*a[1])/m>.5)continue;let M=(_+g)/2;c=Math.min(c,M),l=Math.max(l,M)}return l-c>.3?l-c:d-h});return{axes:r,spans:o}}function Ri(n){let t=n.camH??Kc,e=n.ceilRatio??Eo,i=[],s={ok:!1,issues:i,pts:[],yFloor:-t,yCeil:e*t,height:t*(1+e),area:0,perimeter:0,edges:[]},r=n.corners||[];if(r.length<3)return i.push("Mark at least 3 floor corners."),s;let o=[];for(let l of r){let h=Vu(l,t);if(!h)return i.push("A corner is at or above the horizon. Floor corners must be below it."),s;o.push(h)}let a=[];for(let l of o){let h=a[a.length-1];(!h||Math.hypot(l[0]-h[0],l[1]-h[1])>.05)&&a.push(l)}if(a.length>1&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<=.05&&a.pop(),a.length<3)return i.push("Some corners are on top of each other. Mark at least 3 separate corners."),s;if(Iy(a))return i.push("Two walls cross each other. Mark the corners in order around the room."),s;if(Math.abs(ni(a))<.5)return i.push("The outline is almost flat. Check the corners."),s;if(!Qc([0,0],a))return i.push("The spot where the photo was taken has to be inside the outline."),s;s.warp=[1,0,0,1],s.unwarp=[1,0,0,1],s.measured=null;let c=n.measure;if(c&&(c.long>0||c.short>0)){let{axes:l,spans:h}=tl(a),d=h[0]>=h[1]?0:1,u=[1,1];if(c.long>0&&(u[d]=c.long/h[d]),c.short>0&&(u[1-d]=c.short/h[1-d]),u.every(f=>isFinite(f)&&f>.2&&f<5)){let[f,p]=l,_=[u[0]*f[0]*f[0]+u[1]*p[0]*p[0],u[0]*f[0]*f[1]+u[1]*p[0]*p[1],0,0];_[2]=_[1],_[3]=u[0]*f[1]*f[1]+u[1]*p[1]*p[1],s.warp=_,s.unwarp=[f[0]*f[0]/u[0]+p[0]*p[0]/u[1],f[0]*f[1]/u[0]+p[0]*p[1]/u[1],f[0]*f[1]/u[0]+p[0]*p[1]/u[1],f[1]*f[1]/u[0]+p[1]*p[1]/u[1]];for(let g=0;g<a.length;g++){let[m,M]=a[g];a[g]=[_[0]*m+_[1]*M,_[2]*m+_[3]*M]}s.measured={long:h[d]*u[d],short:h[1-d]*u[1-d],axes:l,longIdx:d}}else i.push("The measured lengths are too far from the room as marked. Check them in Room settings.")}return s.pts=a,s.area=Math.abs(ni(a)),s.edges=a.map((l,h)=>{let d=a[(h+1)%a.length];return{label:Py(h),a:l,b:d,length:Math.hypot(d[0]-l[0],d[1]-l[1])}}),s.perimeter=s.edges.reduce((l,h)=>l+h.length,0),s.ok=!0,s}function Wu(n,t){return t/(1+(n??Eo))}function Xu(n,t=14){if(!n.pts.length)return{floor:[],ceil:[],verticals:[]};let e=n.pts.length,i=n.unwarp||[1,0,0,1],s=(a,c,l)=>bs([i[0]*a+i[1]*l,c,i[2]*a+i[3]*l]),r=a=>{let c=[];for(let l=0;l<e;l++){let h=n.pts[l],d=n.pts[(l+1)%e];for(let u=0;u<t;u++){let f=u/t;c.push(s(h[0]+(d[0]-h[0])*f,a,h[1]+(d[1]-h[1])*f))}}return c.push(c[0]),c},o=n.pts.map(a=>{let c=[];for(let l=0;l<=10;l++){let h=l/10;c.push(s(a[0],n.yFloor+(n.yCeil-n.yFloor)*h,a[1]))}return c});return{floor:r(n.yFloor),ceil:r(n.yCeil),verticals:o}}function el(n,t,e=14,i=!1){let s=[];for(let a of n){let c=Vu(a,t);c&&s.push(c)}let r=[],o=i?s.length:s.length-1;for(let a=0;a<o;a++){let c=s[a],l=s[(a+1)%s.length];for(let h=0;h<=e;h++){let d=h/e;r.push(bs([c[0]+(l[0]-c[0])*d,-t,c[1]+(l[1]-c[1])*d]))}r.push(null)}return r}var To=class{constructor(t,e,i){this.el=t,this.layer=e,this.h=i,this.enabled=!0,this.ptrs=new Map,this.stickId=null,this.keys=new Set,this.stickVec=[0,0],this.base=document.createElement("div"),this.base.className="stick",this.knob=document.createElement("div"),this.knob.className="stick-knob",this.base.appendChild(this.knob),this.base.hidden=!0,e.appendChild(this.base),t.style.touchAction="none",this._d=s=>this.down(s),this._m=s=>this.move(s),this._u=s=>this.up(s),this._kd=s=>this.keyDown(s),this._ku=s=>this.keyUp(s),t.addEventListener("pointerdown",this._d),t.addEventListener("pointermove",this._m),t.addEventListener("pointerup",this._u),t.addEventListener("pointercancel",this._u),window.addEventListener("keydown",this._kd),window.addEventListener("keyup",this._ku)}dispose(){let t=this.el;t.removeEventListener("pointerdown",this._d),t.removeEventListener("pointermove",this._m),t.removeEventListener("pointerup",this._u),t.removeEventListener("pointercancel",this._u),window.removeEventListener("keydown",this._kd),window.removeEventListener("keyup",this._ku),this.base.remove()}setEnabled(t){this.enabled=t,t||(this.ptrs.clear(),this.stickId=null,this.base.hidden=!0,this.stickVec=[0,0],this.keys.clear())}moveVector(){let t=this.stickVec[0],e=this.stickVec[1],i=this.keys;(i.has("w")||i.has("arrowup"))&&(e+=1),(i.has("s")||i.has("arrowdown"))&&(e-=1),i.has("d")&&(t+=1),i.has("a")&&(t-=1);let s=Math.hypot(t,e);return s>1?[t/s,e/s]:[t,e]}keyTurn(){let t=0;return(this.keys.has("arrowleft")||this.keys.has("q"))&&(t-=1),(this.keys.has("arrowright")||this.keys.has("e"))&&(t+=1),t}down(t){if(!this.enabled)return;this.el.setPointerCapture(t.pointerId);let e=this.el.getBoundingClientRect(),s=t.clientX-e.left<e.width*.45&&this.stickId===null?"stick":"look",r={id:t.pointerId,role:s,x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,t0:performance.now(),moved:0};this.ptrs.set(t.pointerId,r),s==="stick"&&(this.stickId=t.pointerId,this.base.hidden=!1,this.base.style.left=t.clientX-e.left+"px",this.base.style.top=t.clientY-e.top+"px",this.knob.style.transform="translate(-50%, -50%)")}move(t){if(!this.enabled)return;let e=this.ptrs.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,s=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,e.moved=Math.max(e.moved,Math.hypot(e.x-e.x0,e.y-e.y0)),e.role==="stick"){let r=(e.x-e.x0)/52,o=(e.y-e.y0)/52,a=Math.hypot(r,o);a>1&&(r/=a,o/=a),this.stickVec=[r,-o],this.knob.style.transform=`translate(calc(-50% + ${r*52}px), calc(-50% + ${o*52}px))`}else this.h.onLook(i,s)}up(t){let e=this.ptrs.get(t.pointerId);if(e){if(this.ptrs.delete(t.pointerId),e.role==="stick")this.stickId=null,this.stickVec=[0,0],this.base.hidden=!0;else if(e.moved<10&&performance.now()-e.t0<350){let i=this.el.getBoundingClientRect();this.h.onTap(e.x-i.left,e.y-i.top)}}}keyDown(t){if(!this.enabled)return;let e=t.target&&t.target.tagName||"";e==="INPUT"||e==="TEXTAREA"||this.keys.add(t.key.toLowerCase())}keyUp(t){this.keys.delete(t.key.toLowerCase())}};var Ly=new F(0,0,1);function Dy(n,t=new ue){let e=new de().set(n[0],n[1],n[2],0,n[3],n[4],n[5],0,n[6],n[7],n[8],0,0,0,0,1);return t.setFromRotationMatrix(e)}function Uy(n,t,e,i=0,s=new ue){return Dy(Fu(n,t,e),s),s.multiply(new ue().setFromAxisAngle(Ly,-i*Et))}function Ss(n){let t=new F(0,0,-1).applyQuaternion(n);if(Math.hypot(t.x,t.z)>.35)return Math.atan2(t.x,-t.z);let e=new F(0,1,0).applyQuaternion(n),i=t.y<0?1:-1;return Math.atan2(i*e.x,-i*e.z)}var Wn=class{static supported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}constructor(){this.active=!1,this.have=!1,this.target=new ue,this.smooth=new ue,this._h=null}async start(){let t="granted",e=window.DeviceOrientationEvent;if(e&&typeof e.requestPermission=="function")try{t=await e.requestPermission()}catch{t="error"}return new Promise((i,s)=>{let r=!1,o=setTimeout(()=>{r||(r=!0,this.stop(),s(new Error(t==="denied"?"denied":"no-data")))},1800);this._h=a=>{if(a.beta==null||a.gamma==null)return;let c=screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation||0;Uy(a.alpha==null?0:a.alpha,a.beta,a.gamma,c,this.target),this.have||(this.have=!0,this.smooth.copy(this.target)),r||(r=!0,clearTimeout(o),this.active=!0,i())},window.addEventListener("deviceorientation",this._h)})}stop(){this._h&&window.removeEventListener("deviceorientation",this._h),this._h=null,this.active=!1,this.have=!1}step(t){return this.smooth.slerp(this.target,1-Math.exp(-t*30)),this.smooth}};var nl=1.35,qu=.28,Ny=new F(0,1,0);function Fy(n,t,e,i,s){let r=n[e*3]-n[t*3],o=n[e*3+2]-n[t*3+2],a=n[i*3]-n[t*3],c=n[i*3+2]-n[t*3+2];return(o*a-r*c)*s>=0?[t,e,i]:[t,i,e]}function Oy(n,t){let{pts:e,yFloor:i,yCeil:s}=n,r=e.length,o=Math.sign(ni(e))||1,a=[],c=[];for(let g=0;g<r;g++){let m=e[g],M=e[(g+1)%r],v=a.length/3;a.push(m[0],i,m[1],M[0],i,M[1],M[0],s,M[1],m[0],s,m[1]),o>0?c.push(v,v+1,v+2,v,v+2,v+3):c.push(v,v+2,v+1,v,v+3,v+2)}let l=new ze;l.setAttribute("position",new fe(a,3)),l.setIndex(c);let h=lo.triangulateShape(e.map(g=>new Wt(g[0],g[1])),[]),d=(g,m)=>{let M=[];for(let S of e)M.push(S[0],g,S[1]);let v=[];for(let S of h)v.push(...Fy(M,S[0],S[1],S[2],m));let x=new ze;return x.setAttribute("position",new fe(M,3)),x.setIndex(v),x},u=new xe(l,t),f=new xe(d(i,1),t),p=new xe(d(s,-1),t),_=new xn;return _.add(u,f,p),{group:_,walls:u,floor:f,ceiling:p}}function Yu(n,t,e,i){for(let s=0;s<4;s++){let r=!1;for(let o=0;o<e.length;o++){let a=e[o],c=e[(o+1)%e.length],l=c[0]-a[0],h=c[1]-a[1],d=l*l+h*h,u=d>0?Ae(((n-a[0])*l+(t-a[1])*h)/d,0,1):0,f=a[0]+l*u,p=a[1]+h*u,_=n-f,g=t-p,m=Math.hypot(_,g);m<i&&m>1e-6&&(n=f+_/m*i,t=p+g/m*i,r=!0)}if(!r)break}return Qc([n,t],e)?[n,t]:null}var Ao=class{constructor(t,e){this.geom=t,this.stickLayer=e,this.mode="walk",this.x=0,this.z=0,this.yaw=0,this.pitch=0,this.target=null,this.camera=new Ie(80,1,.05,200),this.camera.rotation.order="YXZ",this.scene=new Gn,this.walkFov=80,this.motion=null,this.motionOn=!1,this.offsetYaw=0,this.onMotion=null,this._qOff=new ue}attach(t){this.stage=t;let e=t.makeMaterial(Ge);this.material=e,this.meshes=Oy(this.geom,e),this.scene.add(this.meshes.group);let i=new xn,s=new xe(new co(.14,.38,20),new Vn({color:16762967}));s.rotation.x=-Math.PI/2,s.position.z=-.1;let r=new xe(new ho(.2,.26,32),new Vn({color:16762967,side:je}));r.rotation.x=-Math.PI/2,r.position.y=-.15,i.add(s,r),i.visible=!1,this.marker=i,this.scene.add(i),this.touch=new To(t.canvas,this.stickLayer,{onLook:(o,a)=>this.look(o,a),onMove:()=>{},onTap:(o,a)=>this.tapAt(o,a)}),this.orbit=new So(this.camera,t.canvas),this.orbit.enabled=!1,this.orbit.enableDamping=!0,this.orbit.dampingFactor=.1,this.orbit.screenSpacePanning=!0,this.orbit.maxPolarAngle=Math.PI*.495,this.reset()}detach(){this._leaveMotion(),this.touch&&this.touch.dispose(),this.orbit&&this.orbit.dispose(),this.meshes.walls.geometry.dispose(),this.meshes.floor.geometry.dispose(),this.meshes.ceiling.geometry.dispose(),this.material.dispose()}resize(t,e){this.stage&&this.stage.invalidate(),this.camera.aspect=t/e,this.mode==="walk"&&(this.walkFov=t/e<1?88:72,this.camera.fov=this.walkFov),this.camera.updateProjectionMatrix()}reset(){this.x=0,this.z=0,this.target=null,this.motionOn?this.offsetYaw=-Ss(this.motion.smooth):(this.yaw=0,this.pitch=0),this.mode==="walk"&&this._applyWalkCamera(),this.stage&&this.stage.invalidate()}setMode(t){if(t===this.mode)return;this.mode=t,this.stage.invalidate();let e=this.geom;t==="dollhouse"?(this.motionOn&&(this._leaveMotion(),this.onMotion&&this.onMotion(!1)),this.touch.setEnabled(!1),this.orbit.enabled=!0,this.meshes.ceiling.visible=!1,this.marker.visible=!0,this._fitDollhouse()):(this.orbit.enabled=!1,this.touch.setEnabled(!0),this.meshes.ceiling.visible=!0,this.marker.visible=!1,this.camera.fov=this.walkFov,this.camera.updateProjectionMatrix(),this._applyWalkCamera())}_fitDollhouse(){let t=this.geom,e=t.pts.length,i=0,s=0;for(let y of t.pts)i+=y[0]/e,s+=y[1]/e;let r=0,o=0,a=0;for(let y of t.pts)r+=(y[0]-i)**2,o+=(y[1]-s)**2,a+=(y[0]-i)*(y[1]-s);let c=.5*Math.atan2(2*a,r-o),l=[Math.cos(c),Math.sin(c)],h=[-l[1],l[0]],d=1/0,u=-1/0,f=1/0,p=-1/0;for(let y of t.pts){let P=(y[0]-i)*l[0]+(y[1]-s)*l[1],V=(y[0]-i)*h[0]+(y[1]-s)*h[1];d=Math.min(d,P),u=Math.max(u,P),f=Math.min(f,V),p=Math.max(p,V)}let _=(d+u)/2,g=(f+p)/2,m=i+l[0]*_+h[0]*g,M=s+l[1]*_+h[1]*g,v=this.camera.aspect<1?l:h;v[1]<0&&(v=[-v[0],-v[1]]);let x=54*Et,S=new F(v[0]*Math.cos(x),Math.sin(x),v[1]*Math.cos(x)),E=new F(m,t.yFloor+(t.yCeil-t.yFloor)*.28,M);this.camera.fov=50,this.camera.updateProjectionMatrix();let A=[];for(let y of t.pts)A.push(new F(y[0],t.yFloor,y[1])),(y[0]-m)*v[0]+(y[1]-M)*v[1]<=.15&&A.push(new F(y[0],t.yCeil,y[1]));let I=Math.max(u-d,p-f,2)*1.6,w=new F;for(let y=0;y<12;y++){this.camera.position.copy(E).addScaledVector(S,I),this.camera.lookAt(E),this.camera.updateMatrixWorld(!0);let P=0;for(let V of A)w.copy(V).project(this.camera),P=Math.max(P,Math.abs(w.x),Math.abs(w.y));I*=Ae(P/.84,.6,1.6)}this.camera.position.copy(E).addScaledVector(S,I),this.camera.lookAt(E),this.orbit.target.copy(E),this.orbit.minDistance=I*.35,this.orbit.maxDistance=I*2.2,this.marker.scale.setScalar(Ae(I/7,.8,2.4)),this.orbit.update()}look(t,e){let i=this.camera.fov*Et/(this.stage.height||600)*1.6;this.motionOn?this.offsetYaw-=t*i:(this.yaw-=t*i,this.pitch=Ae(this.pitch+e*i,-85*Et,85*Et)),this.stage.invalidate()}async setMotion(t){if(t===this.motionOn)return this.motionOn;if(t){if(this.mode!=="walk")throw new Error("not-walking");let e=new Wn;await e.start(),this.motion=e,this.offsetYaw=this.yaw-Ss(e.smooth),this.motionOn=!0}else this._leaveMotion();return this.stage.invalidate(),this.onMotion&&this.onMotion(this.motionOn),this.motionOn}_leaveMotion(){this.motion&&this.motion.stop(),this.motion=null,this.motionOn=!1}tapAt(t,e){if(this.mode!=="walk")return;this._applyWalkCamera(),this.camera.updateMatrixWorld(!0);let i=new F(t/this.stage.width*2-1,-(e/this.stage.height)*2+1,.5);i.unproject(this.camera);let s=this.camera.position,r=i.sub(s).normalize();if(r.y>-.02)return;let o=(this.geom.yFloor-s.y)/r.y,a=s.x+r.x*o,c=s.z+r.z*o,l=Yu(a,c,this.geom.pts,qu);l&&(this.target=l)}_applyWalkCamera(){this.camera.position.set(this.x,0,this.z),this.motionOn||this.camera.rotation.set(this.pitch,-this.yaw,0)}update(t){if(this.mode==="dollhouse"){this.orbit.update()&&this.stage.invalidate(),this.marker.position.set(this.x,this.geom.yFloor+.2,this.z),this.marker.rotation.set(0,-this.yaw,0);return}this.motionOn&&(this._qOff.setFromAxisAngle(Ny,-this.offsetYaw),this.camera.quaternion.copy(this._qOff).multiply(this.motion.step(t)),this.yaw=Ss(this.camera.quaternion),this.pitch=Math.asin(Ae(new F(0,0,-1).applyQuaternion(this.camera.quaternion).y,-1,1)),this.stage.invalidate());let[e,i]=this.touch.moveVector(),s=this.touch.keyTurn();s&&(this.motionOn?this.offsetYaw+=s*1.6*t:this.yaw+=s*1.6*t,this.stage.invalidate());let r=0,o=0;if(e||i){this.target=null;let a=Math.sin(this.yaw),c=-Math.cos(this.yaw),l=Math.cos(this.yaw),h=Math.sin(this.yaw);r=(l*e+a*i)*nl,o=(h*e+c*i)*nl}else if(this.target){let a=this.target[0]-this.x,c=this.target[1]-this.z,l=Math.hypot(a,c);if(l<.06)this.target=null;else{let h=Math.min(nl*1.3,l/Math.max(t,.001));r=a/l*h,o=c/l*h}}if(r||o){this.stage.invalidate();let a=this.x+r*t,c=this.z+o*t,l=Yu(a,c,this.geom.pts,qu);l?(this.x=l[0],this.z=l[1]):this.target=null}this._applyWalkCamera()}render(t){t.render(this.scene,this.camera)}};var sr=4096,Ro=2048;function ky(n){if(n.length<4||n[0]!==255||n[1]!==216)return null;let t=2,e=0,i=0,s=null,r="http://ns.adobe.com/xap/1.0/\0";for(;t+4<=n.length;){if(n[t]!==255){t++;continue}let o=n[t+1];for(;o===255&&t+2<n.length;)t++,o=n[t+1];if(t+=2,o===216||o===1||o>=208&&o<=215)continue;if(o===217||o===218)break;let a=n[t]<<8|n[t+1];if(o===225&&s===null){let c=!0;for(let l=0;l<r.length;l++)if(n[t+2+l]!==r.charCodeAt(l)){c=!1;break}c&&(s=new TextDecoder("utf-8").decode(n.subarray(t+2+r.length,Math.min(n.length,t+a))))}if(o>=192&&o<=207&&o!==196&&o!==200&&o!==204){i=n[t+3]<<8|n[t+4],e=n[t+5]<<8|n[t+6];break}t+=a}return{type:"jpeg",width:e,height:i,xmp:s}}function By(n){let t=[137,80,78,71];if(n.length<24||t.some((i,s)=>n[s]!==i))return null;let e=new DataView(n.buffer,n.byteOffset,n.byteLength);return{type:"png",width:e.getUint32(16),height:e.getUint32(20),xmp:null}}function zy(n){if(!n||!/GPano/.test(n))return null;let t=i=>{let s=n.match(new RegExp(`GPano:${i}\\s*=\\s*["']([^"']+)["']`))||n.match(new RegExp(`<GPano:${i}>([^<]+)</GPano:${i}>`));return s?s[1].trim():null},e=i=>{let s=t(i);return s==null||isNaN(parseFloat(s))?null:parseFloat(s)};return{projection:t("ProjectionType"),fullW:e("FullPanoWidthPixels"),fullH:e("FullPanoHeightPixels"),cropW:e("CroppedAreaImageWidthPixels"),cropH:e("CroppedAreaImageHeightPixels"),cropL:e("CroppedAreaLeftPixels"),cropT:e("CroppedAreaTopPixels")}}function Zu(n,t,e,i=sr,s=Ro){let r=n/t;if(e&&e.fullW&&e.fullH&&e.cropW&&e.cropH&&(!e.projection||/equirect/i.test(e.projection))){let o=i/e.fullW,a=(e.cropL||0)*o,c=(e.cropT||0)*o,l=e.cropW*o,h=e.cropH*o,d=Math.abs(l-i)<2&&Math.abs(h-s)<2;return{kind:d?"full":"gpano",x:d?0:a,y:d?0:c,w:d?i:l,h:d?s:h}}if(Math.abs(r-2)<.04)return{kind:"full",x:0,y:0,w:i,h:s};if(r>2.04){let o=i/r;return{kind:"strip",x:0,y:(s-o)/2,w:i,h:o}}return{error:"This does not look like a 360 photo. A 360 photo is twice as wide as it is tall."}}function Hy(n,t,e,i){let s=[{w:e,h:i,rgb:n,a:t}];for(;s[s.length-1].w>1||s[s.length-1].h>1;){let a=s[s.length-1],c=Math.max(1,a.w>>1),l=Math.max(1,a.h>>1),h=new Float32Array(c*l*3),d=new Float32Array(c*l);for(let u=0;u<l;u++)for(let f=0;f<c;f++){let p=0,_=0,g=0,m=0,M=0;for(let x=0;x<2;x++)for(let S=0;S<2;S++){let E=Math.min(a.w-1,f*2+S),I=Math.min(a.h-1,u*2+x)*a.w+E;p+=a.rgb[I*3],_+=a.rgb[I*3+1],g+=a.rgb[I*3+2],m+=a.a[I],M++}let v=u*c+f;h[v*3]=p/M,h[v*3+1]=_/M,h[v*3+2]=g/M,d[v]=Math.min(1,m/M)}s.push({w:c,h:l,rgb:h,a:d})}let r=s[s.length-1],o=new Float32Array(3);r.a[0]>1e-6?(o[0]=r.rgb[0]/r.a[0],o[1]=r.rgb[1]/r.a[0],o[2]=r.rgb[2]/r.a[0]):o.fill(.5);for(let a=s.length-2;a>=0;a--){let c=s[a],l=s[a+1],h=new Float32Array(c.w*c.h*3);for(let d=0;d<c.h;d++){let u=(d+.5)/2-.5,f=Math.max(0,Math.min(l.h-1,Math.floor(u))),p=Math.min(l.h-1,f+1),_=Math.min(1,Math.max(0,u-f));for(let g=0;g<c.w;g++){let m=(g+.5)/2-.5,M=Math.max(0,Math.min(l.w-1,Math.floor(m))),v=Math.min(l.w-1,M+1),x=Math.min(1,Math.max(0,m-M)),S=d*c.w+g,E=c.a[S];for(let A=0;A<3;A++){let I=(o[(f*l.w+M)*3+A]*(1-x)+o[(f*l.w+v)*3+A]*x)*(1-_)+(o[(p*l.w+M)*3+A]*(1-x)+o[(p*l.w+v)*3+A]*x)*_;h[S*3+A]=c.rgb[S*3+A]+(1-E)*I}}}o=h}return o}function il(n){let t=n.width,e=n.height,i=1024,s=Math.max(1,Math.round(e*i/t)),r=document.createElement("canvas");r.width=i,r.height=s;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,i,s);let a=o.getImageData(0,0,i,s),c=a.data,l=new Float32Array(i*s*3),h=new Float32Array(i*s);for(let f=0;f<i*s;f++){let p=c[f*4+3]/255;h[f]=p,l[f*3]=c[f*4]/255*p,l[f*3+1]=c[f*4+1]/255*p,l[f*3+2]=c[f*4+2]/255*p}let d=Hy(l,h,i,s);for(let f=0;f<i*s;f++)c[f*4]=Math.max(0,Math.min(255,d[f*3]*255)),c[f*4+1]=Math.max(0,Math.min(255,d[f*3+1]*255)),c[f*4+2]=Math.max(0,Math.min(255,d[f*3+2]*255)),c[f*4+3]=255;o.putImageData(a,0,0);let u=n.getContext("2d");u.save(),u.globalCompositeOperation="destination-over",u.imageSmoothingEnabled=!0,u.imageSmoothingQuality="high",u.drawImage(r,0,0,t,e),u.restore()}function Vy(n){let t=n.getContext("2d",{willReadFrequently:!0}),e=n.width,i=n.height,s=Math.max(1,Math.floor(i/64));for(let r=0;r<i;r+=s){let o=t.getImageData(0,r,e,1).data;for(let a=3;a<o.length;a+=64)if(o[a]<250)return!0}return!1}async function Gy(n){let t=524288;for(let e=0;e<2;e++){let i=new Uint8Array(await n.slice(0,t).arrayBuffer()),s=ky(i)||By(i);if(s&&s.width>0||!s||i.length<t)return s;t=4*1024*1024}return null}async function $u(n,{width:t=sr,onStatus:e=()=>{}}={}){let i=t,s=t/2;e("Reading photo");let r=await Gy(n),o=r&&zy(r.xmp),a=r&&r.width,c=r&&r.height,l;try{if(a&&c){let p=Zu(a,c,o,i,s);if(p.error)throw new Error(p.error);let _=Math.min(1,p.w/a);l=await createImageBitmap(n,{resizeWidth:Math.max(2,Math.round(a*_)),resizeHeight:Math.max(2,Math.round(c*_)),resizeQuality:"high"})}else l=await createImageBitmap(n),a=l.width,c=l.height}catch(p){throw/360 photo/.test(p.message)?p:new Error("This photo could not be opened. Try a JPG or PNG.")}let h=Zu(a,c,o,i,s);if(h.error)throw new Error(h.error);e("Preparing panorama");let d=document.createElement("canvas");d.width=i,d.height=s;let u=d.getContext("2d",{willReadFrequently:!0});u.imageSmoothingQuality="high",u.drawImage(l,h.x,h.y,h.w,h.h),l.close&&l.close();let f=!1;return h.kind!=="full"&&Vy(d)&&(e("Filling gaps"),il(d),f=!0),{canvas:d,kind:h.kind,filled:f,gpano:o,srcW:a,srcH:c}}function ju(n,t=Nu){let{width:e,height:i,data:s}=n,r=t;return function(a,c,l,h){let d=r[0]*a+r[1]*c+r[2]*l,u=r[3]*a+r[4]*c+r[5]*l,f=r[6]*a+r[7]*c+r[8]*l,[p,_]=Lu(d,u,f),g=p*e-.5,m=_*i-.5;m<0?m=0:m>i-1&&(m=i-1);let M=Math.floor(g),v=g-M,x=Math.floor(m),S=m-x;M=(M%e+e)%e;let E=(M+1)%e,A=Math.min(i-1,x+1),I=(x*e+M)*4,w=(x*e+E)*4,y=(A*e+M)*4,P=(A*e+E)*4;for(let V=0;V<3;V++){let H=s[I+V]*(1-v)+s[w+V]*v,O=s[y+V]*(1-v)+s[P+V]*v;h[V]=H*(1-S)+O*S}return h}}function ii(n,t="image/jpeg",e=.9){return new Promise((i,s)=>{n.toBlob(r=>r?i(r):s(new Error("Could not encode image")),t,e)})}function sl(n,t=320){let e=Math.round(n.height*t/n.width),i=document.createElement("canvas");return i.width=t,i.height=e,i.getContext("2d").drawImage(n,0,0,t,e),i.toDataURL("image/jpeg",.7)}var Ju={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Ci=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(t){return new cl(t)}),this.register(function(t){return new ll(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new hl(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new dl(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new Ml(t)})}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}setTextureUtils(t){return this.textureUtils=t,this}parse(t,e,i,s){let r=new al,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(t,e,s).catch(i)}parseAsync(t,e){let i=this;return new Promise(function(s,r){i.parse(t,s,r,e)})}},$t={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},rl="KHR_mesh_quantization",Qe={};Qe[Ke]=$t.NEAREST;Qe[kc]=$t.NEAREST_MIPMAP_NEAREST;Qe[Ki]=$t.NEAREST_MIPMAP_LINEAR;Qe[Ve]=$t.LINEAR;Qe[zs]=$t.LINEAR_MIPMAP_NEAREST;Qe[_n]=$t.LINEAR_MIPMAP_LINEAR;Qe[gn]=$t.CLAMP_TO_EDGE;Qe[vi]=$t.REPEAT;Qe[Ws]=$t.MIRRORED_REPEAT;var Ku={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Wy=new re,Qu=12,Xy=1179937895,qy=2,td=8,Yy=1313821514,Zy=5130562;function rr(n,t){return n.length===t.length&&n.every(function(e,i){return e===t[i]})}function $y(n){return new TextEncoder().encode(n).buffer}function jy(n){return rr(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Jy(n,t,e){let i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=t;s<t+e;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=ys.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function id(n){return Math.ceil(n/4)*4}function ol(n,t=0){let e=id(n.byteLength);if(e!==n.byteLength){let i=new Uint8Array(e);if(i.set(new Uint8Array(n)),t!==0)for(let s=n.byteLength;s<e;s++)i[s]=t;return i.buffer}return n}function ed(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function nd(n,t){if(n.toBlob!==void 0)return new Promise(i=>n.toBlob(i,t));let e;return t==="image/jpeg"?e=.92:t==="image/webp"&&(e=.8),n.convertToBlob({type:t,quality:e})}var al=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+er}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(t){this.plugins=t}setTextureUtils(t){this.textureUtils=t}async writeAsync(t,e,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(t),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;i=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),d=Object.keys(c);if(h.length>0&&(o.extensionsUsed=h),d.length>0&&(o.extensionsRequired=d),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){let u=new FileReader;u.readAsArrayBuffer(l),u.onloadend=function(){let f=ol(u.result),p=new DataView(new ArrayBuffer(td));p.setUint32(0,f.byteLength,!0),p.setUint32(4,Zy,!0);let _=ol($y(JSON.stringify(o)),32),g=new DataView(new ArrayBuffer(td));g.setUint32(0,_.byteLength,!0),g.setUint32(4,Yy,!0);let m=new ArrayBuffer(Qu),M=new DataView(m);M.setUint32(0,Xy,!0),M.setUint32(4,qy,!0);let v=Qu+g.byteLength+_.byteLength+p.byteLength+f.byteLength;M.setUint32(8,v,!0);let x=new Blob([m,g,_,p,f],{type:"application/octet-stream"}),S=new FileReader;S.readAsArrayBuffer(x),S.onloadend=function(){e(S.result)}}}else if(o.buffers&&o.buffers.length>0){let u=new FileReader;u.readAsDataURL(l),u.onloadend=function(){let f=u.result;o.buffers[0].uri=f,e(o)}}else e(o)}serializeUserData(t,e){if(Object.keys(t.userData).length===0)return;let i=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(t.userData));if(i.includeCustomExtensions&&r.gltfExtensions){e.extensions===void 0&&(e.extensions={});for(let o in r.gltfExtensions)e.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(e.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+t.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(t,e=!1){if(this.uids.has(t)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(t,s)}return this.uids.get(t).get(e)}isNormalizedNormalAttribute(t){if(this.cache.attributesNormalized.has(t))return!1;let i=new F;for(let s=0,r=t.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(t,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(t){let e=this.cache;if(e.attributesNormalized.has(t))return e.attributesNormalized.get(t);let i=t.clone(),s=new F;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return e.attributesNormalized.set(t,i),i}applyTextureTransform(t,e){let i=!1,s={};(e.offset.x!==0||e.offset.y!==0)&&(s.offset=e.offset.toArray(),i=!0),e.rotation!==0&&(s.rotation=e.rotation,i=!0),(e.repeat.x!==1||e.repeat.y!==1)&&(s.scale=e.repeat.toArray(),i=!0),i&&(t.extensions=t.extensions||{},t.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(t,e){if(t===e)return t;function i(f){return f.colorSpace===Ue?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}t instanceof ps&&(t=await this.decompressTextureAsync(t)),e instanceof ps&&(e=await this.decompressTextureAsync(e));let s=t?t.image:null,r=e?e.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=ed();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let h=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let f=i(t),p=l.getImageData(0,0,o,a).data;for(let _=2;_<p.length;_+=4)h.data[_]=f(p[_]/256)*256}if(r){l.drawImage(r,0,0,o,a);let f=i(e),p=l.getImageData(0,0,o,a).data;for(let _=1;_<p.length;_+=4)h.data[_]=f(p[_]/256)*256}l.putImageData(h,0,0);let u=(t||e).clone();return u.source=new us(c),u.colorSpace=sn,u.channel=(t||e).channel,t&&e&&t.channel!==e.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),u}async decompressTextureAsync(t,e=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(t,e)}processBuffer(t){let e=this.json,i=this.buffers;return e.buffers||(e.buffers=[{byteLength:0}]),i.push(t),0}processBufferView(t,e,i,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(e){case $t.BYTE:case $t.UNSIGNED_BYTE:a=1;break;case $t.SHORT:case $t.UNSIGNED_SHORT:a=2;break;default:a=4}let c=t.itemSize*a;r===$t.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=id(s*c),h=new DataView(new ArrayBuffer(l)),d=0;for(let p=i;p<i+s;p++){for(let _=0;_<t.itemSize;_++){let g;t.itemSize>4?g=t.array[p*t.itemSize+_]:(_===0?g=t.getX(p):_===1?g=t.getY(p):_===2?g=t.getZ(p):_===3&&(g=t.getW(p)),t.normalized===!0&&(g=ys.normalize(g,t.array))),e===$t.FLOAT?h.setFloat32(d,g,!0):e===$t.INT?h.setInt32(d,g,!0):e===$t.UNSIGNED_INT?h.setUint32(d,g,!0):e===$t.SHORT?h.setInt16(d,g,!0):e===$t.UNSIGNED_SHORT?h.setUint16(d,g,!0):e===$t.BYTE?h.setInt8(d,g):e===$t.UNSIGNED_BYTE&&h.setUint8(d,g),d+=a}d%c!==0&&(d+=c-d%c)}let u={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(u.target=r),r===$t.ARRAY_BUFFER&&(u.byteStride=c),this.byteOffset+=l,o.bufferViews.push(u),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(t){let e=this,i=e.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(t),r.onloadend=function(){let o=ol(r.result),a={buffer:e.processBuffer(o),byteOffset:e.byteOffset,byteLength:o.byteLength};e.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(t,e,i,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(t.array.constructor===Float32Array)a=$t.FLOAT;else if(t.array.constructor===Int32Array)a=$t.INT;else if(t.array.constructor===Uint32Array)a=$t.UNSIGNED_INT;else if(t.array.constructor===Int16Array)a=$t.SHORT;else if(t.array.constructor===Uint16Array)a=$t.UNSIGNED_SHORT;else if(t.array.constructor===Int8Array)a=$t.BYTE;else if(t.array.constructor===Uint8Array)a=$t.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+t.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=t.count),s===0)return null;let c=Jy(t,i,s),l;e!==void 0&&(l=t===e.index?$t.ELEMENT_ARRAY_BUFFER:$t.ARRAY_BUFFER);let h=this.processBufferView(t,a,i,s,l),d={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[t.itemSize]};return t.normalized===!0&&(d.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(d)-1}processImage(t,e,i,s="image/png"){if(t!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(t)||o.images.set(t,{});let h=o.images.get(t),d=s+":flipY/"+i.toString();if(h[d]!==void 0)return h[d];a.images||(a.images=[]);let u={mimeType:s},f=ed();f.width=Math.min(t.width,c.maxTextureSize),f.height=Math.min(t.height,c.maxTextureSize);let p=f.getContext("2d",{willReadFrequently:!0});if(i===!0&&(p.translate(0,f.height),p.scale(1,-1)),t.data!==void 0){e!==Je&&console.error("GLTFExporter: Only RGBAFormat is supported.",e),(t.width>c.maxTextureSize||t.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",t);let g=new Uint8ClampedArray(t.height*t.width*4);for(let m=0;m<g.length;m+=4)g[m+0]=t.data[m+0],g[m+1]=t.data[m+1],g[m+2]=t.data[m+2],g[m+3]=t.data[m+3];p.putImageData(new ImageData(g,t.width,t.height),0,0)}else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)p.drawImage(t,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(nd(f,s).then(g=>r.processBufferViewImage(g)).then(g=>{u.bufferView=g})):f.toDataURL!==void 0?u.uri=f.toDataURL(s):l.push(nd(f,s).then(g=>new FileReader().readAsDataURL(g)).then(g=>{u.uri=g}));let _=a.images.push(u)-1;return h[d]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(t){let e=this.json;e.samplers||(e.samplers=[]);let i={magFilter:Qe[t.magFilter],minFilter:Qe[t.minFilter],wrapS:Qe[t.wrapS],wrapT:Qe[t.wrapT]};return e.samplers.push(i)-1}async processTextureAsync(t){let i=this.options,s=this.cache,r=this.json;if(s.textures.has(t))return s.textures.get(t);r.textures||(r.textures=[]),t instanceof ps&&(t=await this.decompressTextureAsync(t,i.maxTextureSize));let o=t.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(t),source:this.processImage(t.image,t.format,t.flipY,o)};t.name&&(a.name=t.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(t,a)});let c=r.textures.push(a)-1;return s.textures.set(t,c),c}async processMaterialAsync(t){let e=this.cache,i=this.json;if(e.materials.has(t))return e.materials.get(t);if(t.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let s={pbrMetallicRoughness:{}};t.isMeshStandardMaterial!==!0&&t.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=t.color.toArray().concat([t.opacity]);if(rr(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),t.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=t.metalness,s.pbrMetallicRoughness.roughnessFactor=t.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),t.metalnessMap||t.roughnessMap){let a=await this.buildMetalRoughTextureAsync(t.metalnessMap,t.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(t.map){let a={index:await this.processTextureAsync(t.map),texCoord:t.map.channel};this.applyTextureTransform(a,t.map),s.pbrMetallicRoughness.baseColorTexture=a}if(t.emissive){let a=t.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=t.emissive.toArray()),t.emissiveMap){let l={index:await this.processTextureAsync(t.emissiveMap),texCoord:t.emissiveMap.channel};this.applyTextureTransform(l,t.emissiveMap),s.emissiveTexture=l}}if(t.normalMap){let a={index:await this.processTextureAsync(t.normalMap),texCoord:t.normalMap.channel};t.normalScale&&t.normalScale.x!==1&&(a.scale=t.normalScale.x),this.applyTextureTransform(a,t.normalMap),s.normalTexture=a}if(t.aoMap){let a={index:await this.processTextureAsync(t.aoMap),texCoord:t.aoMap.channel};t.aoMapIntensity!==1&&(a.strength=t.aoMapIntensity),this.applyTextureTransform(a,t.aoMap),s.occlusionTexture=a}t.transparent?s.alphaMode="BLEND":t.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=t.alphaTest),t.side===je&&(s.doubleSided=!0),t.name!==""&&(s.name=t.name),this.serializeUserData(t,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(t,s)});let o=i.materials.push(s)-1;return e.materials.set(t,o),o}async processMeshAsync(t){let e=this.cache,i=this.json,s=[t.geometry.uuid];if(Array.isArray(t.material))for(let x=0,S=t.material.length;x<S;x++)s.push(t.material[x].uuid);else s.push(t.material.uuid);let r=s.join(":");if(e.meshes.has(r))return e.meshes.get(r);let o=t.geometry,a;t.isLineSegments?a=$t.LINES:t.isLineLoop?a=$t.LINE_LOOP:t.isLine?a=$t.LINE_STRIP:t.isPoints?a=$t.POINTS:a=t.material.wireframe?$t.LINES:$t.TRIANGLES;let c={},l={},h=[],d=[],u={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=o.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let p=null;for(let x in o.attributes){if(x.slice(0,5)==="morph")continue;let S=o.attributes[x];if(x=u[x]||x.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(x)||(x="_"+x),e.attributes.has(this.getUID(S))){l[x]=e.attributes.get(this.getUID(S));continue}p=null;let A=S.array;x==="JOINTS_0"&&!(A instanceof Uint16Array)&&!(A instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),p=new ye(new Uint16Array(A),S.itemSize,S.normalized)):(A instanceof Uint32Array||A instanceof Int32Array)&&!x.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${x}" converted to type FLOAT.`),p=Ci.Utils.toFloat32BufferAttribute(S));let I=this.processAccessor(p||S,o);I!==null&&(x.startsWith("_")||this.detectMeshQuantization(x,S),l[x]=I,e.attributes.set(this.getUID(S),I))}if(f!==void 0&&o.setAttribute("normal",f),Object.keys(l).length===0)return null;if(t.morphTargetInfluences!==void 0&&t.morphTargetInfluences.length>0){let x=[],S=[],E={};if(t.morphTargetDictionary!==void 0)for(let A in t.morphTargetDictionary)E[t.morphTargetDictionary[A]]=A;for(let A=0;A<t.morphTargetInfluences.length;++A){let I={},w=!1;for(let y in o.morphAttributes){if(y!=="position"&&y!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let P=o.morphAttributes[y][A],V=y.toUpperCase(),H=o.attributes[y];if(e.attributes.has(this.getUID(P,!0))){I[V]=e.attributes.get(this.getUID(P,!0));continue}let O=P.clone();if(!o.morphTargetsRelative)for(let W=0,X=P.count;W<X;W++)for(let L=0;L<P.itemSize;L++)L===0&&O.setX(W,P.getX(W)-H.getX(W)),L===1&&O.setY(W,P.getY(W)-H.getY(W)),L===2&&O.setZ(W,P.getZ(W)-H.getZ(W)),L===3&&O.setW(W,P.getW(W)-H.getW(W));I[V]=this.processAccessor(O,o),e.attributes.set(this.getUID(H,!0),I[V])}d.push(I),x.push(t.morphTargetInfluences[A]),t.morphTargetDictionary!==void 0&&S.push(E[A])}c.weights=x,S.length>0&&(c.extras={},c.extras.targetNames=S)}let _=Array.isArray(t.material);if(_&&o.groups.length===0)return null;let g=!1;if(_&&o.index===null){let x=[];for(let S=0,E=o.attributes.position.count;S<E;S++)x[S]=S;o.setIndex(x),g=!0}let m=_?t.material:[t.material],M=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let x=0,S=M.length;x<S;x++){let E={mode:a,attributes:l};if(this.serializeUserData(o,E),d.length>0&&(E.targets=d),o.index!==null){let I=this.getUID(o.index);(M[x].start!==void 0||M[x].count!==void 0)&&(I+=":"+M[x].start+":"+M[x].count),e.attributes.has(I)?E.indices=e.attributes.get(I):(E.indices=this.processAccessor(o.index,o,M[x].start,M[x].count),e.attributes.set(I,E.indices)),E.indices===null&&delete E.indices}let A=await this.processMaterialAsync(m[M[x].materialIndex]);A!==null&&(E.material=A),h.push(E)}g===!0&&o.setIndex(null),c.primitives=h,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(x){x.writeMesh&&x.writeMesh(t,c)});let v=i.meshes.push(c)-1;return e.meshes.set(r,v),v}detectMeshQuantization(t,e){if(this.extensionsUsed[rl])return;let i;switch(e.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}e.normalized&&(i+=" normalized");let s=t.split("_",1)[0];Ju[s]&&Ju[s].includes(i)&&(this.extensionsUsed[rl]=!0,this.extensionsRequired[rl]=!0)}processCamera(t){let e=this.json;e.cameras||(e.cameras=[]);let i=t.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:t.right*2,ymag:t.top*2,zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near}:s.perspective={aspectRatio:t.aspect,yfov:ys.degToRad(t.fov),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near},t.name!==""&&(s.name=t.type),e.cameras.push(s)-1}processAnimation(t,e){let i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),t=Ci.Utils.mergeMorphTargetTracks(t.clone(),e);let r=t.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let l=r[c],h=ae.parseTrackName(l.name),d=ae.findNode(e,h.nodeName),u=Ku[h.propertyName];if(h.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(h.objectIndex):d=void 0),!d||!u){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',l.name);continue}let f=1,p=l.values.length/l.times.length;u===Ku.morphTargetInfluences&&(p/=d.morphTargetInfluences.length);let _;l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(_="CUBICSPLINE",p/=3):l.getInterpolation()===hs?_="STEP":_="LINEAR",a.push({input:this.processAccessor(new ye(l.times,f)),output:this.processAccessor(new ye(l.values,p)),interpolation:_}),o.push({sampler:a.length-1,target:{node:s.get(d),path:u}})}return i.animations.push({name:t.name||"clip_"+i.animations.length,samplers:a,channels:o}),i.animations.length-1}processSkin(t){let e=this.json,i=this.nodeMap,s=e.nodes[i.get(t)],r=t.skeleton;if(r===void 0)return null;let o=t.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new de;for(let d=0;d<r.bones.length;++d)a.push(i.get(r.bones[d])),l.copy(r.boneInverses[d]),l.multiply(t.bindMatrix).toArray(c,d*16);return e.skins===void 0&&(e.skins=[]),e.skins.push({inverseBindMatrices:this.processAccessor(new ye(c,16)),joints:a,skeleton:i.get(o)}),s.skin=e.skins.length-1}async processNodeAsync(t){let e=this.json,i=this.options,s=this.nodeMap;e.nodes||(e.nodes=[]);let r={};if(i.trs){let a=t.quaternion.toArray(),c=t.position.toArray(),l=t.scale.toArray();rr(a,[0,0,0,1])||(r.rotation=a),rr(c,[0,0,0])||(r.translation=c),rr(l,[1,1,1])||(r.scale=l)}else t.matrixAutoUpdate&&t.updateMatrix(),jy(t.matrix)===!1&&(r.matrix=t.matrix.elements);if(t.name!==""&&(r.name=String(t.name)),this.serializeUserData(t,r),t.isMesh||t.isLine||t.isPoints){let a=await this.processMeshAsync(t);a!==null&&(r.mesh=a)}else t.isCamera&&(r.camera=this.processCamera(t));if(t.isSkinnedMesh&&this.skins.push(t),t.children.length>0){let a=[];for(let c=0,l=t.children.length;c<l;c++){let h=t.children[c];if(h.visible||i.onlyVisible===!1){let d=await this.processNodeAsync(h);d!==null&&a.push(d)}}a.length>0&&(r.children=a)}await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(t,r)});let o=e.nodes.push(r)-1;return s.set(t,o),o}async processSceneAsync(t){let e=this.json,i=this.options;e.scenes||(e.scenes=[],e.scene=0);let s={};t.name!==""&&(s.name=t.name),e.scenes.push(s);let r=[];for(let o=0,a=t.children.length;o<a;o++){let c=t.children[o];if(c.visible||i.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(t,s)}async processObjectsAsync(t){let e=new Gn;e.name="AuxScene";for(let i=0;i<t.length;i++)e.children.push(t[i]);await this.processSceneAsync(e)}async processInputAsync(t){let e=this.options;t=t instanceof Array?t:[t],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(t)});let i=[];for(let s=0;s<t.length;s++)t[s]instanceof Gn?await this.processSceneAsync(t[s]):i.push(t[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<e.animations.length;++s)this.processAnimation(e.animations[s],t[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(t)})}async _invokeAllAsync(t){for(let e=0,i=this.plugins.length;e<i;e++)await t(this.plugins[e])}},cl=class{constructor(t){this.writer=t,this.name="KHR_lights_punctual"}writeNode(t,e){if(!t.isLight)return;if(!t.isDirectionalLight&&!t.isPointLight&&!t.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",t);return}let i=this.writer,s=i.json,r=i.extensionsUsed,o={};t.name&&(o.name=t.name),o.color=t.color.toArray(),o.intensity=t.intensity,t.isDirectionalLight?o.type="directional":t.isPointLight?(o.type="point",t.distance>0&&(o.range=t.distance)):t.isSpotLight&&(o.type="spot",t.distance>0&&(o.range=t.distance),o.spot={},o.spot.innerConeAngle=(1-t.penumbra)*t.angle,o.spot.outerConeAngle=t.angle),t.decay!==void 0&&t.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),t.target&&(t.target.parent!==t||t.target.position.x!==0||t.target.position.y!==0||t.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),e.extensions=e.extensions||{},e.extensions[this.name]={light:a.length-1}}},ll=class{constructor(t){this.writer=t,this.name="KHR_materials_unlit"}async writeMaterialAsync(t,e){if(!t.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;e.extensions=e.extensions||{},e.extensions[this.name]={},s[this.name]=!0,e.pbrMetallicRoughness.metallicFactor=0,e.pbrMetallicRoughness.roughnessFactor=.9}},hl=class{constructor(t){this.writer=t,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.clearcoat===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=t.clearcoat,t.clearcoatMap){let o={index:await i.processTextureAsync(t.clearcoatMap),texCoord:t.clearcoatMap.channel};i.applyTextureTransform(o,t.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=t.clearcoatRoughness,t.clearcoatRoughnessMap){let o={index:await i.processTextureAsync(t.clearcoatRoughnessMap),texCoord:t.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,t.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(t.clearcoatNormalMap){let o={index:await i.processTextureAsync(t.clearcoatNormalMap),texCoord:t.clearcoatNormalMap.channel};t.clearcoatNormalScale.x!==1&&(o.scale=t.clearcoatNormalScale.x),i.applyTextureTransform(o,t.clearcoatNormalMap),r.clearcoatNormalTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},ul=class{constructor(t){this.writer=t,this.name="KHR_materials_dispersion"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=t.dispersion,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},dl=class{constructor(t){this.writer=t,this.name="KHR_materials_iridescence"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.iridescence===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=t.iridescence,t.iridescenceMap){let o={index:await i.processTextureAsync(t.iridescenceMap),texCoord:t.iridescenceMap.channel};i.applyTextureTransform(o,t.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=t.iridescenceIOR,r.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1],t.iridescenceThicknessMap){let o={index:await i.processTextureAsync(t.iridescenceThicknessMap),texCoord:t.iridescenceThicknessMap.channel};i.applyTextureTransform(o,t.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},fl=class{constructor(t){this.writer=t,this.name="KHR_materials_transmission"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=t.transmission,t.transmissionMap){let o={index:await i.processTextureAsync(t.transmissionMap),texCoord:t.transmissionMap.channel};i.applyTextureTransform(o,t.transmissionMap),r.transmissionTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},pl=class{constructor(t){this.writer=t,this.name="KHR_materials_volume"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=t.thickness,t.thicknessMap){let o={index:await i.processTextureAsync(t.thicknessMap),texCoord:t.thicknessMap.channel};i.applyTextureTransform(o,t.thicknessMap),r.thicknessTexture=o}t.attenuationDistance!==1/0&&(r.attenuationDistance=t.attenuationDistance),r.attenuationColor=t.attenuationColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},ml=class{constructor(t){this.writer=t,this.name="KHR_materials_ior"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=t.ior,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},gl=class{constructor(t){this.writer=t,this.name="KHR_materials_specular"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.specularIntensity===1&&t.specularColor.equals(Wy)&&!t.specularIntensityMap&&!t.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(t.specularIntensityMap){let o={index:await i.processTextureAsync(t.specularIntensityMap),texCoord:t.specularIntensityMap.channel};i.applyTextureTransform(o,t.specularIntensityMap),r.specularTexture=o}if(t.specularColorMap){let o={index:await i.processTextureAsync(t.specularColorMap),texCoord:t.specularColorMap.channel};i.applyTextureTransform(o,t.specularColorMap),r.specularColorTexture=o}r.specularFactor=t.specularIntensity,r.specularColorFactor=t.specularColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},_l=class{constructor(t){this.writer=t,this.name="KHR_materials_sheen"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.sheen==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(t.sheenRoughnessMap){let o={index:await i.processTextureAsync(t.sheenRoughnessMap),texCoord:t.sheenRoughnessMap.channel};i.applyTextureTransform(o,t.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(t.sheenColorMap){let o={index:await i.processTextureAsync(t.sheenColorMap),texCoord:t.sheenColorMap.channel};i.applyTextureTransform(o,t.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=t.sheenRoughness,r.sheenColorFactor=t.sheenColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},xl=class{constructor(t){this.writer=t,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.anisotropy==0)return;let i=this.writer,s=i.extensionsUsed,r={};if(t.anisotropyMap){let o={index:await i.processTextureAsync(t.anisotropyMap)};i.applyTextureTransform(o,t.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=t.anisotropy,r.anisotropyRotation=t.anisotropyRotation,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},yl=class{constructor(t){this.writer=t,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=t.emissiveIntensity,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},vl=class{constructor(t){this.writer=t,this.name="EXT_materials_bump"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.bumpScale===1&&!t.bumpMap)return;let i=this.writer,s=i.extensionsUsed,r={};if(t.bumpMap){let o={index:await i.processTextureAsync(t.bumpMap),texCoord:t.bumpMap.channel};i.applyTextureTransform(o,t.bumpMap),r.bumpTexture=o}r.bumpFactor=t.bumpScale,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Ml=class{constructor(t){this.writer=t,this.name="EXT_mesh_gpu_instancing"}writeNode(t,e){if(!t.isInstancedMesh)return;let i=this.writer,s=t,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new de,l=new F,h=new ue,d=new F;for(let f=0;f<s.count;f++)s.getMatrixAt(f,c),c.decompose(l,h,d),l.toArray(r,f*3),h.toArray(o,f*4),d.toArray(a,f*3);let u={TRANSLATION:i.processAccessor(new ye(r,3)),ROTATION:i.processAccessor(new ye(o,4)),SCALE:i.processAccessor(new ye(a,3))};s.instanceColor&&(u._COLOR_0=i.processAccessor(s.instanceColor)),e.extensions=e.extensions||{},e.extensions[this.name]={attributes:u},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}};Ci.Utils={insertKeyframe:function(n,t){let i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i)),a;if(n.times.length===0){s[0]=t;for(let c=0;c<i;c++)r[c]=0;a=0}else if(t<n.times[0]){if(Math.abs(n.times[0]-t)<.001)return 0;s[0]=t,s.set(n.times,1),r.set(o.evaluate(t),0),r.set(n.values,i),a=0}else if(t>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-t)<.001)return n.times.length-1;s[s.length-1]=t,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(t),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-t)<.001)return c;if(n.times[c]<t&&n.times[c+1]>t){s.set(n.times.slice(0,c+1),0),s[c+1]=t,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(t),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,t){let e=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=ae.parseTrackName(o.name),c=ae.findNode(t,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){e.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(qs)}let l=c.morphTargetInfluences.length,h=c.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let d;if(i[c.uuid]===void 0){d=o.clone();let f=new d.ValueBufferType(l*d.times.length);for(let p=0;p<d.times.length;p++)f[p*l+h]=d.values[p];d.name=(a.nodeName||"")+".morphTargetInfluences",d.values=f,i[c.uuid]=d,e.push(d);continue}let u=o.createInterpolant(new o.ValueBufferType(1));d=i[c.uuid];for(let f=0;f<d.times.length;f++)d.values[f*l+h]=u.evaluate(d.times[f]);for(let f=0;f<o.times.length;f++){let p=this.insertKeyframe(d,o.times[f]);d.values[p*l+h]=o.values[f]}}return n.tracks=e,n},toFloat32BufferAttribute:function(n){let t=new ye(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return t.array.set(n.array),t;for(let e=0,i=n.count;e<i;e++)for(let s=0;s<n.itemSize;s++)t.setComponent(e,s,n.getComponent(e,s));return t}};var wl=n=>(Math.abs(n)<1e-9?0:n).toFixed(4);function sd(n,t="Roomwalk"){let{pts:e,yFloor:i,yCeil:s}=n,r=s-i,o=(p,_,g)=>[p,-_,g-i],a=[],c=(p,_)=>{a.push(String(p),String(_))},l=(p,_)=>{c(p,wl(_[0])),c(p+10,wl(_[1])),c(p+20,wl(_[2]))};c(0,"SECTION"),c(2,"HEADER"),c(9,"$ACADVER"),c(1,"AC1009"),c(9,"$INSUNITS"),c(70,6),c(0,"ENDSEC"),c(0,"SECTION"),c(2,"TABLES"),c(0,"TABLE"),c(2,"LAYER"),c(70,5),[["WALLS",7],["FLOOR",8],["CEILING",9],["OUTLINE",3],["LABELS",2]].forEach(([p,_])=>{c(0,"LAYER"),c(2,p),c(70,0),c(62,_),c(6,"CONTINUOUS")}),c(0,"ENDTAB"),c(0,"ENDSEC"),c(0,"SECTION"),c(2,"ENTITIES");let h=(p,_,g,m,M)=>{c(0,"3DFACE"),c(8,p),l(10,_),l(11,g),l(12,m),l(13,M||m)},d=e.length;for(let p=0;p<d;p++){let _=e[p],g=e[(p+1)%d];h("WALLS",o(_[0],_[1],i),o(g[0],g[1],i),o(g[0],g[1],s),o(_[0],_[1],s))}for(let p of bl(e))h("FLOOR",o(e[p[0]][0],e[p[0]][1],i),o(e[p[1]][0],e[p[1]][1],i),o(e[p[2]][0],e[p[2]][1],i)),h("CEILING",o(e[p[0]][0],e[p[0]][1],s),o(e[p[1]][0],e[p[1]][1],s),o(e[p[2]][0],e[p[2]][1],s));c(0,"POLYLINE"),c(8,"OUTLINE"),c(66,1),c(70,1),l(10,[0,0,0]);for(let p of e){let _=o(p[0],p[1],i);c(0,"VERTEX"),c(8,"OUTLINE"),l(10,[_[0],_[1],0])}c(0,"SEQEND"),c(8,"OUTLINE");let u=e.reduce((p,_)=>p+_[0],0)/d,f=e.reduce((p,_)=>p+_[1],0)/d;return n.edges.forEach(p=>{let _=(p.a[0]+p.b[0])/2,g=(p.a[1]+p.b[1])/2,m=u-_,M=f-g,v=Math.hypot(m,M)||1,x=o(_+m/v*.25,g+M/v*.25,i);c(0,"TEXT"),c(8,"LABELS"),l(10,[x[0],x[1],0]),c(40,.2),c(1,p.label),c(72,1),l(11,[x[0],x[1],0])}),c(0,"ENDSEC"),c(0,"EOF"),a.join(`
`)+`
`}function bl(n){let t=n.length,e=[...Array(t).keys()];ni(n)<0&&e.reverse();let i=[],s=(a,c,l)=>(c[0]-a[0])*(l[1]-a[1])-(c[1]-a[1])*(l[0]-a[0]),r=(a,c,l,h)=>s(c,l,a)>=0&&s(l,h,a)>=0&&s(h,c,a)>=0,o=0;for(;e.length>3&&o++<1e4;){let a=!1;for(let c=0;c<e.length;c++){let l=e[(c+e.length-1)%e.length],h=e[c],d=e[(c+1)%e.length],u=n[l],f=n[h],p=n[d];if(s(u,f,p)<=1e-12)continue;let _=!0;for(let g of e)if(!(g===l||g===h||g===d)&&r(n[g],u,f,p)){_=!1;break}if(_){i.push([l,h,d]),e.splice(c,1),a=!0;break}}if(!a)break}return e.length===3&&i.push([e[0],e[1],e[2]]),i}function rd(n,t="Room"){let{pts:e}=n,i=e.map(E=>E[0]),s=e.map(E=>E[1]),r=Math.min(...i,0),o=Math.max(...i,0),a=Math.min(...s,0),c=Math.max(...s,0),l=.6,h=o-r+l*2,d=c-a+l*2,u=800/Math.max(h,d),f=E=>((E-r+l)*u).toFixed(1),p=E=>((E-a+l)*u).toFixed(1),_=Math.round(h*u),g=Math.round(d*u),m=e.map(E=>`${f(E[0])},${p(E[1])}`).join(" "),M=e.reduce((E,A)=>E+A[0],0)/e.length,v=e.reduce((E,A)=>E+A[1],0)/e.length,x=E=>String(E).replace(/[&<>"]/g,A=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[A]),S=n.edges.map(E=>{let A=(E.a[0]+E.b[0])/2,I=(E.a[1]+E.b[1])/2,w=M-A,y=v-I,P=Math.hypot(w,y)||1;return`<text x="${f(A+w/P*.32)}" y="${p(I+y/P*.32)}" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="26" font-weight="700" fill="#1b2430">${x(E.label)}</text>`}).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${_} ${g}" width="${_}" height="${g}">
  <title>${x(t)} floor plan</title>
  <desc>Outline from a 360 photo. Scale is approximate; add real measurements.</desc>
  <rect width="100%" height="100%" fill="#ffffff"/>
  <polygon points="${m}" fill="#eef3f8" stroke="#1b2430" stroke-width="5" stroke-linejoin="round"/>
  ${S}
  <circle cx="${f(0)}" cy="${p(0)}" r="7" fill="#e6a100" stroke="#1b2430" stroke-width="2"/>
  <text x="${f(0)}" y="${(parseFloat(p(0))-14).toFixed(1)}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#5a6572">photo spot</text>
</svg>
`}var or=null;function Ky(){if(or)return or;or=new Uint32Array(256);for(let n=0;n<256;n++){let t=n;for(let e=0;e<8;e++)t=t&1?3988292384^t>>>1:t>>>1;or[n]=t>>>0}return or}function Qy(n){let t=Ky(),e=4294967295;for(let i=0;i<n.length;i++)e=t[(e^n[i])&255]^e>>>8;return(e^4294967295)>>>0}function tv(n){let t=n.getHours()<<11|n.getMinutes()<<5|n.getSeconds()>>1,e=n.getFullYear()-1980<<9|n.getMonth()+1<<5|n.getDate();return[t&65535,e&65535]}function Co(n,t=new Date){let e=new TextEncoder,[i,s]=tv(t),r=[],o=[],a=0;for(let h of n){let d=e.encode(h.name),u=typeof h.data=="string"?e.encode(h.data):h.data,f=Qy(u),p=new DataView(new ArrayBuffer(30));p.setUint32(0,67324752,!0),p.setUint16(4,20,!0),p.setUint16(6,2048,!0),p.setUint16(8,0,!0),p.setUint16(10,i,!0),p.setUint16(12,s,!0),p.setUint32(14,f,!0),p.setUint32(18,u.length,!0),p.setUint32(22,u.length,!0),p.setUint16(26,d.length,!0),p.setUint16(28,0,!0),r.push(p.buffer,d,u);let _=new DataView(new ArrayBuffer(46));_.setUint32(0,33639248,!0),_.setUint16(4,20,!0),_.setUint16(6,20,!0),_.setUint16(8,2048,!0),_.setUint16(10,0,!0),_.setUint16(12,i,!0),_.setUint16(14,s,!0),_.setUint32(16,f,!0),_.setUint32(20,u.length,!0),_.setUint32(24,u.length,!0),_.setUint16(28,d.length,!0),_.setUint32(42,a,!0),o.push(_.buffer,d),a+=30+d.length+u.length}let c=0;for(let h of o)c+=h.byteLength;let l=new DataView(new ArrayBuffer(22));return l.setUint32(0,101010256,!0),l.setUint16(8,n.length,!0),l.setUint16(10,n.length,!0),l.setUint32(12,c,!0),l.setUint32(16,a,!0),new Blob([...r,...o,l.buffer],{type:"application/zip"})}var ev=()=>new Promise(n=>setTimeout(n,0));function nv(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}async function iv(n,t,e,{ppm:i=256,maxSide:s=2048,onProgress:r=()=>{}}={}){let o=t.width,a=t.height,c=t.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,o,a),l=ju(c,e),h=[0,0,0],d=[0,0,0],{pts:u,yFloor:f,yCeil:p}=n,_=n.unwarp||[1,0,0,1],g=p-f,m=[],M=u.length+2,v=0,x=async(L,R,N)=>{let j=nv(L,R),K=j.getContext("2d"),rt=K.createImageData(L,R),Tt=rt.data;for(let Z=0;Z<R;Z++){for(let it=0;it<L;it++){N(it,Z,d),l(_[0]*d[0]+_[1]*d[2],d[1],_[2]*d[0]+_[3]*d[2],h);let ht=(Z*L+it)*4;Tt[ht]=h[0],Tt[ht+1]=h[1],Tt[ht+2]=h[2],Tt[ht+3]=255}(Z&63)===63&&await ev()}return K.putImageData(rt,0,0),j};for(let L=0;L<u.length;L++){let R=u[L],N=u[(L+1)%u.length],j=Math.hypot(N[0]-R[0],N[1]-R[1]),K=Math.min(i,s/Math.max(j,g)),rt=Math.max(16,Math.round(j*K)),Tt=Math.max(16,Math.round(g*K)),Z=await x(rt,Tt,(it,ht,q)=>{let at=(it+.5)/rt;q[0]=R[0]+(N[0]-R[0])*at,q[1]=p-(ht+.5)/Tt*g,q[2]=R[1]+(N[1]-R[1])*at});m.push({kind:"wall",index:L,name:"Wall"+n.edges[L].label,canvas:Z,a:R,b:N}),r(++v/M,"Wall "+n.edges[L].label)}let S=u.map(L=>L[0]),E=u.map(L=>L[1]),A=Math.min(...S),I=Math.max(...S),w=Math.min(...E),y=Math.max(...E),P=I-A,V=y-w,H=Math.min(i,s/Math.max(P,V)),O=Math.max(16,Math.round(P*H)),W=Math.max(16,Math.round(V*H)),X={minx:A,minz:w,bw:P,bh:V};for(let[L,R,N]of[["floor",f,"Floor"],["ceiling",p,"Ceiling"]]){let j=await x(O,W,(K,rt,Tt)=>{Tt[0]=A+(K+.5)/O*P,Tt[1]=R,Tt[2]=w+(rt+.5)/W*V});m.push({kind:L,name:N,canvas:j,bbox:X}),r(++v/M,N)}return m}function ad(n,t){let e=n.yFloor,i=0,s=n.yCeil-e,r=Math.sign(ni(n.pts))||1;if(t.kind==="wall"){let{a:_,b:g}=t,m=[_[0],i,_[1],g[0],i,g[1],g[0],s,g[1],_[0],s,_[1]],M=[0,1,1,1,1,0,0,0],v=r>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];return{positions:m,uvs:M,indices:v}}let o=t.kind==="floor"?i:s,a=t.kind==="floor"?1:-1,{minx:c,minz:l,bw:h,bh:d}=t.bbox,u=[],f=[];for(let _ of n.pts)u.push(_[0],o,_[1]),f.push((_[0]-c)/h,(_[1]-l)/d);let p=[];for(let _ of bl(n.pts)){let[g,m,M]=_,v=u[m*3]-u[g*3],x=u[m*3+2]-u[g*3+2],S=u[M*3]-u[g*3],E=u[M*3+2]-u[g*3+2],A=x*S-v*E;p.push(...A*a>=0?[g,m,M]:[g,M,m])}return{positions:u,uvs:f,indices:p}}function sv(n,t){let e=new xn;e.name="Room";for(let i of t){let s=ad(n,i),r=new ze;r.setAttribute("position",new fe(s.positions,3)),r.setAttribute("uv",new fe(s.uvs,2)),r.setIndex(s.indices),r.computeVertexNormals();let o=new ms(i.canvas);o.flipY=!1,o.colorSpace=Ue,o.userData.mimeType="image/jpeg";let a=new xe(r,new Vn({map:o,side:Ge}));a.name=i.name,e.add(a)}return e}async function rv(n,t){let e=sv(n,t),i=await new Ci().parseAsync(e,{binary:!0});return e.traverse(s=>{s.isMesh&&(s.geometry.dispose(),s.material.map.dispose(),s.material.dispose())}),new Uint8Array(i)}function ov(n,t,e){let i=["# Exported by Roomwalk. Units: metres, Y up, floor at Y = 0.",`mtllib ${e}.mtl`],s=["# Roomwalk materials"],r=1,o=1;for(let a of t){let c=ad(n,a),l=a.name;s.push(`newmtl ${l}`,"Ka 1 1 1","Kd 1 1 1","illum 1",`map_Kd ${e}_${l}.jpg`,""),i.push(`o ${l}`,`usemtl ${l}`);for(let h=0;h<c.positions.length;h+=3)i.push(`v ${c.positions[h].toFixed(5)} ${c.positions[h+1].toFixed(5)} ${c.positions[h+2].toFixed(5)}`);for(let h=0;h<c.uvs.length;h+=2)i.push(`vt ${c.uvs[h].toFixed(5)} ${(1-c.uvs[h+1]).toFixed(5)}`);for(let h=0;h<c.indices.length;h+=3){let d=[c.indices[h],c.indices[h+1],c.indices[h+2]];i.push("f "+d.map(u=>`${r+u}/${o+u}`).join(" "))}r+=c.positions.length/3,o+=c.uvs.length/2}return{obj:i.join(`
`)+`
`,mtl:s.join(`
`)+`
`}}function Io(n){return String(n||"room").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"room"}async function od(n){return new Uint8Array(await n.arrayBuffer())}function av(n,t,e,i){let s=t||{},r=n.measured,o=[];if(s.height&&o.push(`${Number(i).toFixed(2)} m floor to ceiling`),r&&s.long&&o.push(`${r.long.toFixed(2)} m along the longer side`),r&&s.short&&o.push(`${r.short.toFixed(2)} m across the shorter side`),o.length===3)return[`Sized to the measurements entered in Roomwalk: ${o.join(", ")} (sides wall to wall).`];let a=`an assumed camera height of ${(e??1.5).toFixed(2)} m, which gives a ceiling height of ${i} m`;return o.length?[`Sized to the measurements entered in Roomwalk: ${o.join(", ")} (sides wall to wall).`,s.height?"The rest is in proportion from the photo.":`The height is a guess, from ${a}.`]:[`Scale is approximate. It comes from ${a}.`,"To make it exact, enter measured sizes in Room settings and export again."]}async function cd({name:n,geom:t,panoCanvas:e,tilt:i,camH:s,measure:r,onProgress:o=()=>{}}){let a=Io(n),c=await iv(t,e,i,{onProgress:(_,g)=>o(_*.7,"Baking "+g)});o(.72,"Building 3D model");let l=await rv(t,c),{obj:h,mtl:d}=ov(t,c,a);o(.82,"Packing textures");let u=[];u.push({name:`${a}.glb`,data:l}),u.push({name:`${a}.obj`,data:h}),u.push({name:`${a}.mtl`,data:d});for(let _ of c)u.push({name:`${a}_${_.name}.jpg`,data:await od(await ii(_.canvas,"image/jpeg",.9))});o(.94,"Drawing plan"),u.push({name:`${a}.dxf`,data:sd(t,n)}),u.push({name:`${a}-plan.svg`,data:rd(t,n)}),u.push({name:`${a}-panorama.jpg`,data:await od(await ii(e,"image/jpeg",.92))});let f=t.height.toFixed(2);u.push({name:"README.txt",data:[`Roomwalk export: ${n}`,"",`${a}.glb          textured 3D room (open in Blender, Windows 3D Viewer, Quick Look, most web viewers)`,`${a}.obj/.mtl    the same room for tools that read OBJ (keep the .jpg textures beside them)`,`${a}.dxf          walls, floor and ceiling as 3D faces plus the footprint and wall letters (CAD)`,`${a}-plan.svg    floor plan with wall letters A, B, C... and the photo spot`,`${a}-panorama.jpg the 360 photo the room was built from`,"","Units are metres. GLB/OBJ: Y is up, floor at Y = 0. DXF: Z is up, floor at Z = 0.","Walls face into the room, so from outside the near walls are see-through (a dollhouse view).","",...av(t,r,s,f),"Furniture and other objects are only painted onto the walls and floor, they are not 3D.",""].join(`
`)}),o(.98,"Zipping");let p=Co(u);return o(1,"Done"),p}var ar=.0015,Ii=[96,192,384];function Sl(n){let[t,e,i,s]=n,r=t*t,o=e*e,a=i*i,c=t*e,l=t*i,h=e*i,d=s*t,u=s*e,f=s*i;return Float64Array.of(1-2*(o+a),2*(c-f),2*(l+u),2*(c+f),1-2*(r+a),2*(h-d),2*(l-u),2*(h+d),1-2*(r+o))}function hr(n,t,e,i=new Float64Array(9)){let s=n*n+t*t+e*e,r,o;if(s<1e-12)r=1-s/6,o=.5-s/24;else{let a=Math.sqrt(s);r=Math.sin(a)/a,o=(1-Math.cos(a))/s}return i[0]=1+o*(-e*e-t*t),i[1]=-r*e+o*n*t,i[2]=r*t+o*n*e,i[3]=r*e+o*n*t,i[4]=1+o*(-e*e-n*n),i[5]=-r*n+o*t*e,i[6]=-r*t+o*n*e,i[7]=r*n+o*t*e,i[8]=1+o*(-t*t-n*n),i}function ur(n,t,e=new Float64Array(9)){for(let i=0;i<3;i++)for(let s=0;s<3;s++)e[i*3+s]=n[i*3]*t[s]+n[i*3+1]*t[3+s]+n[i*3+2]*t[6+s];return e}function cv(n,t,e){let{w:i,h:s,data:r}=n,o=i/t,a=s/e,c=new Float32Array(t*e);for(let l=0;l<e;l++){let h=Math.floor(l*a),d=Math.max(h+1,Math.min(s,Math.round((l+1)*a)));for(let u=0;u<t;u++){let f=Math.floor(u*o),p=Math.max(f+1,Math.min(i,Math.round((u+1)*o))),_=0,g=0;for(let m=h;m<d;m++)for(let M=f;M<p;M++){let v=(m*i+M)*4;_+=.299*r[v]+.587*r[v+1]+.114*r[v+2],g++}c[l*t+u]=_/g}}return c}function lv(n,t,e){let i=t>>1,s=e>>1,r=new Float32Array(i*s);for(let o=0;o<s;o++)for(let a=0;a<i;a++)r[o*i+a]=(n[2*o*t+2*a]+n[2*o*t+2*a+1]+n[(2*o+1)*t+2*a]+n[(2*o+1)*t+2*a+1])/4;return r}function cr(n,t,e,i){let s=new Float32Array(t*e),r=new Float32Array(t*e),o=2*i+1;for(let a=0;a<e;a++){let c=0;for(let l=-i;l<=i;l++)c+=n[a*t+Math.min(t-1,Math.max(0,l))];for(let l=0;l<t;l++)s[a*t+l]=c/o,c+=n[a*t+Math.min(t-1,l+i+1)]-n[a*t+Math.max(0,l-i)]}for(let a=0;a<t;a++){let c=0;for(let l=-i;l<=i;l++)c+=s[Math.min(e-1,Math.max(0,l))*t+a];for(let l=0;l<e;l++)r[l*t+a]=c/o,c+=s[Math.min(e-1,l+i+1)*t+a]-s[Math.max(0,l-i)*t+a]}return r}function hv(n,t,e,i){let s=Math.max(1,Math.round(i)),r=cr(cr(n,t,e,s),t,e,s),o=new Float32Array(t*e),a=new Float32Array(t*e);for(let h=0;h<t*e;h++)o[h]=n[h]-r[h],a[h]=o[h]*o[h];let c=cr(cr(a,t,e,s),t,e,s),l=new Float32Array(t*e);for(let h=0;h<t*e;h++)l[h]=o[h]/(Math.sqrt(Math.max(0,c[h]))+6);return cr(l,t,e,1)}function uv(n){let t=Math.max(n.w,n.h),i=Ii[Ii.length-1]/t,s=Math.max(8,Math.round(n.w*i)),r=Math.max(8,Math.round(n.h*i)),o=cv(n,s,r),a=s,c=r,l=[];for(let h=Ii.length-1;h>=0;h--)l[h]={w:a,h:c,G:o,N:hv(o,a,c,.045*Math.max(a,c)),long:Math.max(a,c)},h>0&&(o=lv(o,a,c),a>>=1,c>>=1);return l}function dr(n,t,e,i,s){let r=i-.5,o=s-.5,a=Math.floor(r),c=Math.floor(o),l=r-a,h=o-c,d=a<0?0:a>=t?t-1:a,u=a+1<0?0:a+1>=t?t-1:a+1,f=c<0?0:c>=e?e-1:c,p=c+1<0?0:c+1>=e?e-1:c+1;return(n[f*t+d]*(1-l)+n[f*t+u]*l)*(1-h)+(n[p*t+d]*(1-l)+n[p*t+u]*l)*h}function dv(n,t,e,i,s,r){let o=n.w,a=n.h,c=t.w,l=t.h,h=new Float64Array(9);for(let v=0;v<3;v++)for(let x=0;x<3;x++)h[v*3+x]=i[0*3+v]*e[0*3+x]+i[1*3+v]*e[1*3+x]+i[2*3+v]*e[2*3+x];let d=Math.max(1,Math.round(Math.sqrt(o*a/(r*2.2)))),u=c*.04,f=l*.04,p=[],_=[],g=[],m=[];for(let v=d/2;v<a;v+=d)for(let x=d/2;x<o;x+=d){let S=x-o/2,E=-(v-a/2),A=h[6]*S+h[7]*E-h[8]*s;if(A>-.001*s)continue;let I=h[0]*S+h[1]*E-h[2]*s,w=h[3]*S+h[4]*E-h[5]*s,y=c/2+s*I/-A,P=l/2-s*w/-A;y<u||y>c-u||P<f||P>l-f||(p.push(S),_.push(E),g.push(dr(n.N,o,a,x,v)),m.push(dr(n.G,o,a,x,v)))}let M=p.length;if(M>r){let v=M/r,x=[],S=[],E=[],A=[];for(let I=0;I<r;I++){let w=Math.floor(I*v);x.push(p[w]),S.push(_[w]),E.push(g[w]),A.push(m[w])}return{n:r,xs:Float64Array.from(x),ys:Float64Array.from(S),a:Float64Array.from(E),ga:Float64Array.from(A)}}return{n:M,xs:Float64Array.from(p),ys:Float64Array.from(_),a:Float64Array.from(g),ga:Float64Array.from(m)}}function lr(n,t,e,i,s,r,o){let a=s.w,c=s.h,l=s.N,h=new Float64Array(9);for(let f=0;f<3;f++)for(let p=0;p<3;p++)h[f*3+p]=e[f]*t[p]+e[3+f]*t[3+p]+e[6+f]*t[6+p];let d=a*.02,u=c*.02;for(let f=0;f<n.n;f++){let p=n.xs[f],_=n.ys[f],g=h[6]*p+h[7]*_-h[8]*i;if(g>-.001*i){r[f]=0,o&&(o[f]=0);continue}let m=h[0]*p+h[1]*_-h[2]*i,M=h[3]*p+h[4]*_-h[5]*i,v=a/2+i*m/-g,x=c/2-i*M/-g;if(v<d||v>a-d||x<u||x>c-u){r[f]=0,o&&(o[f]=0);continue}r[f]=n.a[f]-dr(l,a,c,v,x),o&&(o[f]=1)}}function El(n,t,e){let i=new Float64Array(e*e);for(let o=0;o<e;o++)for(let a=0;a<=o;a++){let c=n[o*e+a];for(let l=0;l<a;l++)c-=i[o*e+l]*i[a*e+l];if(o===a){if(c<=1e-12)return null;i[o*e+o]=Math.sqrt(c)}else i[o*e+a]=c/i[a*e+a]}let s=new Float64Array(e);for(let o=0;o<e;o++){let a=t[o];for(let c=0;c<o;c++)a-=i[o*e+c]*s[c];s[o]=a/i[o*e+o]}let r=new Float64Array(e);for(let o=e-1;o>=0;o--){let a=s[o];for(let c=o+1;c<e;c++)a-=i[c*e+o]*r[c];r[o]=a/i[o*e+o]}return r}var Do=.6,fv=n=>{let t=n/Do;return Do*Do*Math.log1p(t*t)},ld=new WeakMap;function pv(n){let t=ld.get(n);return t||(t=uv(n),ld.set(n,t)),t}function gd(n,t,e,i,s,r){let o=n.w,a=n.h,c=t.w,l=t.h,h=new Float64Array(9);for(let x=0;x<3;x++)for(let S=0;S<3;S++)h[x*3+S]=i[0*3+x]*e[0*3+S]+i[1*3+x]*e[1*3+S]+i[2*3+x]*e[2*3+S];let d=Math.max(1,Math.round(Math.sqrt(o*a/(r*3)))),u=o*.03,f=a*.03,p=Math.max(8,c*.3),_=Math.max(8,l*.3),g=[],m=[],M=[];for(let x=d/2;x<a-f;x+=d)if(!(x<f))for(let S=d/2;S<o-u;S+=d){if(S<u)continue;let E=S-o/2,A=-(x-a/2),I=h[6]*E+h[7]*A-h[8]*s;if(I>-.001*s)continue;let w=c/2+s*(h[0]*E+h[1]*A-h[2]*s)/-I,y=l/2-s*(h[3]*E+h[4]*A-h[5]*s)/-I;w<-p||w>c+p||y<-_||y>l+_||(g.push(E),m.push(A),M.push(dr(n.N,o,a,S,x)))}let v=Array.from(M.keys()).sort((x,S)=>Math.abs(M[S])-Math.abs(M[x])).slice(0,r);return{n:v.length,xs:Float64Array.from(v,x=>g[x]),ys:Float64Array.from(v,x=>m[x]),a:Float64Array.from(v,x=>M[x])}}var hd=new Float64Array(9),Po=new Float64Array(9),mv=new Float64Array(9),Sn=new Float64Array(4),si=2.2,gv=.1;function ud(n,t,e,i,s,r,o,a){hr(i,s,r,hd),ur(hd,e,Po);let c=mv;for(let M=0;M<3;M++)for(let v=0;v<3;v++)c[M*3+v]=Po[M]*t[v]+Po[3+M]*t[3+v]+Po[6+M]*t[6+v];let l=a.w,h=a.h,d=a.N,u=l*.03,f=h*.03,p=0,_=0,g=0,m=0;for(let M=0;M<n.n;M++){let v=n.xs[M],x=n.ys[M],S=c[6]*v+c[7]*x-c[8]*o;if(S>-.001*o)continue;let E=l/2+o*(c[0]*v+c[1]*x-c[2]*o)/-S,A=h/2-o*(c[3]*v+c[4]*x-c[5]*o)/-S;if(E<u||E>l-u||A<f||A>h-f)continue;let I=n.a[M],w=dr(d,l,h,E,A);I=I>si?si:I<-si?-si:I,w=w>si?si:w<-si?-si:w,p+=I*w,_+=I*I,g+=w*w,m++}Sn[0]=p,Sn[1]=_,Sn[2]=g,Sn[3]=m}function dd(){let n=Sn[3];return n<30?1:1-Sn[0]/Math.sqrt(Sn[1]*Sn[2]+1e-9)*(n/(n+60))}function _d(n,t,e,i,s,r){if(n.n<40)return null;let o=Math.round(r.yaw/r.yawStep),a=r.tilt>0?Math.round(r.tilt/r.tiltStep):0,c=[],l=[],h=[],d=0,u=(O,W,X)=>gv*((W/(r.priceYaw*Et))**2+(O/(r.priceTilt*Et))**2+(X/(r.priceTilt*Et))**2);for(let O=-o;O<=o;O++)for(let W=-a;W<=a;W++)for(let X=-a;X<=a;X++){let L=O*r.yawStep*Et,R=W*r.tiltStep*Et,N=X*r.tiltStep*Et;ud(n,t,e,R,L,N,i,s),O===0&&W===0&&X===0&&(d=l.length),c.push([R,L,N]),h.push(Sn[3]),l.push(dd()+u(R,L,N))}let f=0,p=1/0;for(let O=0;O<l.length;O++)l[O]<p&&(p=l[O],f=O);let _=l[d],g=Float64Array.from(l).sort(),m=g[g.length>>1],M=1/0,v=Math.max(3*Et,1.5*r.yawStep*Et),x=1.5*r.tiltStep*Et;for(let O=0;O<l.length;O++)Math.abs(c[O][1]-c[f][1])<v&&Math.abs(c[O][0]-c[f][0])<x&&Math.abs(c[O][2]-c[f][2])<x||l[O]<M&&(M=l[O]);let[S,E,A]=c[f],I=h[f],w=r.yawStep/2*Et,y=r.tiltStep/2*Et,P=S,V=E,H=A;for(let O=-1;O<=1;O++)for(let W=-1;W<=(a?1:-1);W++)for(let X=-1;X<=(a?1:-1);X++){if(!O&&!W&&!X)continue;let L=P+W*y,R=V+O*w,N=H+X*y;ud(n,t,e,L,R,N,i,s);let j=dd()+u(L,R,N);j<p&&(p=j,S=L,E=R,A=N,I=Sn[3])}return{e:Float64Array.of(S,E,A),c:p,c0:_,cMed:m,q:Math.max(0,Math.min(1,1-p)),gap:M-p,n:I}}function Lo(n,t,e,i,s){let r=t.length,o=n.map(h=>[-h[2],-h[5],-h[8]]),a=t.map(h=>Math.atan(Math.hypot(h.w,h.h)/2/(Math.max(h.w,h.h)/2/Math.tan(e*Et/2)))),c=[],l=new Set;for(let h=0;h<r;h++){let d=[];for(let u=0;u<r;u++){if(u===h)continue;let f=o[h][0]*o[u][0]+o[h][1]*o[u][1]+o[h][2]*o[u][2],p=Math.acos(Math.max(-1,Math.min(1,f)));p<.92*(a[h]+a[u])+s*Et&&d.push([u,p])}d.sort((u,f)=>u[1]-f[1]);for(let[u]of d.slice(0,i)){let f=Math.min(h,u),p=Math.max(h,u),_=f*8192+p;l.has(_)||(l.add(_),c.push([f,p]))}}return c}function _v(n,t,e){let i=3*n,s=t.map(c=>c.w),r=new Float64Array(i),o=(1.5*Et)**2,a=new Float64Array(t.length);for(let c=0;c<7;c++){let l=new Float64Array(i*i),h=new Float64Array(i);t.forEach((p,_)=>{for(let g=0;g<3;g++){let m=3*p.i+g,M=3*p.j+g,v=s[_];l[m*i+m]+=v,l[M*i+M]+=v,l[m*i+M]-=v,l[M*i+m]-=v,h[M]+=v*p.e[g],h[m]-=v*p.e[g]}});for(let p=0;p<i;p++)l[p*i+p]+=e;let d=El(l,h,i);if(!d)break;r=d,t.forEach((p,_)=>{let g=0;for(let m=0;m<3;m++){let M=r[3*p.j+m]-r[3*p.i+m]-p.e[m];g+=M*M}a[_]=Math.sqrt(g)});let u=Float64Array.from(a).sort()[a.length>>1]||0,f=c>=4?Math.max(3*Et,3*u):1/0;t.forEach((p,_)=>{s[_]=a[_]>f?0:p.w/(1+a[_]*a[_]/o)})}return r}var xv=n=>Math.min(2.5,(n.q/.5)**2)*Math.min(1.6,Math.max(.4,Math.sqrt(n.n/160)))*Math.min(1,Math.max(.15,n.gap/.12));async function fd(n,t,e,i,s,r,o,a,c){let l=[];for(let h of i){let d=0;for(let u=0;u<s.length;u++){let[f,p]=s[u],_=a(h,f,o),g=gd(n[f][o],n[p][o],t[f],t[p],_,r.samples),m=_d(g,t[f],t[p],_,n[p][o],r);d+=m?m.c:1}l.push([h,s.length?d/s.length:1/0]),await c()}return l}function pd(n){let t=0;for(let a=1;a<n.length;a++)n[a][1]<n[t][1]&&(t=a);if(t===0||t===n.length-1)return n[t][0];let[e,i,s]=[n[t-1][1],n[t][1],n[t+1][1]],r=n[t+1][0]-n[t][0],o=e-2*i+s;return o>1e-12?n[t][0]+Math.max(-r,Math.min(r,r/2*(e-s)/o)):n[t][0]}var md={yaw:10,yawStep:2.5,tilt:2,tiltStep:2,samples:420,priceYaw:7,priceTilt:3};function yv(n,t,e,i){let s=n.length,r=[];for(let[u,f]of i){let p=n[u],_=n[f],g=e[u],m=e[f],M=new Float64Array(9);for(let y=0;y<3;y++)for(let P=0;P<3;P++)M[y*3+P]=t[f][0*3+y]*t[u][0*3+P]+t[f][1*3+y]*t[u][1*3+P]+t[f][2*3+y]*t[u][2*3+P];let v=Math.max(2,Math.round(Math.sqrt(p.w*p.h/900))),x=[[],[],[]],S=[],E=_.w*.04,A=_.h*.04,I=(p.w/2)**2+(p.h/2)**2,w=(_.w/2)**2+(_.h/2)**2;for(let y=v/2;y<p.h;y+=v)for(let P=v/2;P<p.w;P+=v){let V=P-p.w/2,H=-(y-p.h/2),O=M[6]*V+M[7]*H-M[8]*g;if(O>-.001*g)continue;let W=m*(M[0]*V+M[1]*H-M[2]*g)/-O,X=m*(M[3]*V+M[4]*H-M[5]*g)/-O,L=_.w/2+W,R=_.h/2-X;if(L<E||L>_.w-E||R<A||R>_.h-A)continue;let N=(Math.floor(y)*p.w+Math.floor(P))*4,j=(Math.floor(R)*_.w+Math.floor(L))*4,K=!0;for(let rt=0;rt<3;rt++){let Tt=p.data[N+rt],Z=_.data[j+rt];if(Tt<14||Tt>238||Z<14||Z>238){K=!1;break}}if(K){for(let rt=0;rt<3;rt++)x[rt].push(Math.log(_.data[j+rt])-Math.log(p.data[N+rt]));S.push((W*W+X*X)/w-(V*V+H*H)/I)}}S.length>=60&&r.push({i:u,j:f,e:x,dr:S})}let o=u=>{let f=Float64Array.from(u).sort();return f[f.length>>1]},a=u=>{let f=0,p=0;for(let _ of r){let g=_.e[1].map((M,v)=>M+u*_.dr[v]),m=o(g);f+=o(g.map(M=>Math.abs(M-m)))*g.length,p+=g.length}return p?f/p:1/0},c=0;if(r.length>=4){let u=[];for(let p=0;p<=.8+1e-9;p+=.05)u.push([p,a(p)]);let f=0;for(let p=1;p<u.length;p++)u[p][1]<u[f][1]&&(f=p);if(c=u[f][0],f>0&&f<u.length-1){let[p,_,g]=[u[f-1][1],u[f][1],u[f+1][1]],m=p-2*_+g;m>1e-12&&(c+=Math.max(-.05,Math.min(.05,.05/2*(p-g)/m)))}u[0][1]-a(c)<.004&&(c=0)}let l=new Float64Array(s*s),h=[new Float64Array(s),new Float64Array(s),new Float64Array(s)];for(let u of r){let f=u.dr.length,p=Math.min(f,400),{i:_,j:g}=u;l[_*s+_]+=p,l[g*s+g]+=p,l[_*s+g]-=p,l[g*s+_]-=p;for(let m=0;m<3;m++){let M=o(u.e[m].map((v,x)=>v+c*u.dr[x]));h[m][_]+=p*M,h[m][g]-=p*M}}let d=new Float64Array(3*s).fill(1);if(r.length){for(let u=0;u<s;u++)l[u*s+u]+=2;for(let u=0;u<3;u++){let f=El(Float64Array.from(l),h[u],s);if(f)for(let p=0;p<s;p++)d[3*p+u]=Math.min(3.3,Math.max(.3,Math.exp(f[p])))}}return{gains:d,vig:c}}function vv(n,t=4){let e=Math.ceil(n.w/t),i=Math.ceil(n.h/t),s=new Float32Array(e*i*3),r=n.data;for(let o=0;o<i;o++){let a=Math.min(n.h,o*t+t);for(let c=0;c<e;c++){let l=Math.min(n.w,c*t+t),h=0,d=0,u=0,f=0;for(let _=o*t;_<a;_++)for(let g=c*t;g<l;g++){let m=(_*n.w+g)*4;h+=r[m],d+=r[m+1],u+=r[m+2],f++}let p=(o*e+c)*3;s[p]=h/f,s[p+1]=d/f,s[p+2]=u/f}}return{w:e,h:i,k:t,data:s}}function Mv(n){let t=typeof performance<"u"?performance.now():Date.now(),e=n.yieldFn||(()=>new Promise(i=>setTimeout(i,0)));return async()=>{(typeof performance<"u"?performance.now():Date.now())-t>40&&(await e(),t=typeof performance<"u"?performance.now():Date.now())}}async function xd(n,t={}){let{outW:e=4096,outH:i=2048,fovGuessDeg:s=70,onProgress:r=()=>{},minFovDeg:o=45,maxFovDeg:a=125}=t,c=Mv(t),l=n.length;if(l<2)throw new Error("Need at least two photos to stitch.");let h=n.map(q=>q.R?Float64Array.from(q.R):Sl(q.q));r(.02,"Preparing photos");let d=[];for(let q=0;q<l;q++)d.push(pv(n[q])),await c();let u=n.map(q=>Math.max(q.w,q.h)),f=(q,at)=>u[at]/2/Math.tan(q*Et/2);r(.08,"Finding the focal length");let p=new Float64Array(3*l),_=0,g=(q,at,ft)=>f(q,at)*(d[at][ft].long/u[at]),m=q=>Lo(h,n,q,10,0),M=t.fixedFovDeg||s,v={fovCosts:[],passes:[]};if(t.align!==!1){if(!t.fixedFovDeg){let ft=Lo(h,n,s,2,6);if(ft.length>40){let It=ft.length/40;ft=Array.from({length:40},(Xt,D)=>ft[Math.floor(D*It)])}let _t=[];for(let It=o;It<=a+1e-9;It+=5)_t.push(It);let kt=ft.length?await fd(d,h,n,_t,ft,md,0,g,c):[];if(kt.length){let It=pd(kt),Xt=[];for(let Qt=It-4;Qt<=It+4+1e-9;Qt+=2)Qt>=o&&Qt<=a&&Xt.push(Qt);let D=await fd(d,h,n,Xt,ft,md,0,g,c);M=pd(D),v.fovCosts=kt}}r(.2,"Lining up the photos");let q=[{level:0,win:{yaw:12,yawStep:2,tilt:2,tiltStep:2,samples:560,priceYaw:7,priceTilt:3},per:8,slack:8},{level:0,win:{yaw:3,yawStep:1,tilt:1.5,tiltStep:1.5,samples:560,priceYaw:4,priceTilt:2},per:8,slack:4},{level:1,win:{yaw:1.5,yawStep:.75,tilt:.75,tiltStep:.75,samples:900,priceYaw:3,priceTilt:2},per:8,slack:2}],at=new Float64Array(9);for(let ft=0;ft<q.length;ft++){let _t=q[ft],kt=Lo(h,n,M,_t.per,_t.slack),It=[];for(let[D,Qt]of kt){let Lt=g(M,D,_t.level),Bt=gd(d[D][_t.level],d[Qt][_t.level],h[D],h[Qt],Lt,_t.win.samples),bt=_d(Bt,h[D],h[Qt],Lt,d[Qt][_t.level],_t.win);bt&&bt.q>.3&&bt.n>=50&&It.push({i:D,j:Qt,e:bt.e,w:xv(bt)}),await c()}let Xt=_v(l,It,.05);for(let D=0;D<l;D++)hr(Xt[3*D],Xt[3*D+1],Xt[3*D+2],at),h[D]=ur(at,h[D]);v.passes.push({pairs:kt.length,edges:It.length}),r(.2+.15*((ft+1)/q.length),"Lining up the photos")}}t.debug&&Object.assign(t.debug,{fovBase:M,...v});let x=3*l+1,S=120,E=60,A=h.map(q=>Float64Array.from(q)),I=new Float64Array(9),w=(q,at)=>(hr(at[3*q],at[3*q+1],at[3*q+2],I),ur(I,h[q],new Float64Array(9))),y=[],P=[],V=Ii.length-1,H=[7,6,5];for(let q=0;q<Ii.length;q++){if(t.align===!1&&q<Ii.length-1)continue;let at=[260,360,460][q],ft=(At,vt)=>g(M,vt,q)*Math.exp(At);for(let At=0;At<l;At++)A[At]=w(At,p);let _t=m(M*1),kt=[],It=[];for(let[At,vt]of _t){let C=dv(d[At][q],d[vt][q],A[At],A[vt],ft(_,At),at);C.n>=50&&(It.push([At,vt]),kt.push(C))}y=It,P=kt,V=q;let Xt=It.length;if(Xt===0)continue;let D=.001,Qt=t.align===!1?0:H[q],Lt=kt.map(At=>({r:new Float64Array(At.n),valid:new Uint8Array(At.n)})),Bt=(At,vt)=>{let C=0,b=[];for(let z=0;z<l;z++)b.push(w(z,At));for(let z=0;z<Xt;z++){let[tt,et]=It[z];lr(kt[z],b[tt],b[et],ft(vt,tt),d[et][q],Lt[z].r,Lt[z].valid);for(let Q=0;Q<kt[z].n;Q++)Lt[z].valid[Q]&&(C+=fv(Lt[z].r[Q]))}for(let z=0;z<3*l;z++)C+=.5*S*At[z]*At[z];return C+=.5*E*vt*vt,C},bt=Bt(p,_);for(let At=0;At<Qt;At++){let vt=new Float64Array(x*x),C=new Float64Array(x),b=[];for(let tt=0;tt<l;tt++)b.push(w(tt,p));for(let tt=0;tt<Xt;tt++){let[et,Q]=It[tt],wt=kt[tt],ut=wt.n,pt=ft(_,et),Vt=new Float64Array(ut),st=new Uint8Array(ut);lr(wt,b[et],b[Q],pt,d[Q][q],Vt,st);let Mt=new Array(7),Dt=new Float64Array(ut),Ut=new Float64Array(ut);for(let Nt=0;Nt<7;Nt++){let zt=new Float64Array(ut),Zt=b[et],U=b[Q],dt=b[et],J=b[Q],nt=pt,mt=pt;if(Nt<6){let ct=Nt<3?et:Q,Ft=Nt%3,te=Float64Array.from(p.subarray(3*ct,3*ct+3)),me=Float64Array.from(te);te[Ft]+=ar,me[Ft]-=ar;let Jt=ur(hr(te[0],te[1],te[2],I),h[ct],new Float64Array(9)),Me=ur(hr(me[0],me[1],me[2],I),h[ct],new Float64Array(9));Nt<3?(Zt=Jt,dt=Me):(U=Jt,J=Me)}else nt=pt*Math.exp(ar),mt=pt*Math.exp(-ar);lr(wt,Zt,U,nt,d[Q][q],Dt,null),lr(wt,dt,J,mt,d[Q][q],Ut,null);for(let ct=0;ct<ut;ct++)zt[ct]=(Dt[ct]-Ut[ct])/(2*ar);Mt[Nt]=zt}let yt=[3*et,3*et+1,3*et+2,3*Q,3*Q+1,3*Q+2,3*l];for(let Nt=0;Nt<ut;Nt++){if(!st[Nt])continue;let zt=1/(1+(Vt[Nt]/Do)**2);for(let Zt=0;Zt<7;Zt++){let U=Mt[Zt][Nt];if(U!==0){C[yt[Zt]]+=zt*U*Vt[Nt];for(let dt=0;dt<7;dt++)vt[yt[Zt]*x+yt[dt]]+=zt*U*Mt[dt][Nt]}}}}for(let tt=0;tt<3*l;tt++)vt[tt*x+tt]+=S,C[tt]+=S*p[tt];vt[(x-1)*x+(x-1)]+=E,C[x-1]+=E*_;let z=!1;for(let tt=0;tt<6;tt++){let et=Float64Array.from(vt);for(let st=0;st<x;st++)et[st*x+st]+=D*(vt[st*x+st]+1e-6);let Q=Float64Array.from(C,st=>-st),wt=El(et,Q,x);if(!wt){D*=10;continue}let ut=Float64Array.from(p);for(let st=0;st<3*l;st++)ut[st]+=wt[st];let pt=_+wt[x-1],Vt=Bt(ut,pt);if(Vt<bt){p.set(ut),_=pt,bt=Vt,D=Math.max(1e-6,D/3),z=!0;break}D*=5}if(r(.2+.5*((q+(At+1)/Qt)/Ii.length),"Lining up the photos"),await c(),!z)break}}let O=[];for(let q=0;q<l;q++)O.push(w(q,p));let W=2*Math.atan(Math.tan(M*Et/2)/Math.exp(_))/Et,X=n.map((q,at)=>f(M,at)*Math.exp(_)),L=[];if(y.length){let q=V;for(let at=0;at<y.length;at++){let[ft,_t]=y[at],kt=new Float64Array(P[at].n),It=new Uint8Array(P[at].n);lr(P[at],O[ft],O[_t],g(M,ft,q)*Math.exp(_),d[_t][q],kt,It);for(let Xt=0;Xt<kt.length;Xt++)It[Xt]&&L.push(Math.abs(kt[Xt]))}}L.sort((q,at)=>q-at);let R=L.length?L[Math.floor(L.length/2)]:NaN;r(.72,"Matching brightness and colour");let{gains:N,vig:j}=yv(n,O,X,Lo(O,n,W,8,0)),K=new Uint8ClampedArray(e*i*4),rt=new Float64Array(e),Tt=new Float64Array(e);for(let q=0;q<e;q++){let at=((q+.5)/e-.5)*ir;Tt[q]=Math.sin(at),rt[q]=Math.cos(at)}let Z=n.map((q,at)=>{let ft=O[at],_t=X[at],kt=[-ft[2],-ft[5],-ft[8]],It=Math.atan(Math.hypot(q.w,q.h)/2/_t)*1.04,Xt=Math.asin(Math.max(-1,Math.min(1,kt[1]))),D=Math.atan2(kt[0],-kt[2]);return{R:ft,f:_t,w:q.w,h:q.h,data:q.data,gr:N[3*at],gg:N[3*at+1],gb:N[3*at+2],low:vv(q),lat:Xt,lon:D,alpha:It,invD:1/((q.w/2)**2+(q.h/2)**2)}}),it=0,ht=64;for(let q=0;q<i;q+=ht){let at=Math.min(i,q+ht),ft=at-q,_t=new Float32Array(e*ft*8),kt=[];for(let D=q;D<at;D++)kt.push((.5-(D+.5)/i)*Math.PI);let It=kt[ft-1],Xt=kt[0];for(let D of Z){if(D.lat+D.alpha<It||D.lat-D.alpha>Xt)continue;let Qt=Math.abs(D.lat)+D.alpha>=Math.PI/2-1e-6,Lt=0,Bt=e-1,bt=!1;if(!Qt){let ct=Math.asin(Math.min(1,Math.sin(D.alpha)/Math.max(1e-6,Math.cos(D.lat)))),Ft=(D.lon-ct)/ir+.5,te=(D.lon+ct)/ir+.5;Lt=Math.floor(Ft*e)-1,Bt=Math.ceil(te*e)+1,Bt-Lt>=e?(Lt=0,Bt=e-1):bt=!0}let At=D.R,vt=At[0],C=At[3],b=At[6],z=At[1],tt=At[4],et=At[7],Q=At[2],wt=At[5],ut=At[8],pt=D.w/2,Vt=D.h/2,st=D.w,Mt=D.h,Dt=D.f,Ut=D.data,yt=D.gr,Nt=D.gg,zt=D.gb,Zt=D.invD,U=D.low,dt=U.k,J=U.w,nt=U.h,mt=U.data;for(let ct=0;ct<ft;ct++){let Ft=kt[ct];if(Ft>D.lat+D.alpha||Ft<D.lat-D.alpha)continue;let te=Math.cos(Ft),Jt=Math.sin(Ft);for(let Me=Lt;Me<=Bt;Me++){let qe=bt?(Me%e+e)%e:Me,Ui=te*Tt[qe],Ni=-te*rt[qe],an=Q*Ui+wt*Jt+ut*Ni;if(an>-.01)continue;let Is=vt*Ui+C*Jt+b*Ni,vr=z*Ui+tt*Jt+et*Ni,An=Dt*Is/-an,cn=Dt*vr/-an;if(An<=-pt+1||An>=pt-1||cn<=-Vt+1||cn>=Vt-1)continue;let ai=1-Math.max(Math.abs(An)/pt,Math.abs(cn)/Vt),Fi=ai*ai,Ps=Fi*Fi,ci=Fi+.002,li=Ps*Ps+1e-4,Ls=An+pt-.5,T=Vt-cn-.5,k=Math.floor(Ls),$=Math.floor(T),Y=Ls-k,B=T-$,lt=($*st+k)*4,xt=lt+4,Rt=lt+st*4,Ct=Rt+4,Ot=(Ls+.5)/dt-.5,Ht=(T+.5)/dt-.5;Ot=Ot<0?0:Ot>J-1?J-1:Ot,Ht=Ht<0?0:Ht>nt-1?nt-1:Ht;let St=Math.floor(Ot),Yt=Math.floor(Ht),oe=Ot-St,ce=Ht-Yt,Re=St+1<J?St+1:St,ee=Yt+1<nt?Yt+1:Yt,Pt=(Yt*J+St)*3,ln=(Yt*J+Re)*3,ie=(ee*J+St)*3,Ye=(ee*J+Re)*3,wn=j?Math.exp(j*(An*An+cn*cn)*Zt):1,we=0,hn=0,se=0,He=0,Rn=0,Pe=0;for(let Oe=0;Oe<3;Oe++){let Rf=Ut[lt+Oe]*(1-Y)+Ut[xt+Oe]*Y,Cf=Ut[Rt+Oe]*(1-Y)+Ut[Ct+Oe]*Y,$o=Rf*(1-B)+Cf*B,If=mt[Pt+Oe]*(1-oe)+mt[ln+Oe]*oe,Pf=mt[ie+Oe]*(1-oe)+mt[Ye+Oe]*oe,jo=If*(1-ce)+Pf*ce;Oe===0?(we=$o,He=jo):Oe===1?(hn=$o,Rn=jo):(se=$o,Pe=jo)}let un=we>hn?we>se?we:se:hn>se?hn:se;if(un>236){let Oe=Math.max(.03,(255-un)/19);ci*=Oe,li*=Oe}let Ce=(ct*e+qe)*8,Ds=yt*wn,Kl=Nt*wn,Ql=zt*wn;_t[Ce]+=ci*Ds*He,_t[Ce+1]+=ci*Kl*Rn,_t[Ce+2]+=ci*Ql*Pe,_t[Ce+3]+=li*Ds*(we-He),_t[Ce+4]+=li*Kl*(hn-Rn),_t[Ce+5]+=li*Ql*(se-Pe),_t[Ce+6]+=ci,_t[Ce+7]+=li}}await c()}for(let D=0;D<ft;D++)for(let Qt=0;Qt<e;Qt++){let Lt=(D*e+Qt)*8,Bt=_t[Lt+6],bt=((q+D)*e+Qt)*4;if(Bt>.001){let At=_t[Lt+7];K[bt]=_t[Lt]/Bt+_t[Lt+3]/At,K[bt+1]=_t[Lt+1]/Bt+_t[Lt+4]/At,K[bt+2]=_t[Lt+2]/Bt+_t[Lt+5]/At,K[bt+3]=255,it++}}r(.75+.25*(at/i),"Blending")}return{rgba:K,width:e,height:i,fovLongDeg:W,rotations:O,gains:N,vignette:j,quality:{medianResidual:R,pairs:y.length,coverage:it/(e*i),frames:l}}}var qn=2,Xn=360/qn,fr=180/qn,En=Xn*fr,Es=n=>(n%360+360)%360,wv=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]};function Uo(n,t){let e=Mn(n,t),i=[Math.cos(n),0,Math.sin(n)],s=[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]];return Float64Array.of(i[0],s[0],-e[0],i[1],s[1],-e[1],i[2],s[2],-e[2])}var No=class n{constructor({longFovDeg:t=64,frameW:e=9,frameH:i=16,margin:s=.8,overlap:r=.2,sliverDeg:o=2}={}){this.longFovDeg=t,this.sliverDeg=o,this.frameW=e,this.frameH=i,this.margin=s,this.overlap=r,this.shots=[],this.covered=new Uint8Array(En),this.ignored=new Uint8Array(En),this.dirs=new Float32Array(En*3),this.wts=new Float32Array(En),this.lat=new Float32Array(En);let a=0;for(let c=0;c<fr;c++){let l=(-90+(c+.5)*qn)*Et;for(let h=0;h<Xn;h++){let d=c*Xn+h,u=(h+.5)*qn*Et;this.dirs[3*d]=Math.sin(u)*Math.cos(l),this.dirs[3*d+1]=Math.sin(l),this.dirs[3*d+2]=-Math.cos(u)*Math.cos(l),this.wts[d]=Math.cos(l),this.lat[d]=l/Et,a+=this.wts[d]}}this.totalWeight=a,this._halfYawCache=new Map}clone(){let t=new n({longFovDeg:this.longFovDeg,frameW:this.frameW,frameH:this.frameH,margin:this.margin,overlap:this.overlap,sliverDeg:this.sliverDeg});return t.shots=this.shots.slice(),t.covered=Uint8Array.from(this.covered),t.ignored=Uint8Array.from(this.ignored),t}_tangents(t,e){let i=Math.tan(this.longFovDeg*this.margin*Et/2)/Math.max(t,e);return[i*t,i*e]}_mark(t,e,i){let[s,r]=this._tangents(e,i),o=this.dirs,a=this.covered;for(let c=0;c<En;c++){if(a[c])continue;let l=o[3*c],h=o[3*c+1],d=o[3*c+2],u=t[2]*l+t[5]*h+t[8]*d;if(u>-.001)continue;let f=t[0]*l+t[3]*h+t[6]*d,p=t[1]*l+t[4]*h+t[7]*d;Math.abs(f)<=s*-u&&Math.abs(p)<=r*-u&&(a[c]=1)}}addShot(t,e=this.frameW,i=this.frameH){this.shots.push({R:Float64Array.from(t),w:e,h:i}),this._mark(t,e,i)}setFov(t){this.longFovDeg=t,this.covered.fill(0),this._halfYawCache.clear();for(let e of this.shots)this._mark(e.R,e.w,e.h)}get coverage(){let t=0;for(let e=0;e<En;e++)(this.covered[e]||this.ignored[e])&&(t+=this.wts[e]);return t/this.totalWeight}_cellAt(t,e){let i=Math.min(Xn-1,Math.floor(Es(t)/qn));return Math.min(fr-1,Math.max(0,Math.floor((e+90)/qn)))*Xn+i}_isCovered(t){return this.covered[t]===1||this.ignored[t]===1}_halfYaw(t){let e=Math.round(t);if(this._halfYawCache.has(e))return this._halfYawCache.get(e);let i=Uo(0,t*Et),[s,r]=this._tangents(this.frameW,this.frameH),o=0;for(let a=0;a<180;a+=.5){let c=Mn(a*Et,t*Et),l=i[2]*c[0]+i[5]*c[1]+i[8]*c[2],h=i[0]*c[0]+i[3]*c[1]+i[6]*c[2],d=i[1]*c[0]+i[4]*c[1]+i[7]*c[2];if(l>-.001||Math.abs(h)>s*-l||Math.abs(d)>r*-l)break;o=a}return this._halfYawCache.set(e,o),o}_nextRowPitch(t){let[e,i]=this._tangents(this.frameW,this.frameH),s=Math.atan(i)/Et,r=Math.atan(e)/Et*1.2,o=new Float64Array(Xn),a=fr/2;for(let d=0;d<Xn;d++){let u=0;for(let f=t>0?a:a-1;f>=0&&f<fr&&this._isCovered(f*Xn+d);f+=t)u++;o[d]=u*qn}let l=Float64Array.from(o).sort()[Math.floor(Xn*.03)];if(90-l<=r)return null;let h=Math.min(88,l+s*(1-2*.15));return t*Math.max(h,l+8)}isRowComplete(t=0){if(this._halfYaw(t)<2)return!0;let i=180,s=0,r=0,o=-1;for(let a=0;a<i*2;a++){let c=a%i;this._isCovered(this._cellAt(c*2+1,t))?(s=0,o<0&&(o=a)):(s++,a>=o&&o>=0&&s>r&&(r=s))}return o>=0&&r*2<=this.sliverDeg}_nextOnRow(t,e){let i=this._halfYaw(t);if(i<2)return null;let s=Math.round(360/2),r=new Uint8Array(s),o=0;for(let g=0;g<s;g++)r[g]=this._isCovered(this._cellAt(g*2+1,t))?1:0,o+=r[g];if(o===s)return null;if(o===0)return{yaw:Es(e),pitch:t};let a=Math.floor(Es(e)/2),c=-1;for(let g=0;g<s;g++)if(!r[(a+g)%s]){c=(a+g)%s;break}let l=c,h=0;for(;!r[(l-1+s)%s]&&h<s;)l=(l-1+s)%s,h++;let d=c,u=0;for(;!r[(d+1)%s]&&u<s;)d=(d+1)%s,u++;let f=(h+u+1)*2;if(f<=this.sliverDeg){for(let g=0,m=l;g<h+u+1;g++,m=(m+1)%s)this.ignored[this._cellAt(m*2+1,t)]=1;return this._nextOnRow(t,e)}let p=l*2,_=f<=2*i*(1-this.overlap)?p+f/2:p+i*(1-2*this.overlap);return{yaw:Es(_),pitch:t}}_nextGap(t,e,i){let s=Mn(Es(e)*Et,i*Et);for(let r=0;r<40;r++){let o=-1,a=-2;for(let f=0;f<En;f++){if(this._isCovered(f)||!t(this.lat[f]))continue;let p=this.dirs[3*f]*s[0]+this.dirs[3*f+1]*s[1]+this.dirs[3*f+2]*s[2];p>a&&(a=p,o=f)}if(o<0)return null;let c=[this.dirs[3*o],this.dirs[3*o+1],this.dirs[3*o+2]],l=0,h=0;for(let f=0;f<3;f++){let p=Math.atan2(c[0],-c[2]),_=Math.asin(Math.max(-1,Math.min(1,c[1]))),g=Uo(p,_),[m,M]=this._tangents(this.frameW,this.frameH),v=0,x=0,S=0,E=0;l=0;for(let A=0;A<En;A++){if(this._isCovered(A)||!t(this.lat[A]))continue;let I=this.dirs[3*A],w=this.dirs[3*A+1],y=this.dirs[3*A+2],P=g[2]*I+g[5]*w+g[8]*y;if(P>-.001)continue;let V=g[0]*I+g[3]*w+g[6]*y,H=g[1]*I+g[4]*w+g[7]*y;Math.abs(V)<=m*-P&&Math.abs(H)<=M*-P&&(v+=I*this.wts[A],x+=w*this.wts[A],S+=y*this.wts[A],E+=this.wts[A],l++)}h=E,E>0&&(c=wv([v,x,S]))}if(l===0||h*qn*qn<this.sliverDeg*this.sliverDeg){let f=Uo(Math.atan2(c[0],-c[2]),Math.asin(c[1])),[p,_]=this._tangents(this.frameW,this.frameH);for(let g=0;g<En;g++){let m=this.dirs[3*g],M=this.dirs[3*g+1],v=this.dirs[3*g+2],x=f[2]*m+f[5]*M+f[8]*v;x>-.001||Math.abs(f[0]*m+f[3]*M+f[6]*v)<=p*-x&&Math.abs(f[1]*m+f[4]*M+f[7]*v)<=_*-x&&(this.ignored[g]=1)}this.ignored[o]=1;continue}let d=Math.asin(Math.max(-1,Math.min(1,c[1])))/Et,u=Math.atan2(c[0],-c[2])/Et;return Math.abs(d)>80&&(d=Math.sign(d)*90,u=e),{yaw:Es(u),pitch:d}}return null}next(t=0,e=0){let i=(a,c)=>a?{...a,kind:Math.abs(a.pitch)===90?"cap":c}:null,s=i(this._nextOnRow(0,t),"row");if(s)return s;let r=this._nextRowPitch(1);if(r!==null&&(s=i(this._nextOnRow(r,t),"row"),s)||(s=i(this._nextGap(a=>a>5,t,e),"gap"),s))return s;let o=this._nextRowPitch(-1);return o!==null&&(s=i(this._nextOnRow(o,t),"row"),s)||(s=i(this._nextGap(a=>a<-5,t,e),"gap"),s)?s:i(this._nextGap(()=>!0,t,e),"gap")}preview(t=0,e=0,i=90){let s=this.clone(),r=[],o=t,a=e;for(let c=0;c<i;c++){let l=s.next(o,a);if(!l)break;r.push(l),s.addShot(Uo(l.yaw*Et,l.pitch*Et),this.frameW,this.frameH),o=l.yaw,a=l.pitch}return r}};var bv=1024,yd=6,vd=.45,Md=5,wd=70,Sv=new F(0,1,0),pr=class{static supported(){return typeof navigator<"u"&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&Wn.supported()}constructor(t,e,i={}){this.video=t,this.overlay=e,this.ctx=e.getContext("2d"),this.hooks=i,this.planner=null,this.target=null,this.upcoming=[],this.frames=[],this.shotDirs=[],this.cameraInfo=null,this.q=new ue,this.qOff=new ue,this.history=[],this.dwell=0,this.flash=0,this.running=!1,this.motion=null,this.stream=null,this.wakeLock=null,this.speed=0,this.aimDeg=180,this._raf=0,this._last=0,this._grab=document.createElement("canvas"),this._v=new F,this._qi=new ue}async start(){this.motion=new Wn,await this.motion.start();try{this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}})}catch(e){throw this.motion.stop(),new Error(e&&(e.name==="NotAllowedError"||e.name==="SecurityError")?"camera-denied":"no-camera")}try{let e=this.stream.getVideoTracks()[0],i=e.getSettings?e.getSettings():{},s=e.getCapabilities?e.getCapabilities():{};this.cameraInfo={settings:{width:i.width,height:i.height,frameRate:i.frameRate,facingMode:i.facingMode,zoom:i.zoom,aspectRatio:i.aspectRatio},capabilities:{zoom:s.zoom,width:s.width,height:s.height}}}catch{this.cameraInfo=null}this.video.srcObject=this.stream,this.video.muted=!0,this.video.playsInline=!0;try{await this.video.play()}catch{}let t=performance.now();for(;!(this.video.videoWidth>0&&this.video.readyState>=2);){if(performance.now()-t>4e3)throw this.stop(),new Error("no-camera");await new Promise(e=>setTimeout(e,50))}this.planner=new No({frameW:this.video.videoWidth,frameH:this.video.videoHeight}),this.qOff.setFromAxisAngle(Sv,Ss(this.motion.smooth)),this.q.copy(this.qOff).multiply(this.motion.smooth),this._planNext(0,0);try{navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"))}catch{}this.resize(),this.running=!0,this._last=performance.now(),this._raf=requestAnimationFrame(e=>this._tick(e)),this._onHide=()=>{document.hidden&&this.running&&this.hooks.onInterrupted&&this.hooks.onInterrupted(this)},document.addEventListener("visibilitychange",this._onHide)}stop(){if(this.running=!1,cancelAnimationFrame(this._raf),this._onHide&&(document.removeEventListener("visibilitychange",this._onHide),this._onHide=null),this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.stream=null,this.video&&(this.video.srcObject=null),this.motion&&this.motion.stop(),this.wakeLock){try{this.wakeLock.release()}catch{}this.wakeLock=null}this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}resize(){let t=Math.min(window.devicePixelRatio||1,2),e=this.overlay.clientWidth||window.innerWidth,i=this.overlay.clientHeight||window.innerHeight;this.overlay.width=Math.round(e*t),this.overlay.height=Math.round(i*t),this.ctx.setTransform(t,0,0,t,0,0),this.W=e,this.H=i}get count(){return this.frames.length}get total(){return this.frames.length+(this.target?1+this.upcoming.length:0)}get coverage(){return this.planner?this.planner.coverage:0}get canFinish(){return this.frames.length>=12&&(this.allDone||this.planner.isRowComplete(0)&&this.planner.coverage>=.8)}get allDone(){return!!this.planner&&this.frames.length>0&&!this.target}forward(t=new F){return t.set(0,0,-1).applyQuaternion(this.q)}hint(){return this.allDone?"All shots taken. Tap Finish.":this.speed>Md*2.5?"Slow down a little.":this.target&&this.aimDeg<yd?"Hold still\u2026":this.target&&this.target.kind==="cap"?this.target.pitch>0?"Point the phone straight up at the ceiling.":"Point the phone straight down at the floor.":this.target&&this.target.kind==="gap"?"Aim at the amber dot to fill a gap.":"Aim at the amber dot and hold still."}_planNext(t,e){let i=this.planner.next(t,e);this.target=i?{...i,dir:new F(...Mn(i.yaw*Et,i.pitch*Et))}:null,this.upcoming=[],clearTimeout(this._previewTimer),i&&(this._previewTimer=setTimeout(()=>{if(!this.running&&this.frames.length)return;let s=this.planner.preview(t,e,70).slice(1);this.upcoming=s.map(r=>({...r,dir:new F(...Mn(r.yaw*Et,r.pitch*Et))}))},30))}_tick(t){if(!this.running)return;this._raf=requestAnimationFrame(o=>this._tick(o));let e=Math.min(.1,(t-this._last)/1e3||0);for(this._last=t,this.q.copy(this.qOff).multiply(this.motion.step(e)),this.history.push({t,q:this.q.clone()});this.history.length&&t-this.history[0].t>700;)this.history.shift();let i=this.history.find(o=>t-o.t<=300&&t-o.t>=200)||this.history[0];this.speed=i&&t-i.t>100?i.q.angleTo(this.q)/Et/((t-i.t)/1e3):99;let s=this.forward(this._v);this.aimDeg=this.target?Math.acos(Ae(s.dot(this.target.dir),-1,1))/Et:180;let r=!!this.target&&this.aimDeg<yd&&this.speed<Md;this.dwell=r?this.dwell+e:0,r&&this.dwell>=vd&&this._shoot(),this.flash>0&&(this.flash=Math.max(0,this.flash-e*5)),this._draw(t),this.hooks.onUpdate&&this.hooks.onUpdate(this)}_shoot(){let t=this.video.videoWidth,e=this.video.videoHeight;if(!t||!e)return;let i=Math.min(1,bv/Math.max(t,e)),s=Math.round(t*i),r=Math.round(e*i);this._grab.width=s,this._grab.height=r;let o=this._grab.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(this.video,0,0,s,r);let a=o.getImageData(0,0,s,r),c=this.q,l=this.target;this.frames.push({w:s,h:r,data:a.data,q:[c.x,c.y,c.z,c.w],meta:{target:l&&{yaw:l.yaw,pitch:l.pitch,kind:l.kind},t:Date.now()}});let h=this.forward(new F);this.shotDirs.push(h),this.planner.addShot(Sl([c.x,c.y,c.z,c.w]),s,r);let d=ws([h.x,h.y,h.z]);this._planNext(d.yaw/Et,d.pitch/Et),this.dwell=0,this.flash=1;try{navigator.vibrate&&navigator.vibrate(25)}catch{}this.hooks.onShot&&this.hooks.onShot(this,this.frames.length-1)}_draw(t){let e=this.ctx,i=this.W,s=this.H;e.clearRect(0,0,i,s);let r=Math.max(i,s)/2/Math.tan(wd*Et/2),o=this._qi.copy(this.q).invert(),a=this._v,c=1+.12*Math.sin(t/180),l=u=>{if(a.copy(u.dir).applyQuaternion(o),a.z>-.05)return{vis:!1,v:a.clone()};let f=i/2+r*a.x/-a.z,p=s/2-r*a.y/-a.z;return{vis:f>-20&&f<i+20&&p>-20&&p<s+20,x:f,y:p,v:a.clone()}};for(let u of this.shotDirs){let f=l({dir:u});f.vis&&(e.beginPath(),e.arc(f.x,f.y,8,0,Math.PI*2),e.fillStyle="rgba(94, 214, 130, 0.9)",e.fill(),e.lineWidth=2,e.strokeStyle="rgba(0,0,0,0.5)",e.stroke())}for(let u of this.upcoming){let f=l(u);f.vis&&(e.beginPath(),e.arc(f.x,f.y,9,0,Math.PI*2),e.lineWidth=4,e.strokeStyle="rgba(0,0,0,0.45)",e.stroke(),e.lineWidth=2,e.strokeStyle="rgba(233,241,250,0.9)",e.stroke())}if(this.target){let u=l(this.target);if(u.vis){let f=15*c;e.beginPath(),e.arc(u.x,u.y,f+3,0,Math.PI*2),e.fillStyle="rgba(0,0,0,0.45)",e.fill(),e.beginPath(),e.arc(u.x,u.y,f,0,Math.PI*2),e.fillStyle="#ffb74d",e.fill()}else{let f=u.v.x,p=u.v.y;Math.hypot(f,p)<.001&&(f=1);let _=Math.atan2(-p,f),g=Math.min(i,s)*.38,m=i/2+Math.cos(_)*g,M=s/2+Math.sin(_)*g;e.save(),e.translate(m,M),e.rotate(_),e.beginPath(),e.moveTo(18,0),e.lineTo(-10,-13),e.lineTo(-10,13),e.closePath(),e.fillStyle="#ffb74d",e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=3,e.stroke(),e.fill(),e.restore()}}let h=i/2,d=s/2;e.lineWidth=4,e.strokeStyle="rgba(0,0,0,0.5)",e.beginPath(),e.arc(h,d,22,0,Math.PI*2),e.stroke(),e.lineWidth=2,e.strokeStyle="rgba(255,255,255,0.9)",e.beginPath(),e.arc(h,d,22,0,Math.PI*2),e.stroke(),this.dwell>0&&(e.lineWidth=5,e.strokeStyle="#ffb74d",e.beginPath(),e.arc(h,d,22,-Math.PI/2,-Math.PI/2+Math.PI*2*Ae(this.dwell/vd,0,1)),e.stroke()),this.flash>0&&(e.fillStyle=`rgba(255,255,255,${.35*this.flash})`,e.fillRect(0,0,i,s))}async stitch(t,e={}){let i=this.frames.map(s=>({w:s.w,h:s.h,data:s.data,q:s.q}));return xd(i,{outW:4096,outH:2048,fovGuessDeg:wd,onProgress:t,...e})}};var ri=typeof window<"u"&&window.RoomwalkNative?window.RoomwalkNative:null;function Ev(n){return new Promise((t,e)=>{let i=new FileReader;i.onload=()=>t(String(i.result).split(",")[1]||""),i.onerror=()=>e(new Error("The file could not be read.")),i.readAsDataURL(n)})}async function bd(n,t){let e=t instanceof Blob?t:new Blob([t]),i=await Ev(e),s=String(ri.saveFile(n,e.type||"",i));if(!s.startsWith("ok:"))throw new Error(s.replace(/^error:/,"").trim()||"The file could not be saved.");return s.slice(3)}function Fo(n){try{ri&&ri.keepScreenOn&&ri.keepScreenOn(!!n)}catch{}}var Tv="roomwalk",Tl="rooms",Oo=null,As=new Map,Ts=!0;function ko(){return Oo||(Oo=new Promise(n=>{try{if(!window.indexedDB)throw new Error("no indexedDB");let t=indexedDB.open(Tv,1);t.onupgradeneeded=()=>t.result.createObjectStore(Tl,{keyPath:"id"}),t.onsuccess=()=>n(t.result),t.onerror=()=>{Ts=!1,n(null)},t.onblocked=()=>{Ts=!1,n(null)}}catch{Ts=!1,n(null)}}),Oo)}function Bo(n,t,e){return new Promise((i,s)=>{let r=n.transaction(Tl,t),o=r.objectStore(Tl),a=e(o);r.oncomplete=()=>i(a&&a.result!==void 0?a.result:void 0),r.onerror=()=>s(r.error),r.onabort=()=>s(r.error)})}function Sd(){return Ts}async function Ed(){let n=await ko();if(!n)return[...As.values()].sort((t,e)=>e.updated-t.updated);try{return(await Bo(n,"readonly",e=>e.getAll())||[]).sort((e,i)=>i.updated-e.updated)}catch{return Ts=!1,[...As.values()]}}async function Td(n){let t=await ko();if(!t)return As.get(n)||null;try{return await Bo(t,"readonly",e=>e.get(n))||null}catch{return As.get(n)||null}}async function Ad(n){n.updated=Date.now(),As.set(n.id,n);let t=await ko();if(!t)return!1;try{return await Bo(t,"readwrite",e=>e.put(n)),!0}catch{return Ts=!1,!1}}async function Rd(n){As.delete(n);let t=await ko();if(t)try{await Bo(t,"readwrite",e=>e.delete(n))}catch{}}function Al(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}var ot=n=>document.getElementById(n),_r={cyan:"#62d3ea",amber:"#ffb74d",white:"rgba(233,241,250,0.7)"},Xl=.05,G={view:"home",room:null,pano:null,panoBlob:null,thumb:null,stage:null,editor:null,walk:null,geom:null,downloads:null,ed:{step:"floor",selected:-1,ceilTouched:!1},persistTimer:0,hintTimer:0,toastTimer:0};window.__rw=G;G.readMeter=n=>Promise.resolve().then(()=>(Bl(),kl)).then(t=>t.readMeterPhoto(n));var lM="1.2.0";function jt(n,t={},...e){let i=document.createElement(n);for(let[s,r]of Object.entries(t))s==="class"?i.className=r:s==="text"?i.textContent=r:s.startsWith("on")?i.addEventListener(s.slice(2),r):r!==!1&&r!=null&&i.setAttribute(s,r===!0?"":r);for(let s of e.flat())s!=null&&i.append(s);return i}function Hl(n){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("class","i");let e=document.createElementNS("http://www.w3.org/2000/svg","use");return e.setAttribute("href","#"+n),t.append(e),t}function Kt(n,t=3400){let e=ot("toast");e.textContent=n,e.hidden=!1,clearTimeout(G.toastTimer),G.toastTimer=setTimeout(()=>{e.hidden=!0},t)}function on(n,t){ot("busy").hidden=!1,ot("busyText").textContent=n;let e=ot("busyTrack");t==null?e.hidden=!0:(e.hidden=!1,ot("busyFill").style.width=Math.round(Ae(t,0,1)*100)+"%")}var tn=()=>{ot("busy").hidden=!0},Vl=null;function yr(n,t,e){ot("sheetTitle").textContent=n;let i=ot("sheetBody");i.replaceChildren(),t(i),ot("sheet").hidden=!1,Vl=e||null}function en(){if(ot("sheet").hidden)return;ot("sheet").hidden=!0;let n=Vl;Vl=null,n&&n()}function Yn(n,t,e,i=""){return jt("button",{class:"menu-item "+i,type:"button",onclick:e},jt("span",{},n,t?jt("small",{text:t}):null))}function Wo(n){G.view=n,ot("app").dataset.view=n,ot("home").hidden=n!=="home",ot("edTop").hidden=n!=="editor",ot("edPanel").hidden=n!=="editor",ot("stageWrap").hidden=n==="home",ot("walkTop").hidden=n!=="walk",ot("aim").hidden=n!=="editor",ot("hint").hidden=!0,ot("stickLayer").hidden=n!=="walk",ot("capView").hidden=n!=="capture",G.stage&&(n==="home"?G.stage.stop():G.stage.start())}function wf(){if(G.stage)return G.stage;try{G.stage=new Mo(ot("gl"))}catch(n){return console.error(n),Kt("3D is not available in this browser.",6e3),null}return new ResizeObserver(()=>G.stage&&G.stage.resize()).observe(ot("stageWrap")),G.stage}function hM(n){let t=String(n||"").replace(/\.[a-z0-9]+$/i,"").replace(/[_-]+/g," ").trim().slice(0,60);return/[a-z]{3}/i.test(t)?t:"New room"}function uM(n){return{id:Al(),name:hM(n),created:Date.now(),tilt:{pitch:0,roll:0},camH:Kc,ceilRatio:Eo,corners:[],built:!1}}function xr(){clearTimeout(G.persistTimer),G.persistTimer=setTimeout(oi,400)}async function oi(){clearTimeout(G.persistTimer);let n=G.room;!n||n.sample||!G.panoBlob||await Ad({id:n.id,name:n.name,created:n.created,tilt:n.tilt,camH:n.camH,ceilRatio:n.ceilRatio,measure:n.measure,corners:n.corners,built:n.built,thumb:G.thumb,pano:G.panoBlob})}async function bf(n){let t=await createImageBitmap(n),e=document.createElement("canvas");return e.width=sr,e.height=Ro,e.getContext("2d",{willReadFrequently:!0}).drawImage(t,0,0,sr,Ro),t.close&&t.close(),e}function ql(){G.capture&&(G.capture.stop(),G.capture=null),Fo(!1)}async function Li(){en(),ql(),G.stage&&G.stage.setView(null),G.editor=null,G.walk=null,Wo("home"),await Sf()}function dM(n){return jt("button",{class:"room-card",type:"button",onclick:()=>vM(n.id)},jt("img",{src:n.thumb||"",alt:"",width:320,height:160}),jt("div",{class:"meta"},jt("div",{class:"name",text:n.name}),jt("div",{class:"sub",text:n.built?"3D ready":"Needs corners"})))}async function Sf(){let n=await Ed();ot("roomsSection").hidden=n.length===0,ot("rooms").replaceChildren(...n.map(dM)),ot("privacy").textContent=Sd()?"Everything runs on your phone. Photos are not uploaded anywhere.":"Everything runs on your phone and nothing is uploaded. Saving is switched off in this view, so rooms are lost when you close the page."}async function Ef(n,t){G.pano=n,G.room=uM(t),on("Saving"),G.panoBlob=await ii(G.pano,"image/jpeg",.92),G.thumb=sl(G.pano),await oi(),tn(),Xo("floor")}async function fM(n){on("Reading photo");try{let t=await $u(n,{onStatus:e=>on(e)});await Ef(t.canvas,n.name),t.filled&&Kt("The photo did not cover the whole sphere, so the gaps were filled in.",5e3)}catch(t){tn(),Kt(t.message||"That photo could not be opened.",5500)}}function Tf(){ql(),Wo("capture"),ot("capIntro").hidden=!1,ot("capHud").hidden=!0,ot("capMsg").textContent="",ot("capStart").disabled=!1,ot("capCount").textContent="Ready"}function pM(n){switch(n&&n.message){case"denied":return"Motion access was refused, so the capture cannot be guided. Allow motion access for this site and try again.";case"no-data":return"This device is not reporting motion sensor data, so it cannot guide the capture. Use a phone, or import a 360\xB0 photo instead.";case"camera-denied":return ri?"Camera access was refused. Allow the camera for Roomwalk in your phone Settings (Apps, Roomwalk, Permissions) and try again.":"Camera access was refused. Allow the camera for this site in your browser settings and try again.";default:return"The camera could not be started. You can import a 360\xB0 photo instead."}}async function mM(){ot("capStart").disabled=!0,ot("capMsg").textContent="Starting the camera\u2026";let n=new pr(ot("capVideo"),ot("capOv"),{onUpdate:_M,onInterrupted:gM});G.capture=n;try{await n.start()}catch(t){G.capture=null,ot("capStart").disabled=!1,ot("capMsg").textContent=pM(t);return}Fo(!0),ot("capIntro").hidden=!0,ot("capHud").hidden=!1}function gM(){Tf(),ot("capMsg").textContent="The capture was stopped because Roomwalk went to the background, and the phone stops the camera and may restart its compass when that happens. Start again when you are ready."}var Mf="";function _M(n){let t=n.hint(),e=`${n.count} shots \xB7 ${Math.round(n.coverage*100)}% covered`,i=n.canFinish||n.allDone,s=t+"|"+e+"|"+i;s!==Mf&&(Mf=s,ot("capText").textContent=t,ot("capCount").textContent=e,ot("capFinish").disabled=!i,ot("capFinish").textContent=n.allDone?"Finish":i?"Finish early":"Finish")}function Yl(){ql(),Li()}async function xM(){let n=G.capture;if(n){n.stop(),Fo(!1),on("Preparing photos",0);try{let t=await n.stitch((a,c)=>on(c,a)),e=document.createElement("canvas");e.width=t.width,e.height=t.height,e.getContext("2d",{willReadFrequently:!0}).putImageData(new ImageData(t.rgba,t.width,t.height),0,0),t.quality.coverage<.9995&&(on("Filling gaps"),il(e));let i=n.frames,s=n.cameraInfo;G.capture=null,G.captureInfo=t.quality,G.shots=null,await Ef(e,"Camera capture"),yM(i,s,t,G.room.id);let r=t.quality,o=`${r.frames} shots, camera view ${Math.round(t.fovLongDeg)}\xB0, fit ${r.medianResidual.toFixed(2)}`;r.coverage<.97?Kt(`Some areas were not captured, so they were filled in. (${o})`,7e3):r.medianResidual<.12?Kt(`Panorama ready. (${o})`,5500):Kt(`The shots did not line up well. For a cleaner result, keep your feet still and hold the phone close. (${o})`,9e3)}catch(t){console.error(t),tn(),Kt("The photos could not be stitched. Try capturing again.",6e3),Li()}}}var Af=n=>`shot-${String(n+1).padStart(3,"0")}.jpg`;async function yM(n,t,e,i){try{let s=[];for(let a of n){let c=document.createElement("canvas");c.width=a.w,c.height=a.h,c.getContext("2d").putImageData(new ImageData(a.data,a.w,a.h),0,0),s.push(await ii(c,"image/jpeg",.9))}let r=e.quality,o=a=>Math.round(a*1e3)/1e3;G.shots={roomId:i,blobs:s,meta:{format:"roomwalk-shots-1",app:lM,created:new Date().toISOString(),userAgent:navigator.userAgent,screen:{width:window.innerWidth,height:window.innerHeight,dpr:window.devicePixelRatio,native:!!ri},camera:t,frames:n.map((a,c)=>({file:Af(c),w:a.w,h:a.h,q:a.q.map(l=>Math.round(l*1e6)/1e6),...a.meta})),result:{fovLongDeg:o(e.fovLongDeg),coverage:o(r.coverage),medianResidual:o(r.medianResidual),pairs:r.pairs,frames:r.frames,gains:Array.from(e.gains,o)}}}}catch{}}async function Zl(){en();let n=G.shots;if(n){on("Packing the shots");try{let t=[];for(let i=0;i<n.blobs.length;i++)t.push({name:`camera-shots/${Af(i)}`,data:new Uint8Array(await n.blobs[i].arrayBuffer())});t.push({name:"camera-shots/shots.json",data:JSON.stringify(n.meta,null,1)}),t.push({name:"camera-shots/README.txt",data:`The photos Roomwalk took for one panorama, with the phone's orientation readings for each (shots.json),
and how the stitch turned out. Send this file to whoever is looking into a stitch that went wrong.
`});let e=Co(t);tn(),await Jl("camera-shots.zip",e)}catch{tn(),Kt("The shots could not be packed.",5e3)}}}G.saveShots=Zl;async function vM(n){on("Opening room");try{let t=await Td(n);if(!t)throw new Error("missing");G.pano=await bf(t.pano),G.panoBlob=t.pano,G.thumb=t.thumb,G.room={...t},delete G.room.pano,tn(),t.built&&Ri(G.room).ok?Yo():Xo("floor")}catch{tn(),Kt("That room could not be opened.")}}async function MM(){on("Opening sample room");try{let[n,t]=await Promise.all([fetch("sample-room.json").then(e=>e.json()),fetch("sample-room.jpg").then(e=>e.blob())]);G.pano=await bf(t),G.panoBlob=t,G.thumb=sl(G.pano),G.room={...n,id:"sample",name:"Sample room",sample:!0,created:Date.now(),built:!0},tn(),Yo()}catch{tn(),Kt("The sample room could not be loaded.")}}function Xo(n){let t=wf();if(!t)return;let e=G.room;Wo("editor"),t.setPano(G.pano),t.setTilt(e.tilt.pitch,e.tilt.roll),t.setUnwarp();let i=new wo(ot("ov"));i.onView=Go,i.onTap=TM,G.editor=i,G.ed={step:"floor",selected:-1,ceilTouched:!1},t.setView(i),e.corners.length&&i.lookAt(e.corners[0]),Gl(n||"floor"),Go(i.centerDir())}function Gl(n){let t=G.room;if(n==="ceiling"){let e=Ri(t);e.ok||(Kt(e.issues[0],4800),n="floor")}if(G.ed.step=n,G.ed.selected=-1,ot("edTitle").textContent=n==="floor"?"Floor corners":"Ceiling height",ot("edSub").textContent=n==="floor"?"Step 1 of 2":"Step 2 of 2",ot("edCeil").hidden=n!=="ceiling",n==="ceiling"){ot("edCeilSlider").value=t.ceilRatio,$l();let e=ws(t.corners[0]).yaw;G.editor.lookAt(Mn(e,.4))}Cs(),Di(),Go(G.editor.centerDir())}function $l(){let n=G.room;ot("edCeilOut").textContent="\u2248 "+(n.camH*(1+n.ceilRatio)).toFixed(2)+" m"}function Go(n){if(G.view!=="editor")return;let t=Math.asin(Ae(n[1],-1,1))/Et,e=G.ed.step==="floor"&&n[1]>-Xl,i=ot("aim");i.textContent=e?"aim lower, at the floor":Math.abs(t).toFixed(0)+"\xB0 "+(t<0?"below":"above")+" horizon",i.classList.toggle("bad",e);let s=ot("edAdd");s&&(s.disabled=e)}function Di(){let n=G.room,t=G.editor;if(!t)return;let e=[],i=[],s=n.corners;s.length>=2&&e.push({pts:el(s,n.camH,14,!1),color:_r.cyan,width:2.5}),s.length>=3&&e.push({pts:el([s[s.length-1],s[0]],n.camH,14,!1),color:_r.cyan,width:2,dash:[7,6]});let r=Ri(n);if(r.ok&&(G.ed.step==="ceiling"||n.built)){let o=Xu(r,14);e.push({pts:o.ceil,color:_r.amber,width:2.5});for(let a of o.verticals)e.push({pts:a,color:_r.white,width:1.5})}s.forEach((o,a)=>i.push({dir:o,label:String(a+1),selected:a===G.ed.selected,color:_r.amber})),t.setItems({lines:e,points:i})}function Cs(){let{step:n,selected:t}=G.ed,e=G.room.corners.length,i=ot("edText"),s=ot("edRow");s.replaceChildren();let r=(a,c,l,h,d)=>jt("button",{class:"btn "+c,type:"button",onclick:l,id:h,...d},a),o=a=>{i.innerHTML=a};if(n==="floor"&&t>=0)o(`<b>Corner ${t+1} selected.</b> Point the crosshair at its true position, then tap Move here.`),s.append(r("Delete","btn-danger",SM),r("Move here","btn-primary grow",EM,"edMove"),r(Hl("i-close"),"btn-ghost",()=>{G.ed.selected=-1,Cs(),Di()},null,{"aria-label":"Deselect"}));else if(n==="floor"){e===0?o("Point the crosshair at a <b>corner where two walls meet the floor</b>, then tap Add corner. Go around the room in order."):e<3?o(`<b>${e} corner${e>1?"s":""} placed.</b> Keep going around the room. Tap a numbered dot to adjust it.`):o(`<b>${e} corners.</b> Add more for an L-shaped room, or continue to the ceiling.`);let a=r(Hl("i-undo"),"btn-ghost",bM,null,{"aria-label":"Undo last corner"});a.disabled=e===0;let c=r("Ceiling","btn-ghost",()=>Gl("ceiling"));c.disabled=e<3,s.append(a,r("Add corner","btn-primary grow",wM,"edAdd"),c)}else o("Aim at <b>where the wall meets the ceiling</b>, straight above a floor corner, and tap Set height. Or drag the slider until the amber outline follows the ceiling."),s.append(r("Floor","btn-ghost",()=>Gl("floor")),r("Set height",(G.ed.ceilTouched?"btn-ghost":"btn-primary")+" grow",RM,"edSet"),r("Build room",G.ed.ceilTouched?"btn-primary":"btn-ghost",CM,"edBuild"));Go(G.editor.centerDir())}function qo(){Cs(),Di(),xr()}function wM(){let n=G.editor.centerDir();if(n[1]>-Xl)return Kt("Aim lower, at the floor where a wall meets it.");G.room.corners.push(n),G.room.built=!1,G.ed.selected=-1,qo()}function bM(){G.room.corners.pop(),G.room.built=!1,G.ed.selected=-1,qo()}function SM(){let n=G.ed.selected;n<0||(G.room.corners.splice(n,1),G.room.built=!1,G.ed.selected=-1,qo())}function EM(){let n=G.ed.selected,t=G.editor.centerDir();if(!(n<0)){if(t[1]>-Xl)return Kt("Aim lower, at the floor.");G.room.corners[n]=t,G.room.built=!1,G.ed.selected=-1,qo()}}function TM(n,t){if(G.ed.step!=="floor")return;let e=-1,i=36;G.room.corners.forEach((s,r)=>{let o=G.editor.project(s);if(!o)return;let a=Math.hypot(o[0]-n,o[1]-t);a<i&&(i=a,e=r)}),G.ed.selected=e,e>=0&&G.editor.lookAt(G.room.corners[e]),Cs(),Di()}function AM(n){let t=0,e=1/0;return G.room.corners.forEach((i,s)=>{let r=Math.abs(ws(i).yaw-n);r>Math.PI&&(r=2*Math.PI-r),r<e&&(e=r,t=s)}),t}function RM(){let n=G.editor.centerDir(),t=AM(ws(n).yaw),e=Gu(G.room.corners[t],n);if(e==null)return Kt("Aim up at the ceiling edge, above a corner.");G.room.ceilRatio=Ae(e,.25,1.8),G.ed.ceilTouched=!0,ot("edCeilSlider").value=G.room.ceilRatio,$l(),Cs(),Di(),xr()}function CM(){let n=Ri(G.room);if(!n.ok)return Kt(n.issues[0],4800);G.room.built=!0,oi(),Yo()}function IM(){let n=G.room;yr("Level the horizon",t=>{t.append(jt("p",{text:"If walls lean in the photo, nudge these until the vertical edges of doors and corners look straight. Do this before you mark corners."}));let e={},i=(s,r)=>{let o=jt("output",{text:n.tilt[r].toFixed(1)+"\xB0"});e[r]=o;let a=jt("input",{type:"range",min:-8,max:8,step:.1,value:n.tilt[r],id:"tilt-"+r,oninput:c=>{n.tilt[r]=parseFloat(c.target.value),o.textContent=n.tilt[r].toFixed(1)+"\xB0",G.stage.setTilt(n.tilt.pitch,n.tilt.roll),n.built=!1,xr()}});return jt("label",{class:"slider",for:"tilt-"+r},jt("span",{text:s}),a,o)};t.append(i("Lean forward / back","pitch"),i("Lean left / right","roll")),t.append(jt("button",{class:"btn btn-ghost",type:"button",text:"Reset",onclick:()=>{n.tilt.pitch=0,n.tilt.roll=0,G.stage.setTilt(0,0);for(let s of["pitch","roll"])ot("tilt-"+s).value=0,e[s].textContent="0.0\xB0";xr()}}))},()=>{Di()})}function PM(){yr("Marking the room",n=>{n.append(jt("p",{html:"<b>Floor corners.</b> Drag to look around and pinch to zoom. Put the crosshair on a spot where two walls meet the floor and tap Add corner. Go around the room in order. If furniture hides a corner, aim where it would be."}),jt("p",{html:"<b>Ceiling.</b> Aim at the line where the wall meets the ceiling, straight above one of your corners. The amber outline then shows the whole ceiling, and you can fine-tune it with the slider."}),jt("p",{html:"<b>Check your work.</b> The cyan outline should sit on the floor edges and the amber one on the ceiling edges, all the way round. Tap a numbered dot to move or delete it."}),jt("p",{html:"<b>Walls look tilted?</b> Use the level button in the top bar."})),n.querySelectorAll("p").forEach(t=>{t.style.color="var(--fg)"}),G.shots&&G.room&&G.shots.roomId===G.room.id&&n.append(jt("p",{html:"<b>Does the panorama look wrong?</b> Save the camera shots (the photos and the phone's readings for each) so the stitch can be looked at.",style:"color: var(--fg)"}),Yn("Save the camera shots","ZIP of the photos and sensor readings",Zl))})}function Yo(){let n=wf();if(!n)return;let t=G.room,e=Ri(t);if(!e.ok){Xo("floor"),Kt(e.issues[0],4800);return}G.geom=e,Wo("walk"),n.setPano(G.pano),n.setTilt(t.tilt.pitch,t.tilt.roll),n.setUnwarp(e.unwarp);let i=new Ao(e,ot("stickLayer"));G.walk=i,i.onMotion=s=>ot("wkMotion").setAttribute("aria-pressed",String(s)),ot("wkMotion").setAttribute("aria-pressed","false"),G.editor=null,n.setView(i),jl("walk")}function jl(n){G.walk.setMode(n),ot("wkWalk").setAttribute("aria-pressed",String(n==="walk")),ot("wkDoll").setAttribute("aria-pressed",String(n==="dollhouse")),ot("stickLayer").hidden=n!=="walk",ot("wkMotion").hidden=n!=="walk"||!Wn.supported(),DM(n)}async function LM(){let n=G.walk;if(!(!n||G.view!=="walk")){if(n.motionOn){await n.setMotion(!1),Kt("Look-around by moving your phone is off.");return}try{await n.setMotion(!0),Kt("Move your phone to look around. Drag the screen to turn.",4500)}catch(t){Kt(t.message==="denied"?"Motion access was refused, so look-around is off.":"Motion sensors are not available in this view.",5500)}}}function DM(n){let t=window.matchMedia&&matchMedia("(pointer: coarse)").matches,e=ot("hint");e.textContent=n==="dollhouse"?"Drag to turn the room. Pinch to zoom. The amber arrow is where you stand.":t?"Drag to look. Hold the left side and drag to walk. Tap the floor to go there.":"Drag to look. Use WASD or the arrow keys to walk. Click the floor to go there.",e.hidden=!1,e.style.opacity="1",clearTimeout(G.hintTimer),G.hintTimer=setTimeout(()=>{e.style.opacity="0",G.hintTimer=setTimeout(()=>{e.hidden=!0},450)},6500)}function UM(){let n=G.room;yr(n.name,t=>{t.append(Yn("Save 3D files","ZIP with GLB, OBJ, DXF, floor plan and photo",BM),Yn("Save the panorama","JPG of the 360\xB0 photo",kM),Yn("Room settings","Name and measured sizes",Wl),...G.shots&&G.shots.roomId===n.id?[Yn("Save the camera shots","ZIP of the photos and sensor readings, for troubleshooting the stitch",Zl)]:[],Yn("Edit corners","Go back to marking the room",()=>{en(),Xo("floor")}),Yn("Back to start position",null,()=>{G.walk.reset(),en()})),n.sample?t.append(Yn("Save a copy to Your rooms","So you can edit it",NM)):t.append(Yn("Delete this room","Removes it from this phone",FM,"danger"))})}async function NM(){en(),G.room={...G.room,id:Al(),name:"Sample room copy",sample:!1},G.panoBlob=G.panoBlob||await ii(G.pano,"image/jpeg",.92),await oi(),Kt("Saved to Your rooms.")}function FM(n){let t=n.currentTarget;if(!t.dataset.armed){t.dataset.armed="1",t.firstChild.firstChild.textContent="Tap again to delete";return}let e=G.room.id;en(),Rd(e).then(()=>{Kt("Room deleted."),Li()})}function zl(n){let t=String(n??"").trim().replace(",",".");if(!t)return null;let e=parseFloat(t);return isFinite(e)&&e>0?e:null}function Wl(){let n=G.room,t=n.measure||{},{spans:e}=tl(G.geom.pts),i=Math.max(...e),s=Math.min(...e);yr("Room settings",r=>{let o=jt("input",{type:"text",id:"setName",value:n.name,maxlength:60,autocomplete:"off"}),a=(u,f,p)=>jt("input",{type:"text",id:u,value:f?f.toFixed(2):"",placeholder:p,inputmode:"decimal",autocomplete:"off"}),c=a("setCeil",G.geom.height,""),l=a("setLong",t.long,"\u2248 "+i.toFixed(2)),h=a("setShort",t.short,"\u2248 "+s.toFixed(2)),d=(u,f)=>jt("label",{class:"field",for:u.id},f,jt("div",{class:"field-row"},u,OM(u)));r.append(jt("label",{class:"field",for:"setName"},"Name",o),d(c,"Ceiling height in metres"),d(l,"Longer side in metres, wall to wall"),d(h,"Shorter side in metres, wall to wall"),jt("p",{text:"Roomwalk guesses the size from the photo, taking it to be 1.5 m above the floor. Enter what you measured (a laser measure is ideal) and the room and every export are made to match. Leave a side empty to keep the guess."}),jt("button",{class:"btn btn-primary",type:"button",text:"Save",onclick:()=>{let u=zl(c.value),f=zl(l.value),p=zl(h.value);if(u!==null&&(u<1.8||u>8)||[f,p].some(M=>M!==null&&(M<.5||M>50))){Kt("Check the numbers: they are in metres.",4800);return}let _=[f,p].filter(M=>M!==null).sort((M,v)=>v-M),g={..._.length===2?{long:_[0],short:_[1]}:f!==null?{long:f}:p!==null?{short:p}:{}};u!==null&&(t.height||Math.abs(u-G.geom.height)>.004)&&(g.height=u);let m=Ri({...n,measure:g});if(!m.ok){Kt(m.issues[0],4800);return}n.name=o.value.trim().slice(0,60)||n.name,u!==null&&Math.abs(u-G.geom.height)>.004&&(n.camH=Wu(n.ceilRatio,u)),n.measure=Object.keys(g).length?g:void 0,oi(),en(),Yo(),Kt("Saved.")}}))})}function OM(n){return jt("button",{class:"btn btn-icon",type:"button","aria-label":"Read the number from a photo of the laser measure",title:"Read from a photo",onclick:t=>{t.preventDefault(),zM(n)}},Hl("i-camera"))}async function Jl(n,t){if(ri){try{Kt("Saved to "+await bd(n,t),6e3)}catch(e){Kt(e.message||"The file could not be saved.",6e3)}return}if(!G.downloads){if(window.claude){Kt("Saving files is not available in this view. Open Roomwalk in your phone browser to save.",6500);return}try{let e=URL.createObjectURL(t instanceof Blob?t:new Blob([t])),i=jt("a",{href:e,download:n});document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(e),6e4),Kt("Saving "+n,4e3)}catch{Kt("The file could not be saved.",5e3)}return}try{let e=await G.downloads.save({filename:n,data:t});Kt(e.status==="saved"?"Saved "+n:"Sent "+n,4e3)}catch(e){let i=e&&e.code;if(i==="declined")return;Kt(i==="host_unavailable"?"This app cannot save files. Open Roomwalk in your phone browser to save.":i==="too_large"?"That file is too large to save here.":"The file could not be saved.",6500)}}async function kM(){en();let n=await ii(G.pano,"image/jpeg",.92);await Jl(Io(G.room.name)+"-panorama.jpg",n)}async function BM(){en(),on("Preparing files",0);try{let n=G.room,t=await cd({name:n.name,geom:G.geom,panoCanvas:G.pano,tilt:vo(n.tilt.pitch,n.tilt.roll),camH:n.camH,measure:n.measure,onProgress:(e,i)=>on(i,e)});tn(),await Jl(Io(n.name)+".zip",t)}catch(n){console.error(n),tn(),Kt("Something went wrong while building the files.",5e3)}}ot("importBtn").addEventListener("click",()=>ot("file").click());ot("file").addEventListener("change",()=>{let n=ot("file").files&&ot("file").files[0];ot("file").value="",n&&fM(n)});ot("sampleBtn").addEventListener("click",MM);ot("edBack").addEventListener("click",async()=>{await oi(),Li()});ot("edLevel").addEventListener("click",IM);ot("edHelp").addEventListener("click",PM);ot("edCeilSlider").addEventListener("input",n=>{G.room.ceilRatio=parseFloat(n.target.value),G.ed.ceilTouched=!0,$l(),Di(),xr(),ot("edBuild")&&!ot("edBuild").classList.contains("btn-primary")&&Cs()});ot("wkBack").addEventListener("click",Li);ot("wkWalk").addEventListener("click",()=>jl("walk"));ot("wkDoll").addEventListener("click",()=>jl("dollhouse"));ot("wkMenu").addEventListener("click",UM);ot("wkMotion").addEventListener("click",LM);window.__rwHandleBack=()=>ot("sheet").hidden?ot("busy").hidden?G.view==="capture"?(Yl(),!0):G.view==="editor"?(oi().then(Li),!0):G.view==="walk"?(Li(),!0):!1:!0:(en(),!0);ot("captureBtn").addEventListener("click",Tf);ot("capStart").addEventListener("click",mM);ot("capBack").addEventListener("click",Yl);ot("capCancel").addEventListener("click",Yl);ot("capFinish").addEventListener("click",xM);window.addEventListener("resize",()=>{G.capture&&G.capture.resize()});!window.claude&&pr.supported()&&(ot("captureBtn").hidden=!1,ot("captureBtn").classList.add("btn-primary"),ot("captureBtn").classList.remove("btn-ghost"),ot("importBtn").classList.remove("btn-primary"),ot("importBtn").classList.add("btn-ghost"));ot("sheetClose").addEventListener("click",en);ot("sheetBackdrop").addEventListener("click",en);window.addEventListener("keydown",n=>{n.key==="Escape"&&en()});document.addEventListener("visibilitychange",()=>{document.hidden&&oi()});var Rs=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Rs=n,ot("installBtn").hidden=!1});window.addEventListener("appinstalled",()=>{Rs=null,ot("installBtn").hidden=!0});ot("installBtn").addEventListener("click",async()=>{if(Rs){Rs.prompt();try{await Rs.userChoice}catch{}Rs=null,ot("installBtn").hidden=!0}});try{window.claude&&window.claude.use&&window.claude.use("downloads").then(n=>{G.downloads=n}).catch(()=>{})}catch{}Sf();function zM(n){let t=null,e=()=>{t&&t.getTracks().forEach(h=>h.stop()),t=null},i=jt("video",{class:"meter-video",muted:!0,playsinline:!0,autoplay:!0}),s=jt("div",{class:"meter-frame"}),r=jt("p",{text:"Starting the camera\u2026"}),o=jt("button",{class:"btn btn-primary",type:"button",text:"Read the display",disabled:!0}),a=jt("button",{class:"btn btn-ghost",type:"button",text:"Choose a photo instead"}),c=()=>Wl(),l=async h=>{e(),on("Reading the display");try{let{readMeterPhoto:d}=await Promise.resolve().then(()=>(Bl(),kl)),u=await d(h);if(tn(),u&&u.metres){let f=n.id;Wl();let p=ot(f);p&&(p.value=u.metres.toFixed(3).replace(/0$/,""),p.focus()),Kt(`Read ${u.text}. Check it matches the display, then Save.`,6e3)}else Kt("No measurement could be read. Try again closer and straight on, or type it in.",6e3)}catch(d){console.error(d),tn(),Kt("The photo could not be read. Type the number in instead.",5e3)}};yr("Read the laser measure",h=>{h.append(jt("div",{class:"meter-view"},i,s),r,o,a,jt("button",{class:"btn btn-ghost",type:"button",text:"Back",onclick:()=>{e(),c()}}))},e),o.onclick=()=>{let h=i.videoWidth,d=i.videoHeight;if(!h)return;let u=i.getBoundingClientRect(),f=s.getBoundingClientRect(),p=Math.max(u.width/h,u.height/d),_=(u.width-h*p)/2,g=(u.height-d*p)/2,m=(f.left-u.left-_)/p,M=(f.top-u.top-g)/p,v=f.width/p,x=f.height/p,S=document.createElement("canvas");S.width=Math.round(v),S.height=Math.round(x),S.getContext("2d").drawImage(i,m,M,v,x,0,0,S.width,S.height),l(S)},a.onclick=()=>{let h=jt("input",{type:"file",accept:"image/*"});h.onchange=()=>{let d=h.files&&h.files[0];d&&l(d)},h.click()},(async()=>{try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}}}),i.srcObject=t;try{await i.play()}catch{}r.textContent="Fit the main reading inside the frame, hold still and tap Read.",o.disabled=!1}catch{r.textContent="The camera is not available here. Choose a photo of the display instead."}})()}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
