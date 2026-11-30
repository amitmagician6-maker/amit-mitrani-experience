(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var gd={exports:{}},ul={};var uv;function YM(){if(uv)return ul;uv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return ul.Fragment=e,ul.jsx=i,ul.jsxs=i,ul}var cv;function WM(){return cv||(cv=1,gd.exports=YM()),gd.exports}var X=WM(),_d={exports:{}},ce={};var fv;function jM(){if(fv)return ce;fv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,x={};function N(B,ft,$){this.props=B,this.context=ft,this.refs=x,this.updater=$||A}N.prototype.isReactComponent={},N.prototype.setState=function(B,ft){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ft,"setState")},N.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function P(){}P.prototype=N.prototype;function C(B,ft,$){this.props=B,this.context=ft,this.refs=x,this.updater=$||A}var I=C.prototype=new P;I.constructor=C,y(I,N.prototype),I.isPureReactComponent=!0;var F=Array.isArray;function L(){}var V={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(B,ft,$){var it=$.ref;return{$$typeof:o,type:B,key:ft,ref:it!==void 0?it:null,props:$}}function k(B,ft){return w(B.type,ft,B.props)}function at(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function ct(B){var ft={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return ft[$]})}var gt=/\/+/g;function ut(B,ft){return typeof B=="object"&&B!==null&&B.key!=null?ct(""+B.key):ft.toString(36)}function Y(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(L,L):(B.status="pending",B.then(function(ft){B.status==="pending"&&(B.status="fulfilled",B.value=ft)},function(ft){B.status==="pending"&&(B.status="rejected",B.reason=ft)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function st(B,ft,$,it,Et){var Lt=typeof B;(Lt==="undefined"||Lt==="boolean")&&(B=null);var Ct=!1;if(B===null)Ct=!0;else switch(Lt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(B.$$typeof){case o:case e:Ct=!0;break;case _:return Ct=B._init,st(Ct(B._payload),ft,$,it,Et)}}if(Ct)return Et=Et(B),Ct=it===""?"."+ut(B,0):it,F(Et)?($="",Ct!=null&&($=Ct.replace(gt,"$&/")+"/"),st(Et,ft,$,"",function(z){return z})):Et!=null&&(at(Et)&&(Et=k(Et,$+(Et.key==null||B&&B.key===Et.key?"":(""+Et.key).replace(gt,"$&/")+"/")+Ct)),ft.push(Et)),1;Ct=0;var Tt=it===""?".":it+":";if(F(B))for(var Wt=0;Wt<B.length;Wt++)it=B[Wt],Lt=Tt+ut(it,Wt),Ct+=st(it,ft,$,Lt,Et);else if(Wt=T(B),typeof Wt=="function")for(B=Wt.call(B),Wt=0;!(it=B.next()).done;)it=it.value,Lt=Tt+ut(it,Wt++),Ct+=st(it,ft,$,Lt,Et);else if(Lt==="object"){if(typeof B.then=="function")return st(Y(B),ft,$,it,Et);throw ft=String(B),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function K(B,ft,$){if(B==null)return B;var it=[],Et=0;return st(B,it,"","",function(Lt){return ft.call($,Lt,Et++)}),it}function xt(B){if(B._status===-1){var ft=B._result,$=ft();$.then(function(it){(B._status===0||B._status===-1)&&(B._status=1,B._result=it,$.status===void 0&&($.status="fulfilled",$.value=it))},function(it){(B._status===0||B._status===-1)&&(B._status=2,B._result=it,$.status===void 0&&($.status="rejected",$.reason=it))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var yt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Vt(B){var ft=V.T,$={};$.types=ft!==null?ft.types:null,V.T=$;try{var it=B(),Et=V.S;Et!==null&&Et($,it),typeof it=="object"&&it!==null&&typeof it.then=="function"&&it.then(L,yt)}catch(Lt){yt(Lt)}finally{ft!==null&&$.types!==null&&(ft.types=$.types),V.T=ft}}function le(B){var ft=V.T;if(ft!==null){var $=ft.types;$===null?ft.types=[B]:$.indexOf(B)===-1&&$.push(B)}else Vt(le.bind(null,B))}var Re={map:K,forEach:function(B,ft,$){K(B,function(){ft.apply(this,arguments)},$)},count:function(B){var ft=0;return K(B,function(){ft++}),ft},toArray:function(B){return K(B,function(ft){return ft})||[]},only:function(B){if(!at(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ce.Activity=g,ce.Children=Re,ce.Component=N,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=C,ce.StrictMode=s,ce.Suspense=p,ce.ViewTransition=S,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,ce.__COMPILER_RUNTIME={__proto__:null,c:function(B){return V.H.useMemoCache(B)}},ce.addTransitionType=le,ce.cache=function(B){return function(){return B.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(B,ft,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var it=y({},B.props),Et=B.key;if(ft!=null)for(Lt in ft.key!==void 0&&(Et=""+ft.key),ft)!D.call(ft,Lt)||Lt==="key"||Lt==="__self"||Lt==="__source"||Lt==="ref"&&ft.ref===void 0||(it[Lt]=ft[Lt]);var Lt=arguments.length-2;if(Lt===1)it.children=$;else if(1<Lt){for(var Ct=Array(Lt),Tt=0;Tt<Lt;Tt++)Ct[Tt]=arguments[Tt+2];it.children=Ct}return w(B.type,Et,it)},ce.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:u,_context:B},B},ce.createElement=function(B,ft,$){var it,Et={},Lt=null;if(ft!=null)for(it in ft.key!==void 0&&(Lt=""+ft.key),ft)D.call(ft,it)&&it!=="key"&&it!=="__self"&&it!=="__source"&&(Et[it]=ft[it]);var Ct=arguments.length-2;if(Ct===1)Et.children=$;else if(1<Ct){for(var Tt=Array(Ct),Wt=0;Wt<Ct;Wt++)Tt[Wt]=arguments[Wt+2];Et.children=Tt}if(B&&B.defaultProps)for(it in Ct=B.defaultProps,Ct)Et[it]===void 0&&(Et[it]=Ct[it]);return w(B,Lt,Et)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(B){return{$$typeof:d,render:B}},ce.isValidElement=at,ce.lazy=function(B){return{$$typeof:_,_payload:{_status:-1,_result:B},_init:xt}},ce.memo=function(B,ft){return{$$typeof:m,type:B,compare:ft===void 0?null:ft}},ce.startTransition=Vt,ce.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},ce.use=function(B){return V.H.use(B)},ce.useActionState=function(B,ft,$){return V.H.useActionState(B,ft,$)},ce.useCallback=function(B,ft){return V.H.useCallback(B,ft)},ce.useContext=function(B){return V.H.useContext(B)},ce.useDebugValue=function(){},ce.useDeferredValue=function(B,ft){return V.H.useDeferredValue(B,ft)},ce.useEffect=function(B,ft){return V.H.useEffect(B,ft)},ce.useEffectEvent=function(B){return V.H.useEffectEvent(B)},ce.useId=function(){return V.H.useId()},ce.useImperativeHandle=function(B,ft,$){return V.H.useImperativeHandle(B,ft,$)},ce.useInsertionEffect=function(B,ft){return V.H.useInsertionEffect(B,ft)},ce.useLayoutEffect=function(B,ft){return V.H.useLayoutEffect(B,ft)},ce.useMemo=function(B,ft){return V.H.useMemo(B,ft)},ce.useOptimistic=function(B,ft){return V.H.useOptimistic(B,ft)},ce.useReducer=function(B,ft,$){return V.H.useReducer(B,ft,$)},ce.useRef=function(B){return V.H.useRef(B)},ce.useState=function(B){return V.H.useState(B)},ce.useSyncExternalStore=function(B,ft,$){return V.H.useSyncExternalStore(B,ft,$)},ce.useTransition=function(){return V.H.useTransition()},ce.version="19.3.1",ce}var hv;function qp(){return hv||(hv=1,_d.exports=jM()),_d.exports}var oe=qp(),vd={exports:{}},cl={},xd={exports:{}},Sd={};var dv;function ZM(){return dv||(dv=1,(function(o){function e(Y,st){var K=Y.length;Y.push(st);t:for(;0<K;){var xt=K-1>>>1,yt=Y[xt];if(0<l(yt,st))Y[xt]=st,Y[K]=yt,K=xt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var st=Y[0],K=Y.pop();if(K!==st){Y[0]=K;t:for(var xt=0,yt=Y.length,Vt=yt>>>1;xt<Vt;){var le=2*(xt+1)-1,Re=Y[le],B=le+1,ft=Y[B];if(0>l(Re,K))B<yt&&0>l(ft,Re)?(Y[xt]=ft,Y[B]=K,xt=B):(Y[xt]=Re,Y[le]=K,xt=le);else if(B<yt&&0>l(ft,K))Y[xt]=ft,Y[B]=K,xt=B;else break t}}return st}function l(Y,st){var K=Y.sortIndex-st.sortIndex;return K!==0?K:Y.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],_=1,g=null,S=3,M=!1,T=!1,A=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function C(Y){for(var st=i(m);st!==null;){if(st.callback===null)s(m);else if(st.startTime<=Y)s(m),st.sortIndex=st.expirationTime,e(p,st);else break;st=i(m)}}function I(Y){if(A=!1,C(Y),!T)if(i(p)!==null)T=!0,F||(F=!0,at());else{var st=i(m);st!==null&&ut(I,st.startTime-Y)}}var F=!1,L=-1,V=5,D=-1;function w(){return y?!0:!(o.unstable_now()-D<V)}function k(){if(y=!1,F){var Y=o.unstable_now();D=Y;var st=!0;try{t:{T=!1,A&&(A=!1,N(L),L=-1),M=!0;var K=S;try{e:{for(C(Y),g=i(p);g!==null&&!(g.expirationTime>Y&&w());){var xt=g.callback;if(typeof xt=="function"){g.callback=null,S=g.priorityLevel;var yt=xt(g.expirationTime<=Y);if(Y=o.unstable_now(),typeof yt=="function"){g.callback=yt,C(Y),st=!0;break e}g===i(p)&&s(p),C(Y)}else s(p);g=i(p)}if(g!==null)st=!0;else{var Vt=i(m);Vt!==null&&ut(I,Vt.startTime-Y),st=!1}}break t}finally{g=null,S=K,M=!1}st=void 0}}finally{st?at():F=!1}}}var at;if(typeof P=="function")at=function(){P(k)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,gt=ct.port2;ct.port1.onmessage=k,at=function(){gt.postMessage(null)}}else at=function(){x(k,0)};function ut(Y,st){L=x(function(){Y(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(Y){switch(S){case 1:case 2:case 3:var st=3;break;default:st=S}var K=S;S=st;try{return Y()}finally{S=K}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,st){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var K=S;S=Y;try{return st()}finally{S=K}},o.unstable_scheduleCallback=function(Y,st,K){var xt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?xt+K:xt):K=xt,Y){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=K+yt,Y={id:_++,callback:st,priorityLevel:Y,startTime:K,expirationTime:yt,sortIndex:-1},K>xt?(Y.sortIndex=K,e(m,Y),i(p)===null&&Y===i(m)&&(A?(N(L),L=-1):A=!0,ut(I,K-xt))):(Y.sortIndex=yt,e(p,Y),T||M||(T=!0,F||(F=!0,at()))),Y},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(Y){var st=S;return function(){var K=S;S=st;try{return Y.apply(this,arguments)}finally{S=K}}}})(Sd)),Sd}var pv;function KM(){return pv||(pv=1,xd.exports=ZM()),xd.exports}var yd={exports:{}},Ln={};var mv;function QM(){if(mv)return Ln;mv=1;var o=qp();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)g+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:_,containerInfo:g,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ln.browser=function(_){return{$$typeof:u,_reason:_}},Ln.createPortal=function(_,g){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,S)},Ln.flushSync=function(_){var g=p.T,S=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=S,s.d.f()}},Ln.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Ln.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Ln.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var S=g.as,M=m(S,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,A=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;S==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:A}):S==="script"&&s.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:A,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Ln.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var S=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Ln.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var S=g.as,M=m(S,g.crossOrigin);s.d.L(_,S,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Ln.preloadModule=function(_,g){if(typeof _=="string")if(g){var S=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Ln.requestFormReset=function(_){s.d.r(_)},Ln.unstable_batchedUpdates=function(_,g){return _(g)},Ln.useFormState=function(_,g,S){return p.H.useFormState(_,g,S)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var gv;function JM(){if(gv)return yd.exports;gv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),yd.exports=QM(),yd.exports}var _v;function $M(){if(_v)return cl;_v=1;var o=KM(),e=qp(),i=JM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var v=!1,E=c.child;E;){if(E===a){v=!0,a=c,r=f;break}if(E===r){v=!0,r=c,a=f;break}E=E.sibling}if(!v){for(E=f.child;E;){if(E===a){v=!0,a=f,r=c;break}if(E===r){v=!0,r=f,a=c;break}E=E.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,N=null;function P(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function C(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(x=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,V=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),at=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),le=Symbol.for("react.legacy_hidden"),Re=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),$=Symbol.iterator;function it(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Lt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case k:return"Fragment";case ct:return"Profiler";case at:return"StrictMode";case st:return"Suspense";case K:return"SuspenseList";case Vt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case ut:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Lt(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return Lt(t(n))}catch{}}return null}var Ct=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z={pending:!1,data:null,method:null,action:null},Xe=[],re=-1;function Jt(t){return{current:t}}function Ot(t){0>re||(t.current=Xe[re],Xe[re]=null,re--)}function ae(t,n){re++,Xe[re]=t.current,t.current=n}var Ht=Jt(null),ue=Jt(null),We=Jt(null),Ze=Jt(null);function U(t,n){switch(ae(We,n),ae(ue,t),ae(Ht,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?v0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=v0(n),t=x0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ot(Ht),ae(Ht,t)}function b(){Ot(Ht),Ot(ue),Ot(We)}function et(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,ae(Ze,t)),n=Ht.current;var a=x0(n,t.type);n!==a&&(ae(ue,t),ae(Ht,a))}function pt(t){ue.current===t&&(Ot(Ht),Ot(ue)),Ze.current===t&&(Ot(Ze),Hr._currentValue=z)}var St,ht;function Xt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+ht}var wt=!1;function Zt(t,n){if(!t||wt)return"";wt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Nt){var q=Nt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Nt){q=Nt}mt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){q=Nt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Nt){if(Nt&&q&&typeof Nt.stack=="string")return[Nt.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],E=f[1];if(v&&E){var O=v.split(`
`),j=E.split(`
`);for(c=r=0;r<O.length&&!O[r].includes("DetermineComponentFrameRoot");)r++;for(;c<j.length&&!j[c].includes("DetermineComponentFrameRoot");)c++;if(r===O.length||c===j.length)for(r=O.length-1,c=j.length-1;1<=r&&0<=c&&O[r]!==j[c];)c--;for(;1<=r&&0<=c;r--,c--)if(O[r]!==j[c]){if(r!==1||c!==1)do if(r--,c--,0>c||O[r]!==j[c]){var nt=`
`+O[r].replace(" at new "," at ");return t.displayName&&nt.includes("<anonymous>")&&(nt=nt.replace("<anonymous>",t.displayName)),nt}while(1<=r&&0<=c);break}}}finally{wt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Xt(a):""}function Qt(t,n){switch(t.tag){case 26:case 27:case 5:return Xt(t.type);case 16:return Xt("Lazy");case 13:return t.child!==n&&n!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return Zt(t.type,!1);case 11:return Zt(t.type.render,!1);case 1:return Zt(t.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=Qt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Pt=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,Kt=o.unstable_cancelCallback,zt=o.unstable_shouldYield,he=o.unstable_requestPaint,G=o.unstable_now,Rt=o.unstable_getCurrentPriorityLevel,Ut=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,Mt=o.unstable_NormalPriority,vt=o.unstable_LowPriority,jt=o.unstable_IdlePriority,fe=o.log,qe=o.unstable_setDisableYieldValue,Ee=null,en=null;function vn(t){if(typeof fe=="function"&&qe(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(Ee,t)}catch{}}var On=Math.clz32?Math.clz32:Nl,ia=Math.log,xo=Math.LN2;function Nl(t){return t>>>=0,t===0?32:31-(ia(t)/xo|0)|0}var vs=256,aa=262144,xs=4194304;function pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ss(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~f,r!==0?c=pi(r):(v&=E,v!==0?c=pi(v):a||(a=E&~t,a!==0&&(c=pi(a))))):(E=r&~f,E!==0?c=pi(E):v!==0?c=pi(v):a||(a=r&~t,a!==0&&(c=pi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Oa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ll(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-On(a),c=1<<r;n|=t[r],a&=~c}return n}function kc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ol(){var t=xs;return xs<<=1,(xs&62914560)===0&&(xs=4194304),t}function So(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ys(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Xc(t,n,a,r,c,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,O=t.expirationTimes,j=t.hiddenUpdates;for(a=v&~a;0<a;){var nt=31-On(a),mt=1<<nt;E[nt]=0,O[nt]=-1;var q=j[nt];if(q!==null)for(j[nt]=null,nt=0;nt<q.length;nt++){var tt=q[nt];tt!==null&&(tt.lane&=-536870913)}a&=~mt}r!==0&&R(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function R(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-On(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Z(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-On(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function ot(t,n){var a=n&-n;return a=(a&42)!==0?1:lt(a),(a&(t.suspendedLanes|n))!==0?0:a}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Q(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function bt(){var t=Wt.p;return t!==0?t:(t=window.event,t===void 0?32:nv(t.type))}function It(t,n){var a=Wt.p;try{return Wt.p=t,n()}finally{Wt.p=a}}var Ft=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ft,qt="__reactProps$"+Ft,ne="__reactContainer$"+Ft,te="__reactEvents$"+Ft,Se="__reactListeners$"+Ft,Be="__reactHandles$"+Ft,$e="__reactResources$"+Ft,Pe="__reactMarker$"+Ft,Ue="__reactLoad$"+Ft;function ee(t){delete t[Dt],delete t[qt],delete t[Se],delete t[Be]}function ze(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=z0(t);t!==null;){if(a=t[Dt])return a;t=z0(t)}return n}t=a,a=t.parentNode}return null}function _e(t){if(t=t[Dt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function xn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function ii(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[Pe]=!0}function Pa(t){t[Ue]=void 0}var Ke=new Set,Hn={};function cn(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Hn[t]=n,t=0;t<n.length;t++)Ke.add(n[t])}var Pn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ir={},Gi={};function fS(t){return Pt.call(Gi,t)?!0:Pt.call(ir,t)?!1:Pn.test(t)?Gi[t]=!0:(ir[t]=!0,!1)}var Le=!1;function am(){var t=Le;return Le=!1,t}function Pl(t,n,a){if(fS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ai(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function sm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function hS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function qc(t){if(!t._valueTracker){var n=sm(t)?"checked":"value";t._valueTracker=hS(t,n,""+t[n])}}function rm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=sm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var dS=/[\n"\\]/g;function mi(t){return t.replace(dS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Yc(t,n,a,r,c,f,v,E){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ai(n)):t.value!==""+ai(n)&&(t.value=""+ai(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?Wc(t,ai(t.value)):Wc(t,ai(n)):a!=null?Wc(t,ai(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ai(E):t.removeAttribute("name")}function om(t,n,a,r,c,f,v,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){qc(t);return}a=a!=null?""+ai(a):"",n=n!=null?""+ai(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),qc(t)}function Wc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ai(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function lm(t,n,a){if(n!=null&&(n=""+ai(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ai(a):""}function um(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ai(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),qc(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var pS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||pS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function fm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(cm(t,c,r),Le=!0)}else for(var f in n)n.hasOwnProperty(f)&&cm(t,f,n[f])}function jc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return gS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var Zc=null;function Kc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function hm(t){var n=_e(t);if(n&&(t=n.stateNode)){var a=t[qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Yc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+mi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[qt]||null;if(!c)throw Error(s(90));Yc(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&rm(r)}break t;case"textarea":lm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var Qc=!1;function dm(t,n,a){if(Qc)return t(n,a);Qc=!0;try{var r=t(n);return r}finally{if(Qc=!1,(rr!==null||or!==null)&&(Iu(),rr&&(n=rr,t=or,or=rr=null,hm(n),t)))for(n=0;n<t.length;n++)hm(t[n])}}function yo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[qt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jc=!1;if(ra)try{var Mo={};Object.defineProperty(Mo,"passive",{get:function(){Jc=!0}}),window.addEventListener("test",Mo,Mo),window.removeEventListener("test",Mo,Mo)}catch{Jc=!1}var za=null,$c=null,Bl=null;function pm(){if(Bl)return Bl;var t,n=$c,a=n.length,r,c="value"in za?za.value:za.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===c[f-r];r++);return Bl=c.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function mm(){return!1}function Gn(t){function n(a,r,c,f,v){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Hl:mm,this.isPropagationStopped=mm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Gn(Ia),Eo=L({},Ia,{view:0,detail:0}),_S=Gn(Eo),tf,ef,To,Vl=L({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:af,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(tf=t.screenX-To.screenX,ef=t.screenY-To.screenY):ef=tf=0,To=t),tf)},movementY:function(t){return"movementY"in t?t.movementY:ef}}),gm=Gn(Vl),vS=L({},Vl,{dataTransfer:0}),xS=Gn(vS),SS=L({},Eo,{relatedTarget:0}),nf=Gn(SS),yS=L({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),MS=Gn(yS),ES=L({},Ia,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),TS=Gn(ES),bS=L({},Ia,{data:0}),_m=Gn(bS),AS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},RS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},CS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=CS[t])?!!n[t]:!1}function af(){return wS}var DS=L({},Eo,{key:function(t){if(t.key){var n=AS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?RS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:af,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),US=Gn(DS),NS=L({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vm=Gn(NS),LS=L({},Ia,{submitter:0}),OS=Gn(LS),PS=L({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:af}),zS=Gn(PS),IS=L({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),BS=Gn(IS),FS=L({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),HS=Gn(FS),GS=L({},Ia,{newState:0,oldState:0,source:0}),VS=Gn(GS),kS=[9,13,27,32],sf=ra&&"CompositionEvent"in window,bo=null;ra&&"documentMode"in document&&(bo=document.documentMode);var XS=ra&&"TextEvent"in window&&!bo,xm=ra&&(!sf||bo&&8<bo&&11>=bo),Sm=" ",ym=!1;function Mm(t,n){switch(t){case"keyup":return kS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Em(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function qS(t,n){switch(t){case"compositionend":return Em(n);case"keypress":return n.which!==32?null:(ym=!0,Sm);case"textInput":return t=n.data,t===Sm&&ym?null:t;default:return null}}function YS(t,n){if(lr)return t==="compositionend"||!sf&&Mm(t,n)?(t=pm(),Bl=$c=za=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return xm&&n.locale!=="ko"?null:n.data;default:return null}}var WS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!WS[t.type]:n==="textarea"}function bm(t,n,a,r){rr?or?or.push(r):or=[r]:rr=r,n=ku(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ao=null,Ro=null;function jS(t){h0(t,0)}function kl(t){var n=xn(t);if(rm(n))return t}function Am(t,n){if(t==="change")return n}var Rm=!1;if(ra){var rf;if(ra){var of="oninput"in document;if(!of){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),of=typeof Cm.oninput=="function"}rf=of}else rf=!1;Rm=rf&&(!document.documentMode||9<document.documentMode)}function wm(){Ao&&(Ao.detachEvent("onpropertychange",Dm),Ro=Ao=null)}function Dm(t){if(t.propertyName==="value"&&kl(Ro)){var n=[];bm(n,Ro,t,Kc(t)),dm(jS,n)}}function ZS(t,n,a){t==="focusin"?(wm(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",Dm)):t==="focusout"&&wm()}function KS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Ro)}function QS(t,n){if(t==="click")return kl(n)}function JS(t,n){if(t==="input"||t==="change")return kl(n)}function $S(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var si=typeof Object.is=="function"?Object.is:$S;function Co(t,n){if(si(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!Pt.call(n,c)||!si(t[c],n[c]))return!1}return!0}function lf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Um(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Nm(t,n){var a=Um(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Um(a)}}function Lm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Lm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Om(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=lf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=lf(t.document)}return n}function uf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ty=ra&&"documentMode"in document&&11>=document.documentMode,ur=null,cf=null,wo=null,ff=!1;function Pm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ff||ur==null||ur!==lf(r)||(r=ur,"selectionStart"in r&&uf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),wo&&Co(wo,r)||(wo=r,r=ku(cf,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ur)))}function Ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cr={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},hf={},zm={};ra&&(zm=document.createElement("div").style,"AnimationEvent"in window||(delete cr.animationend.animation,delete cr.animationiteration.animation,delete cr.animationstart.animation),"TransitionEvent"in window||delete cr.transitionend.transition);function Es(t){if(hf[t])return hf[t];if(!cr[t])return t;var n=cr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in zm)return hf[t]=n[a];return t}var Im=Es("animationend"),Bm=Es("animationiteration"),Fm=Es("animationstart"),ey=Es("transitionrun"),ny=Es("transitionstart"),iy=Es("transitioncancel"),Hm=Es("transitionend"),Gm=new Map,df="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");df.push("scrollEnd");function Ri(t,n){Gm.set(t,n),cn(n,[t])}var ay=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ui.identifierPrefix;var a=ay++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Vm(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function la(t,n){return t=Vm(t),n=Vm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],fr=0,pf=0;function ql(){for(var t=fr,n=pf=fr=0;n<t;){var a=gi[n];gi[n++]=null;var r=gi[n];gi[n++]=null;var c=gi[n];gi[n++]=null;var f=gi[n];if(gi[n++]=null,r!==null&&c!==null){var v=r.pending;v===null?c.next=c:(c.next=v.next,v.next=c),r.pending=c}f!==0&&km(a,c,f)}}function Yl(t,n,a,r){gi[fr++]=t,gi[fr++]=n,gi[fr++]=a,gi[fr++]=r,pf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function mf(t,n,a,r){return Yl(t,n,a,r),Wl(t)}function Ts(t,n){return Yl(t,null,null,n),Wl(t)}function km(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-On(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Wl(t){if(50<Qo)throw Qo=0,zu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function sy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new sy(t,n,a,r)}function gf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Xm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,r,c,f){var v=0;if(r=t,typeof r=="function")gf(r)&&(v=1);else if(typeof r=="string")v=LM(t,a,Ht.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Vt:return t=Zn(31,a,n,c),t.elementType=Vt,t.lanes=f,t;case k:return bs(a.children,c,f,n);case at:v=8,c|=24;break;case ct:return t=Zn(12,a,n,c|2),t.elementType=ct,t.lanes=f,t;case st:return t=Zn(13,a,n,c),t.elementType=st,t.lanes=f,t;case K:return t=Zn(19,a,n,c),t.elementType=K,t.lanes=f,t;case le:case B:return t=c|32,t=Zn(30,a,n,t),t.elementType=B,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:v=10;break t;case gt:v=9;break t;case Y:v=11;break t;case xt:v=14;break t;case yt:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(v,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function bs(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function _f(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function qm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function vf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Ym=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=Ym.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},Ym.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var dr=[],pr=0,Zl=null,Do=0,vi=[],xi=0,Ba=null,ki=1,Xi="";function ca(t,n){dr[pr++]=Do,dr[pr++]=Zl,Zl=t,Do=n}function Wm(t,n,a){vi[xi++]=ki,vi[xi++]=Xi,vi[xi++]=Ba,Ba=t;var r=ki;t=Xi;var c=32-On(r)-1;r&=~(1<<c),a+=1;var f=32-On(n)+c;if(30<f){var v=c-c%5;f=(r&(1<<v)-1).toString(32),r>>=v,c-=v,ki=1<<32-On(n)+c|a<<c|r,Xi=f+t}else ki=1<<f|a<<c|r,Xi=t}function Kl(t){t.return!==null&&(ca(t,1),Wm(t,1,0))}function xf(t){for(;t===Zl;)Zl=dr[--pr],dr[pr]=null,Do=dr[--pr],dr[pr]=null;for(;t===Ba;)Ba=vi[--xi],vi[xi]=null,Xi=vi[--xi],vi[xi]=null,ki=vi[--xi],vi[xi]=null}function jm(t,n){vi[xi++]=ki,vi[xi++]=Xi,vi[xi++]=Ba,ki=n.id,Xi=n.overflow,Ba=t}var En=null,Qe=null,ve=!1,Fa=null,Si=!1,Sf=Error(s(519));function Ha(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(_i(n,t)),Sf}function Zm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Dt]=t,n[qt]=r,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Me($o[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),om(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),um(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||g0(n.textContent,a)?(r.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),r.onScroll!=null&&Me("scroll",n),r.onScrollEnd!=null&&Me("scrollend",n),r.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Ha(t,!0)}function Ql(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:En=En.return}}function mr(t){if(t!==En)return!1;if(!ve)return Ql(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Kh(t.type,t.memoizedProps)),a=!a),a&&Qe&&Ha(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=P0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=P0(t)}else n===27?(n=Qe,ns(t.type)?(t=sd,sd=null,Qe=t):Qe=n):Qe=En?Mi(t.stateNode.nextSibling):null;return!0}function As(){Qe=En=null,ve=!1}function yf(){var t=Fa;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Fa=null),t}function Uo(t){Fa===null?Fa=[t]:Fa.push(t)}var Mf=Jt(null),Rs=null,fa=null;function Ga(t,n,a){ae(Mf,n._currentValue),n._currentValue=a}function ha(t){t._currentValue=Mf.current,Ot(Mf)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Ef(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var v=c.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=c;for(var O=0;O<n.length;O++)if(E.context===n[O]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),Jl(f.return,a,t),r||(v=null);break t}f=E.next}}else if(c.tag===18){if(v=c.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),Jl(v,a,t),v=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,v=c.alternate,v!==null&&(v.lanes|=a),Jl(c.return,a,t),v=c.child,v=v!==null?v.sibling:null):v=c.child;if(v!==null)v.return=c;else for(v=c;v!==null;){if(v===t){v=null;break}if(c=v.sibling,c!==null){c.return=v.return,v=c;break}v=v.return}c=v}}function Cs(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var v=c.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var E=c.type;si(c.pendingProps.value,v.value)||(t!==null?t.push(E):t=[E])}}else if(c===Ze.current){if(v=c.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}c=c.return}return t!==null&&Ef(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!si(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ws(t){Rs=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return Km(Rs,t)}function tu(t,n){return Rs===null&&ws(t),Km(t,n)}function Km(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(s(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var ry=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},oy=o.unstable_scheduleCallback,ly=o.unstable_NormalPriority,fn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Tf(){return{controller:new ry,data:new Map,refCount:0}}function No(t){t.refCount--,t.refCount===0&&oy(ly,function(){t.controller.abort()})}function Qm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Lo=null;function uy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,bf=0,Ds=0,gr=null;function cy(t,n){if(Oo===null){var a=Oo=[];bf=0,Ds=Gh(),gr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return bf++,n.then(Jm,Jm),n}function Jm(){if(--bf===0&&(Lo=null,Oo!==null)){gr!==null&&(gr.status="fulfilled");var t=Oo;Oo=null,Ds=0,gr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function fy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var $m=Tt.S;Tt.S=function(t,n){if(q_=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&cy(t,n),Lo!==null)for(var a=Or;a!==null;)Qm(a,Lo),a=a.next;if(a=t.types,a!==null){for(var r=Or;r!==null;)Qm(r,a),r=r.next;if(Ds!==0){r=Lo,r===null&&(r=Lo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}$m!==null&&$m(t,n)};var Us=Jt(null);function Af(){var t=Us.current;return t!==null?t:je.pooledCache}function eu(t,n){n===null?ae(Us,Us.current):ae(Us,n.pool)}function tg(){var t=Af();return t===null?null:{parent:fn._currentValue,pool:t}}var _r=Error(s(460)),Rf=Error(s(474)),nu=Error(s(542)),iu={then:function(){}};function eg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ng(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ag(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ag(t),t}throw Ls=n,_r}}function Ns(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ls=a,_r):a}}var Ls=null;function ig(){if(Ls===null)throw Error(s(459));var t=Ls;return Ls=null,t}function ag(t){if(t===_r||t===nu)throw Error(s(483))}var vr=null,Po=0;function au(t){var n=Po;return Po+=1,vr===null&&(vr=[]),ng(vr,t,n)}function Va(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function su(t,n){throw n.$$typeof===V?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function sg(t){function n(W,H){if(t){var J=W.deletions;J===null?(W.deletions=[H],W.flags|=16):J.push(H)}}function a(W,H){if(!t)return null;for(;H!==null;)n(W,H),H=H.sibling;return null}function r(W){for(var H=new Map;W!==null;)W.key===null?H.set(W.index,W):H.set(W.key,W),W=W.sibling;return H}function c(W,H){return W=ua(W,H),W.index=0,W.sibling=null,W}function f(W,H,J){return W.index=J,t?(J=W.alternate,J!==null?(J=J.index,J<H?(W.flags|=2,H):J):(W.flags|=134217730,H)):(W.flags|=1048576,H)}function v(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function E(W,H,J,dt){return H===null||H.tag!==6?(H=_f(J,W.mode,dt),H.return=W,H):(H=c(H,J),H.return=W,H)}function O(W,H,J,dt){var Gt=J.type;return Gt===k?(W=nt(W,H,J.props.children,dt,J.key),Va(W,J),W):H!==null&&(H.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===yt&&Ns(Gt)===H.type)?(H=c(H,J.props),Va(H,J),H.return=W,H):(H=jl(J.type,J.key,J.props,null,W.mode,dt),Va(H,J),H.return=W,H)}function j(W,H,J,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==J.containerInfo||H.stateNode.implementation!==J.implementation?(H=vf(J,W.mode,dt),H.return=W,H):(H=c(H,J.children||[]),H.return=W,H)}function nt(W,H,J,dt,Gt){return H===null||H.tag!==7?(H=bs(J,W.mode,dt,Gt),H.return=W,H):(H=c(H,J),H.return=W,H)}function mt(W,H,J){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=_f(""+H,W.mode,J),H.return=W,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case D:return J=jl(H.type,H.key,H.props,null,W.mode,J),Va(J,H),J.return=W,J;case w:return H=vf(H,W.mode,J),H.return=W,H;case yt:return H=Ns(H),mt(W,H,J)}if(Ct(H)||it(H))return H=bs(H,W.mode,J,null),H.return=W,H;if(typeof H.then=="function")return mt(W,au(H),J);if(H.$$typeof===ut)return mt(W,tu(W,H),J);su(W,H)}return null}function q(W,H,J,dt){var Gt=H!==null?H.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Gt!==null?null:E(W,H,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Gt?O(W,H,J,dt):null;case w:return J.key===Gt?j(W,H,J,dt):null;case yt:return J=Ns(J),q(W,H,J,dt)}if(Ct(J)||it(J))return Gt!==null?null:nt(W,H,J,dt,null);if(typeof J.then=="function")return q(W,H,au(J),dt);if(J.$$typeof===ut)return q(W,H,tu(W,J),dt);su(W,J)}return null}function tt(W,H,J,dt,Gt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return W=W.get(J)||null,E(H,W,""+dt,Gt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case D:return W=W.get(dt.key===null?J:dt.key)||null,O(H,W,dt,Gt);case w:return W=W.get(dt.key===null?J:dt.key)||null,j(H,W,dt,Gt);case yt:return dt=Ns(dt),tt(W,H,J,dt,Gt)}if(Ct(dt)||it(dt))return W=W.get(J)||null,nt(H,W,dt,Gt,null);if(typeof dt.then=="function")return tt(W,H,J,au(dt),Gt);if(dt.$$typeof===ut)return tt(W,H,J,tu(H,dt),Gt);su(H,dt)}return null}function Nt(W,H,J,dt){for(var Gt=null,be=null,$t=H,se=H=0,pn=null;$t!==null&&se<J.length;se++){$t.index>se?(pn=$t,$t=null):pn=$t.sibling;var Ce=q(W,$t,J[se],dt);if(Ce===null){$t===null&&($t=pn);break}t&&$t&&Ce.alternate===null&&n(W,$t),H=f(Ce,H,se),be===null?Gt=Ce:be.sibling=Ce,be=Ce,$t=pn}if(se===J.length)return a(W,$t),ve&&ca(W,se),Gt;if($t===null){for(;se<J.length;se++)$t=mt(W,J[se],dt),$t!==null&&(H=f($t,H,se),be===null?Gt=$t:be.sibling=$t,be=$t);return ve&&ca(W,se),Gt}for($t=r($t);se<J.length;se++)pn=tt($t,W,se,J[se],dt),pn!==null&&(t&&(Ce=pn.alternate,Ce!==null&&$t.delete(Ce.key===null?se:Ce.key)),H=f(pn,H,se),be===null?Gt=pn:be.sibling=pn,be=pn);return t&&$t.forEach(function(os){return n(W,os)}),ve&&ca(W,se),Gt}function Yt(W,H,J,dt){if(J==null)throw Error(s(151));for(var Gt=null,be=null,$t=H,se=H=0,pn=null,Ce=J.next();$t!==null&&!Ce.done;se++,Ce=J.next()){$t.index>se?(pn=$t,$t=null):pn=$t.sibling;var os=q(W,$t,Ce.value,dt);if(os===null){$t===null&&($t=pn);break}t&&$t&&os.alternate===null&&n(W,$t),H=f(os,H,se),be===null?Gt=os:be.sibling=os,be=os,$t=pn}if(Ce.done)return a(W,$t),ve&&ca(W,se),Gt;if($t===null){for(;!Ce.done;se++,Ce=J.next())Ce=mt(W,Ce.value,dt),Ce!==null&&(H=f(Ce,H,se),be===null?Gt=Ce:be.sibling=Ce,be=Ce);return ve&&ca(W,se),Gt}for($t=r($t);!Ce.done;se++,Ce=J.next())Ce=tt($t,W,se,Ce.value,dt),Ce!==null&&(t&&(pn=Ce.alternate,pn!==null&&$t.delete(pn.key===null?se:pn.key)),H=f(Ce,H,se),be===null?Gt=Ce:be.sibling=Ce,be=Ce);return t&&$t.forEach(function(qM){return n(W,qM)}),ve&&ca(W,se),Gt}function pe(W,H,J,dt){if(typeof J=="object"&&J!==null&&J.type===k&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Gt=J.key;H!==null;){if(H.key===Gt){if(Gt=J.type,Gt===k){if(H.tag===7){a(W,H.sibling),dt=c(H,J.props.children),Va(dt,J),dt.return=W,W=dt;break t}}else if(H.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===yt&&Ns(Gt)===H.type){a(W,H.sibling),dt=c(H,J.props),Va(dt,J),dt.return=W,W=dt;break t}a(W,H);break}else n(W,H);H=H.sibling}J.type===k?(dt=bs(J.props.children,W.mode,dt,J.key),Va(dt,J),dt.return=W,W=dt):(dt=jl(J.type,J.key,J.props,null,W.mode,dt),Va(dt,J),dt.return=W,W=dt)}return v(W);case w:t:{for(Gt=J.key;H!==null;){if(H.key===Gt)if(H.tag===4&&H.stateNode.containerInfo===J.containerInfo&&H.stateNode.implementation===J.implementation){a(W,H.sibling),dt=c(H,J.children||[]),dt.return=W,W=dt;break t}else{a(W,H);break}else n(W,H);H=H.sibling}dt=vf(J,W.mode,dt),dt.return=W,W=dt}return v(W);case yt:return J=Ns(J),pe(W,H,J,dt)}if(Ct(J))return Nt(W,H,J,dt);if(it(J)){if(Gt=it(J),typeof Gt!="function")throw Error(s(150));return J=Gt.call(J),Yt(W,H,J,dt)}if(typeof J.then=="function")return pe(W,H,au(J),dt);if(J.$$typeof===ut)return pe(W,H,tu(W,J),dt);su(W,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,H!==null&&H.tag===6?(a(W,H.sibling),dt=c(H,J),dt.return=W,W=dt):(a(W,H),dt=_f(J,W.mode,dt),dt.return=W,W=dt),v(W)):a(W,H)}return function(W,H,J,dt){try{Po=0;var Gt=pe(W,H,J,dt);return vr=null,Gt}catch($t){if($t===_r||$t===nu)throw $t;var be=Zn(29,$t,null,W.mode);return be.lanes=dt,be.return=W,be}}}var Os=sg(!0),rg=sg(!1),ka=!1;function Cf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Xa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function qa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Wl(t),km(t,null,a),n}return Yl(t,r,n,a),Wl(t)}function zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Z(t,a)}}function Df(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Uf=!1;function Io(){if(Uf){var t=gr;if(t!==null)throw t}}function Bo(t,n,a,r){Uf=!1;var c=t.updateQueue;ka=!1;var f=c.firstBaseUpdate,v=c.lastBaseUpdate,E=c.shared.pending;if(E!==null){c.shared.pending=null;var O=E,j=O.next;O.next=null,v===null?f=j:v.next=j,v=O;var nt=t.alternate;nt!==null&&(nt=nt.updateQueue,E=nt.lastBaseUpdate,E!==v&&(E===null?nt.firstBaseUpdate=j:E.next=j,nt.lastBaseUpdate=O))}if(f!==null){var mt=c.baseState;v=0,nt=j=O=null,E=f;do{var q=E.lane&-536870913,tt=q!==E.lane;if(tt?(Te&q)===q:(r&q)===q){q!==0&&q===Ds&&(Uf=!0),nt!==null&&(nt=nt.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Nt=t,Yt=E;q=n;var pe=a;switch(Yt.tag){case 1:if(Nt=Yt.payload,typeof Nt=="function"){mt=Nt.call(pe,mt,q);break t}mt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=Yt.payload,q=typeof Nt=="function"?Nt.call(pe,mt,q):Nt,q==null)break t;mt=L({},mt,q);break t;case 2:ka=!0}}q=E.callback,q!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=c.callbacks,tt===null?c.callbacks=[q]:tt.push(q))}else tt={lane:q,tag:E.tag,payload:E.payload,callback:E.callback,next:null},nt===null?(j=nt=tt,O=mt):nt=nt.next=tt,v|=q;if(E=E.next,E===null){if(E=c.shared.pending,E===null)break;tt=E,E=tt.next,tt.next=null,c.lastBaseUpdate=tt,c.shared.pending=null}}while(!0);nt===null&&(O=mt),c.baseState=O,c.firstBaseUpdate=j,c.lastBaseUpdate=nt,f===null&&(c.shared.lanes=0),Ja|=v,t.lanes=v,t.memoizedState=mt}}function og(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function lg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)og(a[t],n)}var Ya=Jt(null),ru=Jt(0);function ug(t,n){t=_a,ae(ru,t),ae(Ya,n),_a=t|n.baseLanes}function Nf(){ae(ru,_a),ae(Ya,Ya.current)}function Lf(){_a=ru.current,Ot(Ya),Ot(ru)}var wn=Jt(null),zn=null;function Wa(t){var n=t.alternate;ae(Dn,Dn.current&1),ae(wn,t),zn===null&&(n===null||Ya.current!==null||n.memoizedState!==null)&&(zn=t)}function Of(t){ae(Dn,Dn.current),ae(wn,t),zn===null&&(zn=t)}function cg(t){t.tag===22?(ae(Dn,Dn.current),ae(wn,t),zn===null&&(zn=t)):ja()}function ja(){ae(Dn,Dn.current),ae(wn,wn.current)}function ri(t){Ot(wn),zn===t&&(zn=null),Ot(Dn)}var Dn=Jt(0);function Fo(t,n){ae(wn,wn.current),ae(Dn,n)}function Pf(t){Ot(Dn),Ot(wn),zn===t&&(zn=null)}function ou(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||id(a)||ad(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,de=null,Ye=null,hn=null,lu=!1,xr=!1,Ps=!1,uu=0,Ho=0,Sr=null,hy=0;function sn(){throw Error(s(321))}function zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!si(t[a],n[a]))return!1;return!0}function If(t,n,a,r,c,f){return da=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?Wg:jg,Ps=!1,f=a(r,c),Ps=!1,xr&&(f=hg(n,a,r,c)),fg(t),f}function fg(t){Tt.H=gu;var n=Ye!==null&&Ye.next!==null;if(da=0,hn=Ye=de=null,lu=!1,Ho=0,Sr=null,n)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&$l(t)&&(dn=!0))}function hg(t,n,a,r){de=t;var c=0;do{if(xr&&(Sr=null),Ho=0,xr=!1,25<=c)throw Error(s(301));if(c+=1,hn=Ye=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Tt.H=Sy,f=n(a,r)}while(xr);return f}function dy(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Go(n):n,t=t.useState()[0],(Ye!==null?Ye.memoizedState:null)!==t&&(de.flags|=1024),n}function Bf(){var t=uu!==0;return uu=0,t}function Ff(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Hf(t){if(lu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lu=!1}da=0,hn=Ye=de=null,xr=!1,Ho=uu=0,Sr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?de.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(Ye===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Ye.next;var n=hn===null?de.memoizedState:hn.next;if(n!==null)hn=n,Ye=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Ye=t,t={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},hn===null?de.memoizedState=hn=t:hn=hn.next=t}return hn}function cu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var n=Ho;return Ho+=1,Sr===null&&(Sr=[]),t=ng(Sr,t,n),n=de,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?Wg:jg),t}function fu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===ft)return;if(t.$$typeof===ut)return Cn(t)}throw Error(s(438,String(t)))}function Gf(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cu(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Re;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function hu(t){var n=ln();return Vf(n,Ye,t)}function Vf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var v=c.next;c.next=f.next,f.next=v}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var E=v=null,O=null,j=n,nt=!1;do{var mt=j.lane&-536870913;if(mt!==j.lane?(Te&mt)===mt:(da&mt)===mt){var q=j.revertLane;if(q===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),mt===Ds&&(nt=!0);else if((da&q)===q){j=j.next,q===Ds&&(nt=!0);continue}else mt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},O===null?(E=O=mt,v=f):O=O.next=mt,de.lanes|=q,Ja|=q;mt=j.action,Ps&&a(f,mt),f=j.hasEagerState?j.eagerState:a(f,mt)}else q={lane:mt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},O===null?(E=O=q,v=f):O=O.next=q,de.lanes|=mt,Ja|=mt;j=j.next}while(j!==null&&j!==n);if(O===null?v=f:O.next=E,!si(f,t.memoizedState)&&(dn=!0,nt&&(a=gr,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=O,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function kf(t){var n=ln(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var v=c=c.next;do f=t(f,v.action),v=v.next;while(v!==c);si(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function dg(t,n,a){var r=de,c=ln(),f=ve;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!si((Ye||c).memoizedState,a);if(v&&(c.memoizedState=a,dn=!0),c=c.queue,Yf(gg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||v||hn!==null&&(hn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},mg.bind(null,r,c,a,n),null),t){if(r.flags|=2048,je===null)throw Error(s(349));f||(da&127)!==0||pg(r,n,a)}return a}function pg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=cu(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function mg(t,n,a,r){n.value=a,n.getSnapshot=r,_g(n)&&vg(t)}function gg(t,n,a){return a(function(){_g(n)&&vg(t)})}function _g(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!si(t,a)}catch{return!0}}function vg(t){var n=Ts(t,2);n!==null&&$n(n,t,2)}function Xf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Ps){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function xg(t,n,a,r){return t.baseState=a,Vf(t,Ye,typeof r=="function"?r:pa)}function py(t,n,a,r,c){if(mu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Tt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Sg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Sg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=Tt.T,v={};v.types=f!==null?f.types:null,Tt.T=v;try{var E=a(c,r),O=Tt.S;O!==null&&O(v,E),yg(t,n,E)}catch(j){qf(t,n,j)}finally{f!==null&&v.types!==null&&(f.types=v.types),Tt.T=f}}else try{f=a(c,r),yg(t,n,f)}catch(j){qf(t,n,j)}}function yg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Mg(t,n,r)},function(r){return qf(t,n,r)}):Mg(t,n,a)}function Mg(t,n,a){n.status="fulfilled",n.value=a,Eg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Sg(t,a)))}function qf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Eg(n),n=n.next;while(n!==r)}t.action=null}function Eg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Tg(t,n){return n}function bg(t,n){if(ve){var a=je.formState;if(a!==null){t:{var r=de;if(ve){if(Qe){e:{for(var c=Qe,f=Si;c.nodeType!==8;){if(!f){c=null;break e}if(c=Mi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Qe=Mi(c.nextSibling),r=c.data==="F!";break t}}Ha(r)}r=!1}r&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tg,lastRenderedState:n},a.queue=r,a=Xg.bind(null,de,r),r.dispatch=a,r=Xf(!1),f=Qf.bind(null,de,!1,r.queue),r=Vn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=py.bind(null,de,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Ag(t){var n=ln();return Rg(n,Ye,t)}function Rg(t,n,a){if(n=Vf(t,n,Tg)[0],t=hu(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Go(n)}catch(v){throw v===_r?nu:v}else r=n;n=ln();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(de.flags|=2048,yr(9,{destroy:void 0},my.bind(null,c,a),null)),[r,f,t]}function my(t,n){t.action=n}function Cg(t){var n=ln(),a=Ye;if(a!==null)return Rg(n,a,t);ln(),n=n.memoizedState,a=ln();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function yr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=cu(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function wg(){return ln().memoizedState}function du(t,n,a,r){var c=Vn();de.flags|=t,c.memoizedState=yr(1|n,{destroy:void 0},a,r===void 0?null:r)}function pu(t,n,a,r){var c=ln();r=r===void 0?null:r;var f=c.memoizedState.inst;Ye!==null&&r!==null&&zf(r,Ye.memoizedState.deps)?c.memoizedState=yr(n,f,a,r):(de.flags|=t,c.memoizedState=yr(1|n,f,a,r))}function Dg(t,n){du(8390656,8,t,n)}function Yf(t,n){pu(2048,8,t,n)}function gy(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=cu(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Ug(t){var n=ln().memoizedState;return gy({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Ng(t,n){return pu(4,2,t,n)}function Lg(t,n){return pu(4,4,t,n)}function Og(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Pg(t,n,a){a=a!=null?a.concat([t]):null,pu(4,4,Og.bind(null,n,t),a)}function Wf(){}function zg(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&zf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Ig(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&zf(n,r[1]))return r[0];if(r=t(),Ps){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[r,n],r}function jf(t,n,a){return a===void 0||(da&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=W_(),de.lanes|=t,Ja|=t,a)}function Bg(t,n,a,r){return si(a,n)?a:Ya.current!==null?(t=jf(t,a,r),si(t,n)||(dn=!0),t):(da&106)===0||(da&1073741824)!==0&&(Te&261930)===0?(dn=!0,t.memoizedState=a):(t=W_(),de.lanes|=t,Ja|=t,n)}function Fg(t,n,a,r,c){var f=Wt.p;Wt.p=f!==0&&8>f?f:8;var v=Tt.T,E={};E.types=v!==null?v.types:null,Tt.T=E,Qf(t,!1,n,a);try{var O=c(),j=Tt.S;if(j!==null&&j(E,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var nt=fy(O,r);Vo(t,n,nt,ci(t))}else Vo(t,n,r,ci(t))}catch(mt){Vo(t,n,{then:function(){},status:"rejected",reason:mt},ci())}finally{Wt.p=f,v!==null&&E.types!==null&&(v.types=E.types),Tt.T=v}}function _y(){}function Zf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Hg(t).queue;Fg(t,c,n,z,a===null?_y:function(){return Gg(t),a(r)})}function Hg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:z,baseState:z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Gg(t){var n=Hg(t);n.next===null&&(n=t.alternate.memoizedState),Vo(t,n.next.queue,{},ci())}function Kf(){return Cn(Hr)}function Vg(){return ln().memoizedState}function kg(){return ln().memoizedState}function vy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();t=Xa(a);var r=qa(n,t,a);r!==null&&($n(r,n,a),zo(r,n,a)),n={cache:Tf()},t.payload=n;return}n=n.return}}function xy(t,n,a){var r=ci();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mu(t)?qg(n,a):(a=mf(t,n,a,r),a!==null&&($n(a,t,r),Yg(a,n,r)))}function Xg(t,n,a){var r=ci();Vo(t,n,a,r)}function Vo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mu(t))qg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,E=f(v,a);if(c.hasEagerState=!0,c.eagerState=E,si(E,v))return Yl(t,n,c,0),je===null&&ql(),!1}catch{}if(a=mf(t,n,c,r),a!==null)return $n(a,t,r),Yg(a,n,r),!0}return!1}function Qf(t,n,a,r){if(r={lane:2,revertLane:Gh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mu(t)){if(n)throw Error(s(479))}else n=mf(t,a,r,2),n!==null&&$n(n,t,2)}function mu(t){var n=t.alternate;return t===de||n!==null&&n===de}function qg(t,n){xr=lu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Yg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Z(t,a)}}var gu={readContext:Cn,use:fu,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},Wg={readContext:Cn,use:fu,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:Dg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,du(4194308,4,Og.bind(null,n,t),a)},useLayoutEffect:function(t,n){return du(4194308,4,t,n)},useInsertionEffect:function(t,n){du(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var r=t();if(Ps){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Vn();if(a!==void 0){var c=a(n);if(Ps){vn(!0);try{a(n)}finally{vn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=xy.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Xf(t);var n=t.queue,a=Xg.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Wf,useDeferredValue:function(t,n){var a=Vn();return jf(a,t,n)},useTransition:function(){var t=Xf(!1);return t=Fg.bind(null,de,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,c=Vn();if(ve){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),je===null)throw Error(s(349));(Te&127)!==0||pg(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Dg(gg.bind(null,r,f,t),[t]),r.flags|=2048,yr(9,{destroy:void 0},mg.bind(null,r,f,a,n),null),a},useId:function(){var t=Vn(),n=je.identifierPrefix;if(ve){var a=Xi,r=ki;a=(r&~(1<<32-On(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=uu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=hy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Kf,useFormState:bg,useActionState:bg,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Qf.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:Gf,useCacheRefresh:function(){return Vn().memoizedState=vy.bind(null,de)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},jg={readContext:Cn,use:fu,useCallback:zg,useContext:Cn,useEffect:Yf,useImperativeHandle:Pg,useInsertionEffect:Ng,useLayoutEffect:Lg,useMemo:Ig,useReducer:hu,useRef:wg,useState:function(){return hu(pa)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=ln();return Bg(a,Ye.memoizedState,t,n)},useTransition:function(){var t=hu(pa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:dg,useId:Vg,useHostTransitionStatus:Kf,useFormState:Ag,useActionState:Ag,useOptimistic:function(t,n){var a=ln();return xg(a,Ye,t,n)},useMemoCache:Gf,useCacheRefresh:kg,useEffectEvent:Ug},Sy={readContext:Cn,use:fu,useCallback:zg,useContext:Cn,useEffect:Yf,useImperativeHandle:Pg,useInsertionEffect:Ng,useLayoutEffect:Lg,useMemo:Ig,useReducer:kf,useRef:wg,useState:function(){return kf(pa)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=ln();return Ye===null?jf(a,t,n):Bg(a,Ye.memoizedState,t,n)},useTransition:function(){var t=kf(pa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:dg,useId:Vg,useHostTransitionStatus:Kf,useFormState:Cg,useActionState:Cg,useOptimistic:function(t,n){var a=ln();return Ye!==null?xg(a,Ye,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Gf,useCacheRefresh:kg,useEffectEvent:Ug};function Jf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var $f={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ci(),c=Xa(r);c.payload=n,a!=null&&(c.callback=a),n=qa(t,c,r),n!==null&&($n(n,t,r),zo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ci(),c=Xa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=qa(t,c,r),n!==null&&($n(n,t,r),zo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ci(),r=Xa(a);r.tag=2,n!=null&&(r.callback=n),n=qa(t,r,a),n!==null&&($n(n,t,a),zo(n,t,a))}};function Zg(t,n,a,r,c,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!Co(a,r)||!Co(c,f):!0}function Kg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&$f.enqueueReplaceState(n,n.state,null)}function zs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Qg(t){Xl(t)}function Jg(t){console.error(t)}function $g(t){Xl(t)}function _u(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function t_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function th(t,n,a){return a=Xa(a),a.tag=3,a.payload={element:null},a.callback=function(){_u(t,n)},a}function e_(t){return t=Xa(t),t.tag=3,t}function n_(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){t_(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){t_(n,a,r),typeof c!="function"&&($a===null?$a=new Set([this]):$a.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function yy(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Cs(n,a,c,!0),a=wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Bu():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Bh(t,r,c)),!1;case 22:return a.flags|=65536,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Bh(t,r,c)),!1}throw Error(s(435,a.tag))}return Bh(t,r,c),Bu(),!1}if(ve)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Sf&&(t=Error(s(422),{cause:r}),Uo(_i(t,a)))):(r!==Sf&&(n=Error(s(423),{cause:r}),Uo(_i(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=_i(r,a),c=th(t.stateNode,r,c),Df(t,c),rn!==4&&(rn=2)),!1;var f=Error(s(520),{cause:r});if(f=_i(f,a),Ko===null?Ko=[f]:Ko.push(f),rn!==4&&(rn=2),n===null)return!0;r=_i(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=th(a.stateNode,r,t),Df(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&($a===null||!$a.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=e_(c),n_(c,t,a,r),Df(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var eh=Error(s(461)),dn=!1;function Sn(t,n,a,r){n.child=t===null?rg(n,null,a,r):Os(n,t.child,a,r)}function i_(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var E in r)E!=="ref"&&(v[E]=r[E])}else v=r;return ws(n),r=If(t,n,a,v,f,c),E=Bf(),t!==null&&!dn?(Ff(t,n,c),ma(t,n,c)):(ve&&E&&Kl(n),n.flags|=1,Sn(t,n,r,c),n.child)}function a_(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!gf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,s_(t,n,f,r,c)):(t=jl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!uh(t,c)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(v,r)&&t.ref===n.ref)return ma(t,n,c)}return n.flags|=1,t=ua(f,r),t.ref=n.ref,t.return=n,n.child=t}function s_(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Co(f,r)&&t.ref===n.ref)if(dn=!1,n.pendingProps=r=f,uh(t,c))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,ma(t,n,c)}return nh(t,n,a,r,c)}function r_(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return o_(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&eu(n,f!==null?f.cachePool:null),f!==null?ug(n,f):Nf(),cg(n);else return r=n.lanes=536870912,o_(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(eu(n,f.cachePool),ug(n,f),ja(),n.memoizedState=null):(t!==null&&eu(n,null),Nf(),ja());return Sn(t,n,c,a),n.child}function ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function o_(t,n,a,r,c){var f=Af();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&eu(n,null),Nf(),cg(n),t!==null&&Cs(t,n,r,!0),n.childLanes=c,null}function vu(t,n){return n=xu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function l_(t,n,a){return Os(n,t.child,null,a),t=vu(n,n.pendingProps),t.flags|=2,ri(n),n.memoizedState=null,t}function My(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=vu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(Of(n),(t=Qe)?(t=O0(t,Si),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:ki,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=qm(t),a.return=n,n.child=a,En=n,Qe=null)):t=null,t===null)throw Ha(n);return n.lanes=536870912,null}return vu(n,r)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Of(n),c)if(n.flags&256)n.flags&=-257,n=l_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(dn||Cs(t,n,a,!1),c=(a&t.childLanes)!==0,dn||c){if(Ya.current===null){if(r=je,r!==null&&(v=ot(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Ts(t,v),$n(r,t,v),eh;Bu()}n=l_(t,n,a)}else t=f.treeContext,Qe=Mi(v.nextSibling),En=n,ve=!0,Fa=null,Si=!1,t!==null&&jm(n,t),n=vu(n,r),n.flags|=134221824;return n}return t=ua(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function nh(t,n,a,r,c){return ws(n),a=If(t,n,a,r,void 0,c),r=Bf(),t!==null&&!dn?(Ff(t,n,c),ma(t,n,c)):(ve&&r&&Kl(n),n.flags|=1,Sn(t,n,a,c),n.child)}function u_(t,n,a,r,c,f){return ws(n),n.updateQueue=null,a=hg(n,r,a,c),fg(t),r=Bf(),t!==null&&!dn?(Ff(t,n,f),ma(t,n,f)):(ve&&r&&Kl(n),n.flags|=1,Sn(t,n,a,f),n.child)}function c_(t,n,a,r,c){if(ws(n),n.stateNode===null){var f=hr,v=a.contextType;typeof v=="object"&&v!==null&&(f=Cn(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=$f,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Cf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Cn(v):hr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Jf(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&$f.enqueueReplaceState(f,f.state,null),Bo(n,r,f,c),Io(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,O=zs(a,E);f.props=O;var j=f.context,nt=a.contextType;v=hr,typeof nt=="object"&&nt!==null&&(v=Cn(nt));var mt=a.getDerivedStateFromProps;nt=typeof mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,nt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||j!==v)&&Kg(n,f,r,v),ka=!1;var q=n.memoizedState;f.state=q,Bo(n,r,f,c),Io(),j=n.memoizedState,E||q!==j||ka?(typeof mt=="function"&&(Jf(n,a,mt,r),j=n.memoizedState),(O=ka||Zg(n,a,O,r,q,j,v))?(nt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=j),f.props=r,f.state=j,f.context=v,r=O):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,wf(t,n),v=n.memoizedProps,nt=zs(a,v),f.props=nt,mt=n.pendingProps,q=f.context,j=a.contextType,O=hr,typeof j=="object"&&j!==null&&(O=Cn(j)),E=a.getDerivedStateFromProps,(j=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==mt||q!==O)&&Kg(n,f,r,O),ka=!1,q=n.memoizedState,f.state=q,Bo(n,r,f,c),Io();var tt=n.memoizedState;v!==mt||q!==tt||ka||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof E=="function"&&(Jf(n,a,E,r),tt=n.memoizedState),(nt=ka||Zg(n,a,nt,r,q,tt,O)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(j||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,tt,O),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,tt,O)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=tt),f.props=r,f.state=tt,f.context=O,r=nt):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Mr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Os(n,t.child,null,c),n.child=Os(n,null,a,c)):Sn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=ma(t,n,c),t}function f_(t,n,a,r){return As(),n.flags|=256,Sn(t,n,a,r),n.child}var ih={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ah(t){return{baseLanes:t,cachePool:tg()}}function sh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ui),t}function h_(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),v&&(c=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(c?Wa(n):ja(),(t=Qe)?(t=O0(t,Si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:ki,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=qm(t),a.return=n,n.child=a,En=n,Qe=null)):t=null,t===null)throw Ha(n);return ad(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ja(),c=n.mode,f=xu({mode:"hidden",children:f},c),r=bs(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=ah(a),r.childLanes=sh(t,v,a),n.memoizedState=ih,ko(null,r)):(Wa(n),rh(n,f))}var E=t.memoizedState;if(E!==null){var O=E.dehydrated;if(O!==null)return Ey(t,n,f,v,r,O,E,a)}return c?(ja(),c=r.fallback,f=n.mode,E=t.child,O=E.sibling,r=ua(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,O!==null?c=ua(O,c):(c=bs(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,ko(null,r),r=n.child,c=t.child.memoizedState,c===null?c=ah(a):(f=c.cachePool,f!==null?(E=fn._currentValue,f=f.parent!==E?{parent:E,pool:E}:f):f=tg(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=sh(t,v,a),n.memoizedState=ih,ko(t.child,r)):(Wa(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function rh(t,n){return n=xu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xu(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function Su(t,n,a){return Os(n,t.child,null,a),t=rh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Ey(t,n,a,r,c,f,v,E){if(a)return n.flags&256?(Wa(n),n.flags&=-257,Su(t,n,E)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),f=c.fallback,v=n.mode,c=xu({mode:"visible",children:c.children},v),f=bs(f,v,E,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Os(n,t.child,null,E),c=n.child,c.memoizedState=ah(E),c.childLanes=sh(t,r,E),n.memoizedState=ih,ko(null,c));if(Wa(n),ad(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var O=r.dgst;return r=O,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Uo({value:c,source:null,stack:null})),Su(t,n,E)}if(dn||Cs(t,n,E,!1),r=(E&t.childLanes)!==0,dn||r){if(Ya.current!==null)return Su(t,n,E);if(r=je,r!==null&&(c=ot(r,E),c!==0&&c!==v.retryLane))throw v.retryLane=c,Ts(t,c),$n(r,t,c),eh;return id(f)||Bu(),Su(t,n,E)}return id(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Qe=Mi(f.nextSibling),En=n,ve=!0,Fa=null,Si=!1,t!==null&&jm(n,t),n=rh(n,c.children),n.flags|=134221824,n)}function d_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function p_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ou(a)===null&&(n=t),t=t.sibling}return n}function yu(t,n,a,r,c,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=c,v.treeForkCount=f)}function oh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function lh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var v=Dn.current;if(n.flags&128)return Fo(n,v),null;var E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,Fo(n,v),c==="backwards"&&t!==null?(oh(t),Sn(t,n,r,a),oh(t)):Sn(t,n,r,a),r=ve?Do:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&d_(t,a,n);else if(t.tag===19)d_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=p_(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,oh(n)),yu(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ou(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}yu(n,!0,a,null,f,r);break;case"together":yu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=p_(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),yu(n,!1,c,a,f,r)}return n.child}function m_(t,n,a){var r=n.pendingProps;return Ga(n,n.type,r.value),Sn(t,n,r.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Cs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function uh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function Ty(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Ga(n,fn,t.memoizedState.cache),As();break;case 27:case 5:et(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Ga(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Of(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Wa(n),n.flags|=128,null;r=Cs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?h_(t,n,a):(Wa(n),t=ma(t,n,a),t!==null?t.sibling:null)}Wa(n);break;case 19:if(n.flags&128)return lh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Cs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return lh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Fo(n,Dn.current),r)break;return null;case 22:return n.lanes=0,r_(t,n,a,n.pendingProps);case 24:Ga(n,fn,t.memoizedState.cache)}return ma(t,n,a)}function g_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!uh(t,a)&&(n.flags&128)===0)return dn=!1,Ty(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ve&&(n.flags&1048576)!==0&&Wm(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ns(n.elementType),n.type=t,typeof t=="function")gf(t)?(r=zs(t,r),n.tag=1,n=c_(null,n,t,r,a)):(n.tag=0,n=nh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===Y){n.tag=11,n=i_(null,n,t,r,a);break t}else if(c===xt){n.tag=14,n=a_(null,n,t,r,a);break t}else if(c===ut){n.tag=10,n.type=t,n=m_(null,n,a);break t}}throw n=Lt(t)||t,Error(s(306,n,""))}}return n;case 0:return nh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=zs(r,n.pendingProps),c_(t,n,r,c,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,wf(t,n),Bo(n,r,null,a);var v=n.memoizedState;if(r=v.cache,Ga(n,fn,r),r!==f.cache&&Ef(n,[fn],a,!0),Io(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=f_(t,n,r,a);break t}else if(r!==c){c=_i(Error(s(424)),n),Uo(c),n=f_(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Qe=Mi(t.firstChild),En=n,ve=!0,Fa=null,Si=!0,a=rg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(As(),r===c){n=ma(t,n,a);break t}Sn(t,n,r,a)}n=n.child}return n;case 26:return Mr(t,n),t===null?(a=G0(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=S0(n.type,n.pendingProps,We.current,n)):n.memoizedState=G0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&ve&&(r=n.stateNode=I0(n.type,n.pendingProps,We.current),En=n,Si=!0,c=Qe,ns(n.type)?(sd=c,Qe=Mi(r.firstChild)):Qe=c),Sn(t,n,n.pendingProps.children,a),Mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((c=r=Qe)&&(r=vM(r,n.type,n.pendingProps,Si),r!==null?(n.stateNode=r,En=n,Qe=Mi(r.firstChild),Si=!1,c=!0):c=!1),c||Ha(n)),et(n),c=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,r=f.children,Kh(c,f)?r=null:v!==null&&Kh(c,v)&&(n.flags|=32),n.memoizedState!==null&&(c=If(t,n,dy,null,null,a),Hr._currentValue=c),Mr(t,n),Sn(t,n,r,a),n.child;case 6:return t===null&&ve&&((t=a=Qe)&&(a=xM(a,n.pendingProps,Si),a!==null?(n.stateNode=a,En=n,Qe=null,t=!0):t=!1),t||Ha(n)),null;case 13:return h_(t,n,a);case 4:return U(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Os(n,null,r,a):Sn(t,n,r,a),n.child;case 11:return i_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Mr(t,n),Sn(t,n,r,a),n.child;case 8:return Sn(t,n,n.pendingProps.children,a),n.child;case 12:return Sn(t,n,n.pendingProps.children,a),n.child;case 10:return m_(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,ws(n),c=Cn(c),r=r(c),n.flags|=1,Sn(t,n,r,a),n.child;case 14:return a_(t,n,n.type,n.pendingProps,a);case 15:return s_(t,n,n.type,n.pendingProps,a);case 19:return lh(t,n,a);case 31:return My(t,n,a);case 22:return r_(t,n,a,n.pendingProps);case 24:return ws(n),r=Cn(fn),t===null?(c=Af(),c===null&&(c=je,f=Tf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Cf(n),Ga(n,fn,c)):((t.lanes&a)!==0&&(wf(t,n),Bo(n,null,null,a),Io()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ga(n,fn,r)):(r=f.cache,Ga(n,fn,r),r!==c.cache&&Ef(n,[fn],a,!0))),Sn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Mr(t,n),Sn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ga(t){t.flags|=4}function ch(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?q0(n,r):q0(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Q_())t.flags|=8192;else throw Ls=iu,Rf}else t.flags&=-16777217}function __(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Y0(n))if(Q_())t.flags|=8192;else throw Ls=iu,Rf}function Mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ol():536870912,t.lanes|=n,Rr|=n)}function Xo(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function by(t,n,a){var r=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ha(fn),b(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,yf())),Je(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(ga(n),f!==null?(Je(n),__(n,f)):(Je(n),ch(n,c,null,r,a))):f?f!==t.memoizedState?(ga(n),Je(n),__(n,f)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ga(n),Je(n),ch(n,c,t,r,a)),null;case 27:if(pt(n),a=We.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Ht.current,mr(n)?Zm(n):(t=I0(c,r,a),n.stateNode=t,ga(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=Ht.current,mr(n))Zm(n);else{var v=el(We.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(c,{is:r.is}):v.createElement(c)}}f[Dt]=n,f[qt]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Nn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ga(n)}}return Je(n),n.subtreeFlags&=-33554433,ch(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=We.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=En,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||g0(t.nodeValue,a)),t||Ha(n,!0)}else t=el(t).createTextNode(r),t[Dt]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=mr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Dt]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=yf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=mr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Dt]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),c=!1}else c=yf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mu(n,n.updateQueue),Je(n),null);case 4:return b(),t===null&&qh(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ha(n.type),Je(n),null;case 19:if(Pf(n),r=n.memoizedState,r===null)return Je(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Xo(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=ou(t),f!==null){for(n.flags|=128,Xo(r,!1),t=f.updateQueue,n.updateQueue=t,Mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Xm(a,t),a=a.sibling;return Fo(n,Dn.current&1|2),ve&&ca(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&G()>Ou&&(n.flags|=128,c=!0,Xo(r,!1),n.lanes=4194304)}else{if(!c)if(t=ou(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Mu(n,t),Xo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ve)return Je(n),null}else 2*G()-r.renderingStartTime>Ou&&a!==536870912&&(n.flags|=128,c=!0,Xo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,f=Dn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ve?Fo(n,f):(a=f,ae(wn,n),ae(Dn,a),zn===null&&(zn=n)),ve&&ca(n,r.treeForkCount),t}return Je(n),null;case 22:case 23:return ri(n),Lf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Ot(Us),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ha(fn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function Ay(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ha(fn),b(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(s(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ri(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Pf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return b(),null;case 10:return ha(n.type),null;case 22:case 23:return ri(n),Lf(),t!==null&&Ot(Us),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ha(fn),null;case 25:return null;default:return null}}function v_(t,n){switch(xf(n),n.tag){case 3:ha(fn),b();break;case 26:case 27:case 5:pt(n);break;case 4:b();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:Pf(n);break;case 10:ha(n.type);break;case 22:case 23:ri(n),Lf(),t!==null&&Ot(Us);break;case 24:ha(fn)}}function qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==c)}}catch(E){Ge(n,n.return,E)}}function Za(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var v=r.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,c=n;var O=a,j=E;try{j()}catch(nt){Ge(c,O,nt)}}}r=r.next}while(r!==f)}}catch(nt){Ge(n,n.return,nt)}}function x_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{lg(n,a)}catch(r){Ge(t,t.return,r)}}}function S_(t,n,a){a.props=zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ge(t,n,r)}}function qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=oa(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=R0(f)),r=c.ref;break;case 7:if(t.stateNode===null){var v=new fi(t);g(t.child,!1,gM,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){Ge(t,n,E)}}function Un(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ge(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ge(t,n,c)}else a.current=null}function Eu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)L0(t.stateNode,n[a])}function y_(t){for(var n=t.return;n!==null&&(hh(n)&&L0(t.stateNode,n.stateNode),!fh(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(hh(n)&&_M(t.stateNode,n.stateNode),!fh(n));)n=n.return}function fh(t){return t.tag===5||t.tag===3||t.tag===27}function hh(t){return t&&t.tag===7&&t.stateNode!==null}function dh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ge(t,t.return,c)}}function ph(t,n,a){try{var r=t.stateNode;Jy(r,t.type,a,n),r[qt]=n}catch(c){Ge(t,t.return,c)}}function M_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ns(t.type)||t.tag===4}function mh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||M_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ns(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),Eu(t,r),Le=!0;else if(c!==4&&(c===27&&(Eu(t,r),r=null,ns(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(gh(t,n,a,r),t=t.sibling;t!==null;)gh(t,n,a,r),t=t.sibling}function Tu(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Eu(t,r),Le=!0;else if(c!==4&&(c===27&&(Eu(t,r),r=null,ns(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Tu(t,n,a,r),t=t.sibling;t!==null;)Tu(t,n,a,r),t=t.sibling}function E_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Nn(n,r,a),n[Dt]=t,n[qt]=a}catch(f){Ge(t,t.return,f)}}var bu=!1,oi=null;function T_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bu=!0)}var Yi=null;function b_(){var t=Yi;return Yi=null,t}var Kn=0;function Er(t,n,a,r,c){return Kn=0,A_(t.child,n,a,r,c)}function A_(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var E=$h(v);r.push(E),E.view&&(f=!0)}else f||$h(v).view&&(f=!0);bu=!0,b0(v,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||A_(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function Wi(t,n){for(;t!==null;)t.tag===5?A0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Au(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Au(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(Er(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function _h(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=oa(r,a),f=la(r.default,a.paired?r.share:r.enter);f!=="none"?Er(t,c,f,null,!1)?(Au(t),a.paired||n||Ur(t,r.onEnter)):Wi(t.child,!1):Au(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_h(t,n),t=t.sibling;else Au(t)}function vh(t){if(oi!==null&&oi.size!==0){var n=oi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=la(a.default,a.share);if(f!=="none"&&(Er(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Ur(t,a.onShare)):Wi(t.child,!1)),n.delete(r),n.size===0)break}}}vh(t)}t=t.sibling}}}function xh(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),r=oi!==null?oi.get(a):void 0,c=la(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Er(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,oi.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):Wi(t.child,!1)),oi!==null&&vh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xh(t),t=t.sibling;else oi!==null&&vh(t)}function R_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&Er(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&R_(t);t=t.sibling}}function Sh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}Sh(t)}t=t.sibling}}function Ru(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),Sh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ru(t),t=t.sibling;else Sh(t)}function C_(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&C_(t),t=t.sibling}function yh(t,n,a,r,c,f,v){for(var E=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(f!==null&&Kn<f.length){var j=f[Kn],nt=$h(O);(j.view||nt.view)&&(E=!0);var mt;if(mt=(t.flags&4)===0)if(nt.clip)mt=!0;else{mt=j.rect;var q=nt.rect;mt=mt.y!==q.y||mt.x!==q.x||mt.height!==q.height||mt.width!==q.width}mt&&(t.flags|=4),nt.abs?nt=!j.abs:(j=j.rect,nt=nt.rect,nt=j.height!==nt.height||j.width!==nt.width),nt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&b0(O,Kn===0?a:a+"_"+Kn,c),E&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(O,Kn===0?r:r+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:yh(t,n.child,a,r,c,f,v)&&(E=!0));n=n.sibling}return E}function w_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=oa(a,r),f=la(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Kn=0,c=yh(r,E,c,c,f,v,!1),(t.flags&4)!==0&&c&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&w_(t);t=t.sibling}}var Tn=!1,Fe=!1,ji=!1,Mh=!1,D_=typeof WeakSet=="function"?WeakSet:Set,bn=null,Zi=!1,Wo=!1,Cu=!1,Eh=!1;function Ry(t,n,a){if(t=t.containerInfo,jh=Gr,t=Om(t),uf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var E=0,O=-1,j=-1,nt=0,mt=0,q=t,tt=null;e:for(;;){for(var Nt;q!==r||f!==0&&q.nodeType!==3||(O=E+f),q!==v||c!==0&&q.nodeType!==3||(j=E+c),q.nodeType===3&&(E+=q.nodeValue.length),(Nt=q.firstChild)!==null;)tt=q,q=Nt;for(;;){if(q===t)break e;if(tt===r&&++nt===f&&(O=E),tt===v&&++mt===c&&(j=E),(Nt=q.nextSibling)!==null)break;q=tt,tt=q.parentNode}q=Nt}r=O===-1||j===-1?null:{start:O,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(Zh={focusedElem:t,selectionRange:r},Gr=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&xh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&T_(t),wu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&xh(r),wu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&T_(t),wu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&R_(t),wu(a))}}oi=null}function wu(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=zs(n.type,c);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(E){Ge(n,n.return,E)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)nd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":nd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=oa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=la(c.default,c.update),c!=="none"&&Er(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function U_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),r&4&&qo(5,a);break;case 1:if(Ki(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Ge(a,a.return,v)}else{var c=zs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ge(a,a.return,v)}}r&64&&x_(a),r&512&&qi(a,a.return);break;case 3:if(Ki(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{lg(t,n)}catch(v){Ge(a,a.return,v)}}break;case 27:n===null&&r&4&&E_(a);case 26:case 5:Ki(t,a),n===null&&r&4&&dh(a),r&512&&qi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),r&4&&P_(t,a);break;case 13:Ki(t,a),r&4&&z_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Fy.bind(null,a),SM(t,a))));break;case 22:if(r=a.memoizedState!==null||Tn,!r){var f=n!==null&&n.memoizedState!==null||Fe;n=Tn,c=Fe,Tn=r,(Fe=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Di(t,a,r)):Ki(t,a),Tn=n,Fe=c}break;case 30:Ki(t,a),r&512&&qi(a,a.return);break;case 7:r&512&&qi(a,a.return);default:Ki(t,a)}}function Th(t,n){for(t=t.child;t!==null;)N_(t,n),t=t.sibling}function N_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(O){Ge(t,t.return,O)}bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(O){Ge(t,t.return,O)}break;case 18:try{var E=t.stateNode;n?T0(E,!0):T0(t.stateNode,!1)}catch(O){Ge(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&Th(t,n);break;default:Th(t,n)}}function bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:N_(a,r);break t;case 22:a.memoizedState===null&&bh(a,r);break t;default:bh(a,r)}}t=t.sibling}}function L_(t){var n=t.alternate;n!==null&&(t.alternate=null,L_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Qn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)O_(t,n,a),a=a.sibling}function O_(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(Ee,a)}catch{}switch(a.tag){case 26:Fe||Un(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Un(a,n),Yo(a);var r=tn,c=Qn;ns(a.type)&&(tn=a.stateNode,Qn=!1),Ci(t,n,a),B0(a.stateNode,a.type,a.memoizedProps),tn=r,Qn=c;break;case 5:Fe||Un(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),r=tn,c=Qn,tn=null,Ci(t,n,a),tn=r,Qn=c,tn!==null)if(Qn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Le=!0}catch(f){Ge(a,n,f)}else try{tn.removeChild(a.stateNode),Le=!0}catch(f){Ge(a,n,f)}break;case 18:tn!==null&&(Qn?(t=tn,E0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):E0(tn,a.stateNode));break;case 4:r=tn,c=Qn,tn=a.stateNode.containerInfo,Qn=!0,Ci(t,n,a),tn=r,Qn=c;break;case 0:case 11:case 14:case 15:Za(2,a,n),Fe||Za(4,a,n),Ci(t,n,a);break;case 1:Fe||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&S_(a,n,r)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Ci(t,n,a),Fe=r;break;case 30:Un(a,n),Ci(t,n,a);break;case 7:Fe||Un(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function P_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){Ge(n,n.return,a)}}}function z_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){Ge(n,n.return,a)}}function Cy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new D_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new D_),n;default:throw Error(s(435,t.tag))}}function Du(t,n){var a=Cy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=Hy.bind(null,t,r);r.then(c,c)}})}function kn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],v=t,E=n,O=E;t:for(;O!==null;){switch(O.tag){case 27:if(ns(O.type)){tn=O.stateNode,Qn=!1;break t}break;case 5:tn=O.stateNode,Qn=!1;break t;case 3:case 4:tn=O.stateNode.containerInfo,Qn=!0;break t}O=O.return}if(tn===null)throw Error(s(160));O_(v,E,f),tn=null,Qn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)I_(n,t,a),n=n.sibling}var wi=null;function I_(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}kn(n,t,a),Xn(t),c&4&&(Za(3,t,t.return),qo(3,t),Za(5,t,t.return));break;case 1:kn(n,t,a),Xn(t),c&512&&(Fe||r===null||Un(r,r.return)),c&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=wi,kn(n,t,a),Xn(t),c&512&&(Fe||r===null||Un(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Tn)t.stateNode=S0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Pe]||r[Dt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Nn(r,n,a),r[Dt]=t,Ne(r),n=r;break t;case"link":if(f=X0("link","href",c).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=c.createElement(n),Nn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=X0("meta","content",c).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=c.createElement(n),Nn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Dt]=t,Ne(r),n=r}t.stateNode=n}else Tn||ud(f,t.type,t.stateNode);else t.stateNode=k0(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):c.count--,a===null?Tn||ud(f,t.type,t.stateNode):k0(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ph(t,t.memoizedProps,r.memoizedProps);break;case 27:kn(n,t,a),Xn(t),c&512&&(Fe||r===null||Un(r,r.return)),r!==null&&c&4&&ph(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ji,ji=!1,kn(n,t,a),ji=f,Xn(t),c&512&&(Fe||r===null||Un(r,r.return)),t.flags&32){n=t.stateNode;try{sr(n,""),Le=!0}catch(nt){Ge(t,t.return,nt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,ph(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Mh=!0);break;case 6:if(kn(n,t,a),Xn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(nt){Ge(t,t.return,nt)}}break;case 3:if(Le=!1,qu=null,f=wi,wi=nl(n.containerInfo),kn(n,t,a),wi=f,Xn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(nt){Ge(t,t.return,nt)}Mh&&(Mh=!1,B_(t)),Le=!1;break;case 4:c=ji,ji=Tn,r=am(),f=wi,wi=nl(t.stateNode.containerInfo),kn(n,t,a),Xn(t),wi=f,Le&&Wo&&(Cu=!0),Le=r,ji=c;break;case 12:kn(n,t,a),Xn(t);break;case 31:kn(n,t,a),Xn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 13:kn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lu=G()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 22:f=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var E=Tn,O=Fe,j=ji;Tn=E||f,ji=j||f,Fe=O||v,kn(n,t,a),Fe=O,ji=j,Tn=E,Xn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||Tn||Fe||(n=v||Fe,a=Tn,r=Fe,Tn=f||Tn,Fe=n,Ka(t,2),Tn=a,Fe=r),!f&&ji||Th(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Du(t,a))));break;case 19:kn(n,t,a),Xn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 30:c&512&&(Fe||r===null||Un(r,r.return)),c=am(),f=Wo,v=(a&335544064)===a,E=t.memoizedProps,Wo=v&&la(E.default,E.update)!=="none",kn(n,t,a),Xn(t),v&&r!==null&&Le&&(t.flags|=4),Wo=f,Le=c;break;case 21:break;case 7:c&512&&(Fe||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:kn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(M_(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(hh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(fh(c))break;c=c.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,O=mh(t);Tu(t,O,E,v);break;case 5:var j=a.stateNode;a.flags&32&&(sr(j,""),a.flags&=-33);var nt=mh(t);Tu(t,nt,j,v);break;case 3:case 4:var mt=a.stateNode.containerInfo,q=mh(t);gh(t,q,mt,v);break;default:throw Error(s(161))}}catch(tt){Ge(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function B_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;B_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function Tr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)F_(n,t),n=n.sibling;else w_(n)}function F_(t,n){var a=t.alternate;if(a===null)_h(t,!1);else switch(t.tag){case 3:if(Eh=Zi=!1,b_(),Tr(n,t),!Zi&&!Cu){if(t=Yi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];A0(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Eh=!0}Yi=null;break;case 5:Tr(n,t);break;case 4:r=Zi,Zi=!1,Tr(n,t),Zi&&(Cu=!0),Zi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?_h(t,!1):Tr(n,t));break;case 30:r=Zi,c=b_(),Zi=!1,Tr(n,t),Zi&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=oa(f,v),v=oa(a.memoizedProps,v);var E=la(f.default,f.update);E==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=yh(t,a,n,v,E,f,!0),Kn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),Yi=c):c!==null&&(c.push.apply(c,Yi),Yi=c),Zi=(t.flags&32)!==0?!0:r;break;default:Tr(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)U_(t,n.alternate,n),n=n.sibling}function Ka(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Za(4,a,a.return),Ka(a,r);break;case 1:Un(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&S_(a,a.return,c),Ka(a,r);break;case 27:(r&2)!==0&&B0(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),Ka(a,r);break;case 6:Yo(a);break;case 26:Un(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Fe||c.parentNode.removeChild(c),Ka(a,r);break;case 22:a.memoizedState===null&&Ka(a,r);break;case 30:Un(a,a.return),Ka(a,r);break;case 7:Un(a,a.return);default:Ka(a,r)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,v=f.flags,E=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Di(c,f,a),qo(4,f);break;case 1:if(Di(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(nt){Ge(r,r.return,nt)}if(r=f,c=r.updateQueue,c!==null){var O=r.stateNode;try{var j=c.shared.hiddenCallbacks;if(j!==null)for(c.shared.hiddenCallbacks=null,c=0;c<j.length;c++)og(j[c],O)}catch(nt){Ge(r,r.return,nt)}}E&&v&64&&x_(f),qi(f,f.return);break;case 27:(a&2)!==0&&E_(f);case 5:f.tag!==5&&f.tag!==27||y_(f),Di(c,f,a),E&&r===null&&v&4&&dh(f),qi(f,f.return);break;case 6:y_(f);break;case 26:O=f.stateNode,f.memoizedState!==null||O===null||Tn||ud(nl(O.ownerDocument),f.type,O),Di(c,f,a),E&&r===null&&v&4&&dh(f),qi(f,f.return);break;case 12:Di(c,f,a);break;case 31:Di(c,f,a),E&&v&4&&P_(c,f);break;case 13:Di(c,f,a),E&&v&4&&z_(c,f);break;case 22:f.memoizedState===null&&Di(c,f,a),qi(f,f.return);break;case 30:Di(c,f,a),qi(f,f.return);break;case 7:qi(f,f.return);default:Di(c,f,a)}n=n.sibling}}function Ah(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&No(a))}function Rh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&No(t))}function yi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)H_(t,n,a,r),n=n.sibling;else c&&C_(n)}function H_(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ru(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,r),f&2048&&qo(9,n);break;case 1:yi(t,n,a,r);break;case 3:yi(t,n,a,r),c&&Eh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&No(f)));break;case 12:if(f&2048){yi(t,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,E=v.id,O=v.onPostCommit;typeof O=="function"&&O(E,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(j){Ge(n,n.return,j)}}else yi(t,n,a,r);break;case 31:yi(t,n,a,r);break;case 13:yi(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,E=n.alternate,n.memoizedState!==null?(c&&E!==null&&E.memoizedState===null&&Ru(E),v._visibility&2?yi(t,n,a,r):jo(t,n)):(c&&E!==null&&E.memoizedState!==null&&Ru(n),v._visibility&2?yi(t,n,a,r):(v._visibility|=2,br(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Ah(E,n);break;case 24:yi(t,n,a,r),f&2048&&Rh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Wi(f.child,!0),Wi(n.child,!0))),yi(t,n,a,r);break;default:yi(t,n,a,r)}}function br(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,E=a,O=r,j=v.flags;switch(v.tag){case 0:case 11:case 15:br(f,v,E,O,c),qo(8,v);break;case 23:break;case 22:var nt=v.stateNode;v.memoizedState!==null?nt._visibility&2?br(f,v,E,O,c):jo(f,v):(nt._visibility|=2,br(f,v,E,O,c)),c&&j&2048&&Ah(v.alternate,v);break;case 24:br(f,v,E,O,c),c&&j&2048&&Rh(v.alternate,v);break;default:br(f,v,E,O,c)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:jo(a,r),c&2048&&Ah(r.alternate,r);break;case 24:jo(a,r),c&2048&&Rh(r.alternate,r);break;default:jo(a,r)}n=n.sibling}}var Is=8192;function Bs(t,n,a){if(t.subtreeFlags&Is)for(t=t.child;t!==null;)G_(t,n,a),t=t.sibling}function G_(t,n,a){switch(t.tag){case 26:Bs(t,n,a),t.flags&Is&&(t.memoizedState!==null?OM(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&j0(a,t)));break;case 5:Bs(t,n,a),t.flags&Is&&(t=t.stateNode,(n&335544128)===n&&j0(a,t));break;case 3:case 4:var r=wi;wi=nl(t.stateNode.containerInfo),Bs(t,n,a),wi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Is,Is=16777216,Bs(t,n,a),Is=r):Bs(t,n,a));break;case 30:if((t.flags&Is)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,oi===null&&(oi=new Map),oi.set(r,c)}Bs(t,n,a);break;default:Bs(t,n,a)}}function V_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Zo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,X_(r,t)}V_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)k_(t),t=t.sibling}function k_(t){switch(t.tag){case 0:case 11:case 15:Zo(t),t.flags&2048&&Za(9,t,t.return);break;case 3:Zo(t);break;case 12:Zo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uu(t)):Zo(t);break;default:Zo(t)}}function Uu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,X_(r,t)}V_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Za(8,n,n.return),Uu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(n));break;default:Uu(n)}t=t.sibling}}function X_(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Za(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:No(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var c=r.sibling,f=r.return;if(L_(r),r===a){bn=null;break t}if(c!==null){c.return=f,bn=c;break t}bn=f}}}var wy={getCacheForType:function(t){var n=Cn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(fn).controller.signal}},Dy=typeof WeakMap=="function"?WeakMap:Map,Ie=0,je=null,ye=null,Te=0,He=0,li=null,Qa=!1,Ar=!1,Ch=!1,_a=0,rn=0,Ja=0,Fs=0,Nu=0,ui=0,Rr=0,Ko=null,Jn=null,wh=!1,Lu=0,q_=0,Ou=1/0,Pu=null,$a=null,nn=0,Ui=null,Hs=null,Qi=0,Dh=0,Uh=null,Y_=null,Cr=null,wr=null,Dr=null,Qo=0,zu=null;function ci(){return(Ie&2)!==0&&Te!==0?Te&-Te:Tt.T!==null?Gh():bt()}function W_(){if(ui===0)if((Te&536870912)===0||ve){var t=aa;aa<<=1,(aa&3932160)===0&&(aa=262144),ui=t}else ui=536870912;return t=wn.current,t!==null&&(t.flags|=32),ui}function Ur(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=R0(oa(t.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,r))}}function $n(t,n,a){(t===je&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Nr(t,0),ts(t,Te,ui,!1)),ys(t,a),((Ie&2)===0||t!==je)&&(t===je&&((Ie&2)===0&&(Fs|=a),rn===4&&ts(t,Te,ui,!1)),Ji(t))}function j_(t,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Oa(t,n),c=r?Ly(t,n):Lh(t,n,!0),f=r;do{if(c===0){Ar&&!r&&ts(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Uy(a)){c=Lh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var E=t;c=Ko;var O=E.current.memoizedState.isDehydrated;if(O&&(Nr(E,v).flags|=256),v=Lh(E,v,!1),v!==2&&v!==6){if(Ch&&!O){E.errorRecoveryDisabledLanes|=f,Fs|=f,c=4;break t}f=Jn,Jn=c,f!==null&&(Jn===null?Jn=f:Jn.push.apply(Jn,f))}c=v}if(f=!1,c!==2)continue}}if(c===1){Nr(t,0),ts(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ts(r,n,ui,!Qa);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Lu+300-G(),10<c)){if(ts(r,n,ui,!Qa),Ss(r,0,!0)!==0)break t;Qi=n,r.timeoutHandle=Jh(Z_.bind(null,r,a,Jn,Pu,wh,n,ui,Fs,Rr,Qa,f,"Throttled",-0,0),c);break t}Z_(r,a,Jn,Pu,wh,n,ui,Fs,Rr,Qa,f,null,-0,0)}}break}while(!0);Ji(t)}function Z_(t,n,a,r,c,f,v,E,O,j,nt,mt,q,tt){t.timeoutHandle=-1;var Nt=n.subtreeFlags,Yt=(f&335544064)===f;if(mt=null,(Yt||Nt&8192||(Nt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},oi=null,G_(n,f,mt),Yt&&(Nt=mt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=sl.bind(Nt),Yt.finished.then(Nt,Nt))),Nt=(f&62914560)===f?Lu-G():(f&4194048)===f?q_-G():0,Nt=PM(mt,Nt),Nt!==null)){Qi=f,t.cancelPendingCommit=Nt(i0.bind(null,t,n,f,a,r,c,v,E,O,j,nt,mt,null,q,tt)),ts(t,f,v,!j);return}i0(t,n,f,a,r,c,v,E,O,j,nt,mt)}function Uy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!si(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ts(t,n,a,r){n=Ll(t,n),n&=~Nu,n&=~Fs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-On(c),v=1<<f;r[f]=-1,c&=~v}a!==0&&R(t,a,n)}function Iu(){return(Ie&6)===0?(Jo(0),!1):!0}function Nh(){if(ye!==null){if(He===0)var t=ye.return;else t=ye,fa=Rs=null,Hf(t),vr=null,Po=0,t=ye;for(;t!==null;)v_(t.alternate,t),t=t.return;ye=null}}function Nr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,eM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,Nh(),je=t,ye=a=ua(t.current,null),Te=n,He=0,li=null,Qa=!1,Ar=Oa(t,n),Ch=!1,Rr=ui=Nu=Fs=Ja=rn=0,Jn=Ko=null,wh=!1,_a=Ll(t,n),ql(),a}function K_(t,n){de=null,Tt.H=gu,n===_r||n===nu?(n=ig(),He=3):n===Rf?(n=ig(),He=4):He=n===eh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,li=n,ye===null&&(rn=1,_u(t,_i(n,t.current)))}function Q_(){var t=wn.current;return t===null?!0:(Te&4194048)===Te?zn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===zn:!1}function J_(){var t=Tt.H;return Tt.H=gu,t===null?gu:t}function $_(){var t=Tt.A;return Tt.A=wy,t}function Bu(){rn=4,Qa||(Te&4194048)!==Te&&wn.current!==null||(Ar=!0),(Ja&134217727)===0&&(Fs&134217727)===0||je===null||ts(je,Te,ui,!1)}function Lh(t,n,a){var r=Ie;Ie|=2;var c=J_(),f=$_();(je!==t||Te!==n)&&(Pu=null,Nr(t,n)),n=!1;var v=rn;t:do try{if(He!==0&&ye!==null){var E=ye,O=li;switch(He){case 8:Nh(),v=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var j=He;if(He=0,li=null,Lr(t,E,O,j),a&&Ar){v=0;break t}break;default:j=He,He=0,li=null,Lr(t,E,O,j)}}Ny(),v=rn;break}catch(nt){K_(t,nt)}while(!0);return n&&t.shellSuspendCounter++,fa=Rs=null,Ie=r,Tt.H=c,Tt.A=f,ye===null&&(je=null,Te=0,ql()),v}function Ny(){for(;ye!==null;)t0(ye)}function Ly(t,n){var a=Ie;Ie|=2;var r=J_(),c=$_();je!==t||Te!==n?(Pu=null,Ou=G()+500,Nr(t,n)):Ar=Oa(t,n);t:do try{if(He!==0&&ye!==null){n=ye;var f=li;e:switch(He){case 1:He=0,li=null,Lr(t,n,f,1);break;case 2:case 9:if(eg(f)){He=0,li=null,e0(n);break}n=function(){He!==2&&He!==9||je!==t||(He=7),Ji(t)},f.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:eg(f)?(He=0,li=null,e0(n)):(He=0,li=null,Lr(t,n,f,7));break;case 5:var v=null;switch(ye.tag){case 26:v=ye.memoizedState;case 5:case 27:var E=ye;if(v?Y0(v):E.stateNode.complete){He=0,li=null;var O=E.sibling;if(O!==null)ye=O;else{var j=E.return;j!==null?(ye=j,Fu(j)):ye=null}break e}}He=0,li=null,Lr(t,n,f,5);break;case 6:He=0,li=null,Lr(t,n,f,6);break;case 8:Nh(),rn=6;break t;default:throw Error(s(462))}}Oy();break}catch(nt){K_(t,nt)}while(!0);return fa=Rs=null,Tt.H=r,Tt.A=c,Ie=a,ye!==null?0:(je=null,Te=0,ql(),rn)}function Oy(){for(;ye!==null&&!zt();)t0(ye)}function t0(t){var n=g_(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Fu(t):ye=n}function e0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=u_(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=u_(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Hf(n);var r=n;r===En&&(ve?(Ql(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(Ql(r),ve=!0));default:v_(a,n),n=ye=Xm(n,_a),n=g_(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Fu(t):ye=n}function Lr(t,n,a,r){fa=Rs=null,Hf(n),vr=null,Po=0;var c=n.return;try{if(yy(t,c,n,a,Te)){rn=1,_u(t,_i(a,t.current)),ye=null;return}}catch(f){if(c!==null)throw ye=c,f;rn=1,_u(t,_i(a,t.current)),ye=null;return}n.flags&32768?(ve||r===1?t=!0:Ar||(Te&536870912)!==0?t=!1:(Qa=t=!0,(r===2||r===9||r===3||r===6)&&(r=wn.current,r!==null&&r.tag===13&&(r.flags|=16384))),n0(n,t)):Fu(n)}function Fu(t){var n=t;do{if((n.flags&32768)!==0){n0(n,Qa);return}t=n.return;var a=by(n.alternate,n,_a);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);rn===0&&(rn=5)}function n0(t,n){do{var a=Ay(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);rn=6,ye=null}function i0(t,n,a,r,c,f,v,E,O,j,nt,mt){t.cancelPendingCommit=null;do Hu();while(nn!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===je&&(ye=je=null,Te=0),Hs=n,Ui=t,Qi=a,Uh=c,Y_=r,Py(t,n,a,v,E,O,mt)}}function Py(t,n,a,r,c,f,v){var E=n.lanes|n.childLanes;if(Dh=E,E|=pf,Xc(t,a,E,r,c,f),wr=null,(a&335544064)===a?(Dr=uy(t),r=10262):(Dr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Gy(Mt,function(){return Ih(),null})):(t.callbackNode=null,t.callbackPriority=0),bu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null,c=Wt.p,Wt.p=2,f=Ie,Ie|=4;try{Ry(t,n,a)}finally{Ie=f,Wt.p=c,Tt.T=r}}nn=1,bu?Cr=oM(v,t.containerInfo,Dr,Oh,Ph,Iy,zh,Ih,zy):(Oh(),Ph(),zh())}function zy(t){if(nn!==0){var n=Ui.onRecoverableError;n(t,{componentStack:null})}}function Iy(){nn===3&&(nn=0,F_(Hs,Ui),nn=4)}function Oh(){if(nn===1){nn=0;var t=Ui,n=Hs,a=Qi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null;var c=Wt.p;Wt.p=2;var f=Ie;Ie|=4;try{Wo=Cu=!1,I_(n,t,a),a=Zh;var v=Om(t.containerInfo),E=a.focusedElem,O=a.selectionRange;if(v!==E&&E&&E.ownerDocument&&Lm(E.ownerDocument.documentElement,E)){if(O!==null&&uf(E)){var j=O.start,nt=O.end;if(nt===void 0&&(nt=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(nt,E.value.length);else{var mt=E.ownerDocument||document,q=mt&&mt.defaultView||window;if(q.getSelection){var tt=q.getSelection(),Nt=E.textContent.length,Yt=Math.min(O.start,Nt),pe=O.end===void 0?Yt:Math.min(O.end,Nt);!tt.extend&&Yt>pe&&(v=pe,pe=Yt,Yt=v);var W=Nm(E,Yt),H=Nm(E,pe);if(W&&H&&(tt.rangeCount!==1||tt.anchorNode!==W.node||tt.anchorOffset!==W.offset||tt.focusNode!==H.node||tt.focusOffset!==H.offset)){var J=mt.createRange();J.setStart(W.node,W.offset),tt.removeAllRanges(),Yt>pe?(tt.addRange(J),tt.extend(H.node,H.offset)):(J.setEnd(H.node,H.offset),tt.addRange(J))}}}}for(mt=[],tt=E;tt=tt.parentNode;)tt.nodeType===1&&mt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<mt.length;E++){var dt=mt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Gr=!!jh,Zh=jh=null}finally{Ie=f,Wt.p=c,Tt.T=r}}t.current=n,nn=2}}function Ph(){if(nn===2){nn=0;var t=Ui,n=Hs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var r=Wt.p;Wt.p=2;var c=Ie;Ie|=4;try{U_(t,n.alternate,n)}finally{Ie=c,Wt.p=r,Tt.T=a}}nn=3}}function zh(){if(nn===4||nn===3){nn=0;var t=Cr;Cr=null,he();var n=Ui,a=Hs,r=Qi,c=Y_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?nn=5:(nn=0,Hs=Ui=null,a0(n,n.pendingLanes)),f=n.pendingLanes,f===0&&($a=null),Q(r),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(Ee,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Tt.T,f=Wt.p,Wt.p=2,Tt.T=null;try{for(var v=n.onRecoverableError,E=0;E<c.length;E++){var O=c[E];v(O.value,{componentStack:O.stack})}}finally{Tt.T=a,Wt.p=f}}if(c=wr,v=Dr,Dr=null,c!==null&&(wr=null,v===null&&(v=[]),t!==null))for(O=0;O<c.length;O++)a=(0,c[O])(v),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&Hu(),Ji(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===zu?Qo++:(Qo=0,zu=n):(Qo=0,zu=null),Jo(0)}}function a0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,No(n)))}function Hu(){return Cr!==null&&(Cr.skipTransition(),Cr=null),Oh(),Ph(),zh(),Ih()}function Ih(){if(nn!==5)return!1;var t=Ui,n=Dh;Dh=0;var a=Q(Qi),r=Tt.T,c=Wt.p;try{Wt.p=32>a?32:a,Tt.T=null,a=Uh,Uh=null;var f=Ui,v=Qi;if(nn=0,Hs=Ui=null,Qi=0,(Ie&6)!==0)throw Error(s(331));var E=Ie;if(Ie|=4,k_(f.current),H_(f,f.current,v,a),Ie=E,Jo(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(Ee,f)}catch{}return!0}finally{Wt.p=c,Tt.T=r,a0(t,n)}}function s0(t,n,a){n=_i(a,n),n=th(t.stateNode,n,2),t=qa(t,n,2),t!==null&&(ys(t,2),Ji(t))}function Ge(t,n,a){if(t.tag===3)s0(t,t,a);else for(;n!==null;){if(n.tag===3){s0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&($a===null||!$a.has(r))){t=_i(a,t),a=e_(2),r=qa(n,a,2),r!==null&&(n_(a,r,n,t),ys(r,2),Ji(r));break}}n=n.return}}function Bh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Dy;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Ch=!0,c.add(a),t=By.bind(null,t,n,a),n.then(t,t))}function By(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(Te&a)===a&&((rn===4||rn===3&&(Te&62914560)===Te&&300>G()-Lu)&&(Ie&2)===0?Nr(t,0):Nu|=a,Rr===Te&&(Rr=0)),Ji(t)}function r0(t,n){n===0&&(n=Ol()),t=Ts(t,n),t!==null&&(ys(t,n),Ji(t))}function Fy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),r0(t,a)}function Hy(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),r0(t,a)}function Gy(t,n){return ie(t,n)}var Or=null,Pr=null,Fh=!1,Gu=!1,Hh=!1,es=0;function Ji(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Gu=!0,Fh||(Fh=!0,ky())}function Jo(t,n){if(!Hh&&Gu){Hh=!0;do for(var a=!1,r=Or;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var v=r.suspendedLanes,E=r.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=c&~(v&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,c0(r,f))}else f=Te,f=Ss(r,r===je?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Oa(r,f)||(a=!0,c0(r,f));r=r.next}while(a);Hh=!1}}function Vy(){o0()}function o0(){Gu=Fh=!1;var t=0;es!==0&&tM()&&(t=es);for(var n=G(),a=null,r=Or;r!==null;){var c=r.next,f=l0(r,n);f===0?(r.next=null,a===null?Or=c:a.next=c,c===null&&(Pr=a)):(a=r,(t!==0||(f&3)!==0)&&(Gu=!0)),r=c}nn!==0&&nn!==5||Jo(t),es!==0&&(es=0)}function l0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-On(f),E=1<<v,O=c[v];O===-1?((E&a)===0||(E&r)!==0)&&(c[v]=kc(E,n)):O<=n&&(t.expiredLanes|=E),f&=~E}if(n=je,a=Te,a=Ss(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Kt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Oa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Kt(r),Q(a)){case 2:case 8:a=kt;break;case 32:a=Mt;break;case 268435456:a=jt;break;default:a=Mt}return r=u0.bind(null,t),a=ie(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Kt(r),t.callbackPriority=2,t.callbackNode=null,2}function u0(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hu()&&t.callbackNode!==a)return null;var r=Te;return r=Ss(t,t===je?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(j_(t,r,n),l0(t,G()),t.callbackNode!=null&&t.callbackNode===a?u0.bind(null,t):null)}function c0(t,n){if(Hu())return null;j_(t,n,!0)}function ky(){nM(function(){(Ie&6)!==0?ie(Ut,Vy):o0()})}function Gh(){if(es===0){var t=Ds;t===0&&(t=vs,vs<<=1,(vs&261888)===0&&(vs=256)),es=t}return es}function f0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function Xy(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=f0((c[qt]||null).action),v=r.submitter;v&&(n=(n=v[qt]||null)?f0(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var E=new Gl("action","action",null,r,c);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(es!==0){var O=new FormData(c,v);Zf(a,{pending:!0,data:O,method:c.method,action:f},null,O)}}else typeof f=="function"&&(E.preventDefault(),O=new FormData(c,v),Zf(a,{pending:!0,data:O,method:c.method,action:f},f,O))},currentTarget:c}]})}}for(var Vh=0;Vh<df.length;Vh++){var kh=df[Vh],qy=kh.toLowerCase(),Yy=kh[0].toUpperCase()+kh.slice(1);Ri(qy,"on"+Yy)}Ri(Im,"onAnimationEnd"),Ri(Bm,"onAnimationIteration"),Ri(Fm,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(ey,"onTransitionRun"),Ri(ny,"onTransitionStart"),Ri(iy,"onTransitionCancel"),Ri(Hm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function h0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var E=r[v],O=E.instance,j=E.currentTarget;if(E=E.listener,O!==f&&c.isPropagationStopped())break t;f=E,c.currentTarget=j;try{f(c)}catch(nt){Xl(nt)}c.currentTarget=null,f=O}else for(v=0;v<r.length;v++){if(E=r[v],O=E.instance,j=E.currentTarget,E=E.listener,O!==f&&c.isPropagationStopped())break t;f=E,c.currentTarget=j;try{f(c)}catch(nt){Xl(nt)}c.currentTarget=null,f=O}}}}function Me(t,n){var a=n[te];a===void 0&&(a=n[te]=new Set);var r=t+"__bubble";a.has(r)||(d0(n,t,2,!1),a.add(r))}function Xh(t,n,a){var r=0;n&&(r|=4),d0(a,t,r,n)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function qh(t){if(!t[Vu]){t[Vu]=!0,Ke.forEach(function(a){a!=="selectionchange"&&(Wy.has(a)||Xh(a,!1,t),Xh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vu]||(n[Vu]=!0,Xh("selectionchange",!1,n))}}function d0(t,n,a,r){switch(nv(n)){case 2:var c=FM;break;case 8:c=HM;break;default:c=fd}a=c.bind(null,n,a,t),c=void 0,!Jc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Yh(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var E=r.stateNode.containerInfo;if(E===c)break;if(v===4)for(v=r.return;v!==null;){var O=v.tag;if((O===3||O===4)&&v.stateNode.containerInfo===c)return;v=v.return}for(;E!==null;){if(v=ze(E),v===null)return;if(O=v.tag,O===5||O===6||O===26||O===27){r=f=v;continue t}E=E.parentNode}}r=r.return}dm(function(){var j=f,nt=Kc(a),mt=[];t:{var q=Gm.get(t);if(q!==void 0){var tt=Gl,Nt=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":tt=US;break;case"focusin":Nt="focus",tt=nf;break;case"focusout":Nt="blur",tt=nf;break;case"beforeblur":case"afterblur":tt=nf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=gm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=xS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=zS;break;case Im:case Bm:case Fm:tt=MS;break;case Hm:tt=BS;break;case"scroll":case"scrollend":tt=_S;break;case"wheel":tt=HS;break;case"copy":case"cut":case"paste":tt=TS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=vm;break;case"submit":tt=OS;break;case"toggle":case"beforetoggle":tt=VS}var Yt=(n&4)!==0,pe=!Yt&&(t==="scroll"||t==="scrollend"),W=Yt?q!==null?q+"Capture":null:q;Yt=[];for(var H=j,J;H!==null;){var dt=H;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||W===null||(dt=yo(H,W),dt!=null&&Yt.push(tl(H,dt,J))),pe)break;H=H.return}0<Yt.length&&(q=new tt(q,Nt,null,a,nt),mt.push({event:q,listeners:Yt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",tt&&a!==Zc&&(Nt=a.relatedTarget||a.fromElement)&&(ze(Nt)||Nt[ne]))break t;(q||tt)&&(Nt=nt.window===nt?nt:(tt=nt.ownerDocument)?tt.defaultView||tt.parentWindow:window,q?(tt=a.relatedTarget||a.toElement,q=j,tt=tt?ze(tt):null,tt!==null&&(pe=u(tt),Yt=tt.tag,tt!==pe||Yt!==5&&Yt!==27&&Yt!==6)&&(tt=null)):(q=null,tt=j),q!==tt&&(Yt=gm,dt="onMouseLeave",W="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=vm,dt="onPointerLeave",W="onPointerEnter",H="pointer"),pe=q==null?Nt:xn(q),J=tt==null?Nt:xn(tt),Nt=new Yt(dt,H+"leave",q,a,nt),Nt.target=pe,Nt.relatedTarget=J,dt=null,ze(nt)===j&&(Yt=new Yt(W,H+"enter",tt,a,nt),Yt.target=J,Yt.relatedTarget=pe,dt=Yt),pe=dt,Yt=q&&tt?F(q,tt,jy):null,q!==null&&p0(mt,Nt,q,Yt,!1),tt!==null&&pe!==null&&p0(mt,pe,tt,Yt,!0)))}t:{if(q=j?xn(j):window,tt=q.nodeName&&q.nodeName.toLowerCase(),tt==="select"||tt==="input"&&q.type==="file")var Gt=Am;else if(Tm(q))if(Rm)Gt=JS;else{Gt=KS;var be=ZS}else tt=q.nodeName,!tt||tt.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?j&&jc(j.elementType)&&(Gt=Am):Gt=QS;if(Gt&&(Gt=Gt(t,j))){bm(mt,Gt,a,nt);break t}be&&be(t,q,j)}switch(be=j?xn(j):window,t){case"focusin":(Tm(be)||be.contentEditable==="true")&&(ur=be,cf=j,wo=null);break;case"focusout":wo=cf=ur=null;break;case"mousedown":ff=!0;break;case"contextmenu":case"mouseup":case"dragend":ff=!1,Pm(mt,a,nt);break;case"selectionchange":if(ty)break;case"keydown":case"keyup":Pm(mt,a,nt)}var $t;if(sf)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else lr?Mm(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(xm&&a.locale!=="ko"&&(lr||se!=="onCompositionStart"?se==="onCompositionEnd"&&lr&&($t=pm()):(za=nt,$c="value"in za?za.value:za.textContent,lr=!0)),be=ku(j,se),0<be.length&&(se=new _m(se,t,null,a,nt),mt.push({event:se,listeners:be}),$t?se.data=$t:($t=Em(a),$t!==null&&(se.data=$t)))),($t=XS?qS(t,a):YS(t,a))&&(se=ku(j,"onBeforeInput"),0<se.length&&(be=new _m("onBeforeInput","beforeinput",null,a,nt),mt.push({event:be,listeners:se}),be.data=$t)),Xy(mt,t,j,a,nt)}h0(mt,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ku(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=yo(t,a),c!=null&&r.unshift(tl(t,c,f)),c=yo(t,n),c!=null&&r.push(tl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function jy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function p0(t,n,a,r,c){for(var f=n._reactName,v=[];a!==null&&a!==r;){var E=a,O=E.alternate,j=E.stateNode;if(E=E.tag,O!==null&&O===r)break;E!==5&&E!==26&&E!==27||j===null||(O=j,c?(j=yo(a,f),j!=null&&v.unshift(tl(a,j,O))):c||(j=yo(a,f),j!=null&&v.push(tl(a,j,O)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var Zy=/\r\n?/g,Ky=/\u0000|\uFFFD/g;function m0(t){return(typeof t=="string"?t:""+t).replace(Zy,`
`).replace(Ky,"")}function g0(t,n){return n=m0(n),m0(t)===n}function Ve(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||sr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&sr(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":fm(t,r,f);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",c.name,c,null),Ve(t,n,"formEncType",c.formEncType,c,null),Ve(t,n,"formMethod",c.formMethod,c,null),Ve(t,n,"formTarget",c.formTarget,c,null)):(Ve(t,n,"encType",c.encType,c,null),Ve(t,n,"method",c.method,c,null),Ve(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Vi);return;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Il(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Me("beforetoggle",t),Me("toggle",t),Pl(t,"popover",r);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Pl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=mS.get(a)||a,Pl(t,a,r);else return}Le=!0}function Wh(t,n,a,r,c,f){switch(a){case"style":fm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")sr(t,r);else if(typeof r=="number"||typeof r=="bigint")sr(t,""+r);else return;break;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Hn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[qt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Pl(t,a,r)}return}Le=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,f,v,a,null)}}c&&Ve(t,n,"srcSet",a.srcSet,a,null),r&&Ve(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var E=f=v=c=null,O=null,j=null;for(r in a)if(a.hasOwnProperty(r)){var nt=a[r];if(nt!=null)switch(r){case"name":c=nt;break;case"type":v=nt;break;case"checked":O=nt;break;case"defaultChecked":j=nt;break;case"value":f=nt;break;case"defaultValue":E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:Ve(t,n,r,nt,a,null)}}om(t,f,E,O,j,v,c,!1);return;case"select":Me("invalid",t),r=v=f=null;for(c in a)if(a.hasOwnProperty(c)&&(E=a[c],E!=null))switch(c){case"value":f=E;break;case"defaultValue":v=E;break;case"multiple":r=E;default:Ve(t,n,c,E,a,null)}n=f,a=v,t.multiple=!!r,n!=null?ar(t,!!r,n,!1):a!=null&&ar(t,!!r,a,!0);return;case"textarea":Me("invalid",t),f=c=r=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":r=E;break;case"defaultValue":c=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ve(t,n,v,E,a,null)}um(t,r,c,f);return;case"option":for(O in a)a.hasOwnProperty(O)&&(r=a[O],r!=null)&&(O==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ve(t,n,O,r,a,null));return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(r=0;r<$o.length;r++)Me($o[r],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(r=a[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,j,r,a,null)}return;default:if(jc(n)){for(nt in a)a.hasOwnProperty(nt)&&(r=a[nt],r!==void 0&&Wh(t,n,nt,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Ve(t,n,E,r,a,null))}var Qy={};function Jy(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,v=null,E=null,O=null,j=null,nt=null;for(tt in a){var mt=a[tt];if(a.hasOwnProperty(tt)&&mt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":O=mt;default:r.hasOwnProperty(tt)||Ve(t,n,tt,null,r,mt)}}for(var q in r){var tt=r[q];if(mt=a[q],r.hasOwnProperty(q)&&(tt!=null||mt!=null))switch(q){case"type":tt!==mt&&(Le=!0),f=tt;break;case"name":tt!==mt&&(Le=!0),c=tt;break;case"checked":tt!==mt&&(Le=!0),j=tt;break;case"defaultChecked":tt!==mt&&(Le=!0),nt=tt;break;case"value":tt!==mt&&(Le=!0),v=tt;break;case"defaultValue":tt!==mt&&(Le=!0),E=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:tt!==mt&&Ve(t,n,q,tt,r,mt)}}Yc(t,v,E,O,j,nt,f,c);return;case"select":tt=v=E=q=null;for(f in a)if(O=a[f],a.hasOwnProperty(f)&&O!=null)switch(f){case"value":break;case"multiple":tt=O;default:r.hasOwnProperty(f)||Ve(t,n,f,null,r,O)}for(c in r)if(f=r[c],O=a[c],r.hasOwnProperty(c)&&(f!=null||O!=null))switch(c){case"value":f!==O&&(Le=!0),q=f;break;case"defaultValue":f!==O&&(Le=!0),E=f;break;case"multiple":f!==O&&(Le=!0),v=f;default:f!==O&&Ve(t,n,c,f,r,O)}n=E,a=v,r=tt,q!=null?ar(t,!!a,q,!1):!!r!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":tt=q=null;for(E in a)if(c=a[E],a.hasOwnProperty(E)&&c!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ve(t,n,E,null,r,c)}for(v in r)if(c=r[v],f=a[v],r.hasOwnProperty(v)&&(c!=null||f!=null))switch(v){case"value":c!==f&&(Le=!0),q=c;break;case"defaultValue":c!==f&&(Le=!0),tt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Ve(t,n,v,c,r,f)}lm(t,q,tt);return;case"option":for(var Nt in a)q=a[Nt],a.hasOwnProperty(Nt)&&q!=null&&!r.hasOwnProperty(Nt)&&(Nt==="selected"?t.selected=!1:Ve(t,n,Nt,null,r,q));for(O in r)q=r[O],tt=a[O],r.hasOwnProperty(O)&&q!==tt&&(q!=null||tt!=null)&&(O==="selected"?(q!==tt&&(Le=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol"):Ve(t,n,O,q,r,tt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)q=a[Yt],a.hasOwnProperty(Yt)&&q!=null&&!r.hasOwnProperty(Yt)&&Ve(t,n,Yt,null,r,q);for(j in r)if(q=r[j],tt=a[j],r.hasOwnProperty(j)&&q!==tt&&(q!=null||tt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:Ve(t,n,j,q,r,tt)}return;default:if(jc(n)){for(var pe in a)q=a[pe],a.hasOwnProperty(pe)&&q!==void 0&&!r.hasOwnProperty(pe)&&Wh(t,n,pe,void 0,r,q);for(nt in r)q=r[nt],tt=a[nt],!r.hasOwnProperty(nt)||q===tt||q===void 0&&tt===void 0||Wh(t,n,nt,q,r,tt);return}}for(var W in a)q=a[W],a.hasOwnProperty(W)&&q!=null&&!r.hasOwnProperty(W)&&Ve(t,n,W,null,r,q);for(mt in r)q=r[mt],tt=a[mt],!r.hasOwnProperty(mt)||q===tt||q==null&&tt==null||Ve(t,n,mt,q,r,tt)}function _0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $y(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,v=c.initiatorType,E=c.duration;if(f&&E&&_0(v)){for(v=0,E=c.responseEnd,r+=1;r<a.length;r++){var O=a[r],j=O.startTime;if(j>E)break;var nt=O.transferSize,mt=O.initiatorType;nt&&_0(mt)&&(O=O.responseEnd,v+=nt*(O<E?1:(E-j)/(O-j)))}if(--r,n+=8*(f+v)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jh=null,Zh=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function v0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function x0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function S0(t,n,a,r){return a=el(a).createElement(t),a[Dt]=r,a[qt]=n,Nn(a,t,n),Ne(a),a}function Kh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Qh=null;function tM(){var t=window.event;return t&&t.type==="popstate"?t===Qh?!1:(Qh=t,!0):(Qh=null,!1)}var Jh=typeof setTimeout=="function"?setTimeout:void 0,eM=typeof clearTimeout=="function"?clearTimeout:void 0,y0=typeof Promise=="function"?Promise:void 0,M0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Jh,nM=typeof queueMicrotask=="function"?queueMicrotask:typeof y0<"u"?function(t){return y0.resolve(null).then(t).catch(iM)}:Jh;function iM(t){setTimeout(function(){throw t})}function ns(t){return t==="head"}function E0(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Vr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")rd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,rd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,E=f.nodeName;f[Pe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&rd(t.ownerDocument.body);a=c}while(a);Vr(n)}function T0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function b0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function A0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function aM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function $h(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return aM(n,a,t)}function sM(t){return t.documentElement.clientHeight}function rM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function oM(t,n,a,r,c,f,v,E,O){var j=n.nodeType===9?n:n.ownerDocument;try{var nt=j.startViewTransition({update:function(){var q=j.defaultView,tt=q.navigation&&q.navigation.transition,Nt=j.fonts.status;r();var Yt=[];if(Nt==="loaded"&&(sM(j),j.fonts.status==="loading"&&Yt.push(j.fonts.ready)),Nt=Yt.length,t!==null)for(var pe=t.suspenseyImages,W=0,H=0;H<pe.length;H++){var J=pe[H];if(!J.complete){var dt=J.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<q.innerHeight&&dt.left<q.innerWidth){if(W+=W0(J),W>Yu){Yt.length=Nt;break}J=new Promise(rM.bind(J)),Yt.push(J)}}}if(0<Yt.length)return q=Promise.race([Promise.all(Yt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(c,c),(tt?Promise.allSettled([tt.finished,q]):q).then(f,f);if(c(),tt)return tt.finished.then(f,f);f()},types:a});j.__reactViewTransition=nt;var mt=[];return nt.ready.then(function(){for(var q=j.documentElement.getAnimations({subtree:!0}),tt=0;tt<q.length;tt++){var Nt=q[tt],Yt=Nt.effect,pe=Yt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){mt.push(Nt),Nt=Yt.getKeyframes();for(var W=pe=void 0,H=!0,J=0;J<Nt.length;J++){var dt=Nt[J],Gt=dt.width;if(pe===void 0)pe=Gt;else if(pe!==Gt){H=!1;break}if(Gt=dt.height,W===void 0)W=Gt;else if(W!==Gt){H=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}H&&pe!==void 0&&W!==void 0&&(Yt.setKeyframes(Nt),H=getComputedStyle(Yt.target,Yt.pseudoElement),H.width!==pe||H.height!==W)&&(H=Nt[0],H.width=pe,H.height=W,H=Nt[Nt.length-1],H.width=pe,H.height=W,Yt.setKeyframes(Nt))}}v()},function(q){j.__reactViewTransition===nt&&(j.__reactViewTransition=null);try{typeof q=="object"&&q!==null&&q.name==="InvalidStateError"&&(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null),q!==null&&O(q)}finally{r(),c(),v()}}),nt.finished.finally(function(){for(var q=0;q<mt.length;q++)mt[q].cancel();j.__reactViewTransition===nt&&(j.__reactViewTransition=null),E()}),nt}catch{return r(),c(),v(),null}}function Gs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Gs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Gs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},Gs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function R0(t){return{name:t,group:new Gs("group",t),imagePair:new Gs("image-pair",t),old:new Gs("old",t),new:new Gs("new",t)}}function fi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(w0(f,t,n,a)===-1){var v=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(O){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),r!==null&&(c=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=zr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:c}),g(this._fragmentFiber.child,!1,lM,t,E,r)}this._eventListeners=f}};function lM(t,n,a,r){return y(t).addEventListener(n,a,r),!1}fi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=w0(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=zr(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,uM,t,a,c),r.splice(n,1),f!==null&&f()}};function uM(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function C0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function w0(t,n,a,r){if(t.length===0)return-1;r=C0(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&C0(f.optionsOrUseCapture)===r)return c}return-1}fi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,zr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,zr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},fi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,D0,t,void 0,void 0)};function D0(t,n){return t.tag===6?!1:(t=y(t),yM(t,n))}fi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,td,n,void 0,void 0);for(var a=n.length-1;0<=a&&!D0(n[a],t);a--);};function td(t,n){return n.push(t),!1}fi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=el(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,cM,t,void 0,void 0))};function cM(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}fi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,fM,t,void 0,void 0)};function fM(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}fi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,hM,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var r=Ni[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ni[n++]=r}Ni.length=n}};function hM(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ni=[],ed=!1;function dM(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),ed||(ed=!0,MM(function(){ed=!1;var r=Ni;Ni=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}fi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,pM,t,void 0,void 0),t};function pM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}fi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},fi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,td,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),c=y(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),E=c.compareDocumentPosition(t),O=v&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||O||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||mM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function mM(t,n,a,r,c){var f=ze(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=S(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=F(a,f,I),n===null?n=!1:(g(n,!0,P,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=F(r,f,I),n===null?n=!1:(g(n,!0,C,f,r),f=x,N=x=null,n=f!==null)),n):!1}function U0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,td,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),U0(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=y(c),U0(c,a)):y(c).scrollIntoView(t),r+=a?-1:1}};function gM(t,n){return t=y(t),N0(t,n),!1}function N0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function L0(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,E=0;E<Ni.length;E++){var O=Ni[E];(O.fragmentInstance!==n||O.observer!==f||O.instance!==t)&&(Ni[v++]=O)}Ni.length=v,f.observe(t)}),N0(t,n))}function _M(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?dM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function nd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":nd(a),ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function vM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Pe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function xM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function O0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function id(t){return t.data==="$?"||t.data==="$~"}function ad(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function SM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var sd=null;function P0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function z0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function yM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function MM(t){M0(function(){M0(function(n){return t(n)})})}function I0(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function B0(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Ve(t,n,r,null,Qy,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),ee(t)}function rd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ee(t)}var Ei=new Map,F0=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=Wt.d;Wt.d={f:EM,r:TM,D:bM,C:AM,L:RM,m:CM,X:DM,S:wM,M:UM};function EM(){var t=va.f(),n=Iu();return t||n}function TM(t){var n=_e(t);n!==null&&n.tag===5&&n.type==="form"?Gg(n):va.r(t)}var Ir=typeof document>"u"?null:document;function H0(t,n,a){var r=Ir;if(r&&typeof n=="string"&&n){var c=mi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),F0.has(c)||(F0.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Nn(n,"link",t),Ne(n),r.head.appendChild(n)))}}function bM(t){va.D(t),H0("dns-prefetch",t,null)}function AM(t,n){va.C(t,n),H0("preconnect",t,n)}function RM(t,n,a){va.L(t,n,a);var r=Ir;if(r&&t&&n){var c='link[rel="preload"][as="'+mi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+mi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+mi(a.imageSizes)+'"]')):c+='[href="'+mi(t)+'"]';var f=c;switch(n){case"style":f=Br(t);break;case"script":f=Fr(t)}if(!(Ei.has(f)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ei.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(il(f))||n==="script"&&r.querySelector(al(f))))){var v=r.createElement("link");Nn(v,"link",t),n==="style"&&(v[Ue]=!0,v.onload=v.onerror=function(){Pa(v)}),Ne(v),r.head.appendChild(v)}}}function CM(t,n){va.m(t,n);var a=Ir;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+mi(r)+'"][href="'+mi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Fr(t)}if(!Ei.has(f)&&(t=L({rel:"modulepreload",href:t},n),Ei.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(f)))return}r=a.createElement("link"),Nn(r,"link",t),Ne(r),a.head.appendChild(r)}}}function wM(t,n,a){va.S(t,n,a);var r=Ir;if(r&&t){var c=ii(r).hoistableStyles,f=Br(t);n=n||"default";var v=c.get(f);if(!v){var E={loading:0,preload:null};if(v=r.querySelector(il(f)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ei.get(f))&&od(t,a);var O=v=r.createElement("link");Ne(O),Nn(O,"link",t),O._p=new Promise(function(j,nt){O.onload=j,O.onerror=nt}),O.addEventListener("load",function(){E.loading|=1}),O.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Xu(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:E},c.set(f,v)}}}function DM(t,n){va.X(t,n);var a=Ir;if(a&&t){var r=ii(a).hoistableScripts,c=Fr(t),f=r.get(c);f||(f=a.querySelector(al(c)),f||(t=L({src:t,async:!0},n),(n=Ei.get(c))&&ld(t,n),f=a.createElement("script"),Ne(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function UM(t,n){va.M(t,n);var a=Ir;if(a&&t){var r=ii(a).hoistableScripts,c=Fr(t),f=r.get(c);f||(f=a.querySelector(al(c)),f||(t=L({src:t,async:!0,type:"module"},n),(n=Ei.get(c))&&ld(t,n),f=a.createElement("script"),Ne(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function G0(t,n,a,r){var c=(c=We.current)?nl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=ii(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var f=ii(c).hoistableStyles,v=f.get(t);if(v||(c=c.ownerDocument||c,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=c.querySelector(il(t)))?f._p||(v.instance=f,v.state.loading=5):(f=Ei.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ei.set(t,f)),NM(c,t,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=ii(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Br(t){return'href="'+mi(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function V0(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function NM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ue]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ue]=!0,n.onload=n.onerror=Pa.bind(null,n),Nn(n,"link",a),Ne(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Fr(t){return'[src="'+mi(t)+'"]'}function al(t){return"script[async]"+t}function k0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+mi(a.href)+'"]');if(r)return n.instance=r,Ne(r),r;var c=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Nn(r,"style",c),Xu(r,a.precedence,t),n.instance=r;case"stylesheet":c=Br(a.href);var f=t.querySelector(il(c));if(f)return n.state.loading|=4,n.instance=f,Ne(f),f;r=V0(a),(c=Ei.get(c))&&od(r,c),f=(t.ownerDocument||t).createElement("link"),Ne(f);var v=f;return v._p=new Promise(function(E,O){v.onload=E,v.onerror=O}),Nn(f,"link",r),n.state.loading|=4,Xu(f,a.precedence,t),n.instance=f;case"script":return f=Fr(a.src),(c=t.querySelector(al(f)))?(n.instance=c,Ne(c),c):(r=a,(c=Ei.get(f))&&(r=L({},a),ld(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ne(c),Nn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Xu(r,a.precedence,t));return n.instance}function Xu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,v=0;v<r.length;v++){var E=r[v];if(E.dataset.precedence===n)f=E;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function od(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ld(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qu=null;function X0(t,n,a){if(qu===null){var r=new Map,c=qu=new Map;c.set(a,r)}else c=qu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Pe]||f[Dt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var E=r.get(v);E?E.push(f):r.set(v,[f])}}return r}function ud(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function LM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function q0(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Y0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function W0(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function j0(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=W0(n),t.suspenseyImages.push(n)),t=zM.bind(t),n.decode().then(t,t))}function OM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Br(r.href),f=n.querySelector(il(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ne(f);return}f=n.ownerDocument||n,r=V0(r),(c=Ei.get(c))&&od(r,c),f=f.createElement("link"),Ne(f);var v=f;v._p=new Promise(function(E,O){v.onload=E,v.onerror=O}),Nn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yu=0;function PM(t,n){return t.stylesheets&&t.count===0&&ju(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ju(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Yu===0&&(Yu=62500*$y());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ju(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Yu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function Z0(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ju(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,Z0(this)}function zM(){this.imgCount--,Z0(this)}var Wu=null;function ju(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Wu=new Map,n.forEach(IM,t),Wu=null,sl.call(t))}function IM(t,n){if(!(n.state.loading&4)){var a=Wu.get(t);if(a)var r=a.get(null);else{a=new Map,Wu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var v=c[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}c=n.instance,v=c.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,c),a.set(v,c),this.count++,r=sl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:z,_currentValue2:z,_threadCount:0};function BM(t,n,a,r,c,f,v,E,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=So(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=So(0),this.hiddenUpdates=So(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function K0(t,n,a,r,c,f,v,E,O,j,nt,mt){return t=new BM(t,n,a,v,O,j,nt,mt,E),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),t.current=f,f.stateNode=t,n=Tf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Cf(f),t}function Q0(t){return t?(t=hr,t):hr}function J0(t,n,a,r,c,f){c=Q0(c),r.context===null?r.context=c:r.pendingContext=c,r=Xa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=qa(t,r,n),a!==null&&($n(a,t,n),zo(a,t,n))}function $0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function cd(t,n){$0(t,n),(t=t.alternate)&&$0(t,n)}function tv(t){if(t.tag===13||t.tag===31){var n=Ts(t,67108864);n!==null&&$n(n,t,67108864),cd(t,67108864)}}function ev(t){if(t.tag===13||t.tag===31){var n=ci();n=lt(n);var a=Ts(t,n);a!==null&&$n(a,t,n),cd(t,n)}}var Gr=!0;function FM(t,n,a,r){var c=Tt.T;Tt.T=null;var f=Wt.p;try{Wt.p=2,fd(t,n,a,r)}finally{Wt.p=f,Tt.T=c}}function HM(t,n,a,r){var c=Tt.T;Tt.T=null;var f=Wt.p;try{Wt.p=8,fd(t,n,a,r)}finally{Wt.p=f,Tt.T=c}}function fd(t,n,a,r){if(Gr){var c=hd(r);if(c===null)Yh(t,n,r,Zu,a),iv(t,r);else if(VM(c,t,n,a,r))r.stopPropagation();else if(iv(t,r),n&4&&-1<GM.indexOf(t)){for(;c!==null;){var f=_e(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=pi(f.pendingLanes);if(v!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var O=1<<31-On(v);E.entanglements[1]|=O,v&=~O}Ji(f),(Ie&6)===0&&(Ou=G()+500,Jo(0))}}break;case 31:case 13:E=Ts(f,2),E!==null&&$n(E,f,2),Iu(),cd(f,2)}if(f=hd(r),f===null&&Yh(t,n,r,Zu,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Yh(t,n,r,null,a)}}function hd(t){return t=Kc(t),dd(t)}var Zu=null;function dd(t){if(Zu=null,t=ze(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zu=t,null}function nv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rt()){case Ut:return 2;case kt:return 8;case Mt:case vt:return 32;case jt:return 268435456;default:return 32}default:return 32}}var pd=!1,is=null,as=null,ss=null,rl=new Map,ol=new Map,rs=[],GM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function iv(t,n){switch(t){case"focusin":case"focusout":is=null;break;case"dragenter":case"dragleave":as=null;break;case"mouseover":case"mouseout":ss=null;break;case"pointerover":case"pointerout":rl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=_e(n),n!==null&&tv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function VM(t,n,a,r,c){switch(n){case"focusin":return is=ll(is,t,n,a,r,c),!0;case"dragenter":return as=ll(as,t,n,a,r,c),!0;case"mouseover":return ss=ll(ss,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return rl.set(f,ll(rl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,ol.set(f,ll(ol.get(f)||null,t,n,a,r,c)),!0}return!1}function av(t){var n=ze(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,It(t.priority,function(){ev(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,It(t.priority,function(){ev(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=hd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Zc=r,a.target.dispatchEvent(r),Zc=null}else return n=_e(a),n!==null&&tv(n),t.blockedOn=a,!1;n.shift()}return!0}function sv(t,n,a){Ku(t)&&a.delete(n)}function kM(){pd=!1,is!==null&&Ku(is)&&(is=null),as!==null&&Ku(as)&&(as=null),ss!==null&&Ku(ss)&&(ss=null),rl.forEach(sv),ol.forEach(sv)}function Qu(t,n){t.blockedOn===n&&(t.blockedOn=null,pd||(pd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,kM)))}var Ju=null;function rv(t){Ju!==t&&(Ju=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ju===t&&(Ju=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(dd(r||a)===null)continue;break}var f=_e(a);f!==null&&(t.splice(n,3),n-=3,Zf(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Vr(t){function n(O){return Qu(O,t)}is!==null&&Qu(is,t),as!==null&&Qu(as,t),ss!==null&&Qu(ss,t),rl.forEach(n),ol.forEach(n);for(var a=0;a<rs.length;a++){var r=rs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<rs.length&&(a=rs[0],a.blockedOn===null);)av(a),a.blockedOn===null&&rs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],v=c[qt]||null;if(typeof f=="function")v||rv(a);else if(v){var E=null;if(f&&f.hasAttribute("formAction")){if(c=f,v=f[qt]||null)E=v.formAction;else if(dd(c)!==null)continue}else E=v.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),rv(a)}}}function ov(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return c=v})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function md(t){this._internalRoot=t}$u.prototype.render=md.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ci();J0(a,r,t,n,null,null)},$u.prototype.unmount=md.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;J0(t.current,2,null,t,null,null),Iu(),n[ne]=null}};function $u(t){this._internalRoot=t}$u.prototype.unstable_scheduleHydration=function(t){if(t){var n=bt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<rs.length&&n!==0&&n<rs[a].priority;a++);rs.splice(a,0,t),a===0&&av(t)}};var lv=e.version;if(lv!=="19.3.1")throw Error(s(527,lv,"19.3.1"));Wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var XM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tc.isDisabled&&tc.supportsFiber)try{Ee=tc.inject(XM),en=tc}catch{}}return cl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Qg,f=Jg,v=$g;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=K0(t,1,!1,null,null,a,r,null,c,f,v,ov),t[ne]=n.current,qh(t),new md(n)},cl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=Qg,v=Jg,E=$g,O=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=K0(t,1,!0,n,a??null,r,c,O,f,v,E,ov),n.context=Q0(null),a=n.current,r=ci(),r=lt(r),c=Xa(r),c.callback=null,qa(a,c,r),a=r,n.current.lanes=a,ys(n,a),Ji(n),t[ne]=n.current,qh(t),new $u(n)},cl.version="19.3.1",cl}var vv;function tE(){if(vv)return vd.exports;vv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=$M(),vd.exports}var eE=tE();const nE="modulepreload",iE=function(o){return"/office/"+o},xv={},aE=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let m=function(_){return Promise.all(_.map(g=>Promise.resolve(g).then(S=>({status:"fulfilled",value:S}),S=>({status:"rejected",reason:S}))))};var h=m;document.getElementsByTagName("link");const d=document.querySelector("meta[property=csp-nonce]"),p=d?.nonce||d?.getAttribute("nonce");l=m(i.map(_=>{if(_=iE(_),_ in xv)return;xv[_]=!0;const g=_.endsWith(".css"),S=g?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${_}"]${S}`))return;const M=document.createElement("link");if(M.rel=g?"stylesheet":nE,g||(M.as="script"),M.crossOrigin="",M.href=_,p&&M.setAttribute("nonce",p),document.head.appendChild(M),g)return new Promise((T,A)=>{M.addEventListener("load",T),M.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${_}`)))})}))}function u(d){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=d,window.dispatchEvent(p),!p.defaultPrevented)throw d}return l.then(d=>{for(const p of d||[])p.status==="rejected"&&u(p.reason);return e().catch(u)})},Sv=async o=>aE(()=>import("https://www.gstatic.com/firebasejs/12.1.0/firebase-"+o+".js"),[]);let sE;function Fc(){return sE??=(async()=>{const[o,e]=await Promise.all([Sv("app"),Sv("auth")]),i=o.getApps().length?o.getApp():o.initializeApp({apiKey:"AIzaSyD_UIZZiiwrKrNMQQAtmO3m4HjVw38VhoY",authDomain:"amit-mitrani-crm.firebaseapp.com",projectId:"amit-mitrani-crm",appId:"1:292775906846:web:d200c406baef12be15a80f"}),s=e.getAuth(i);return await e.setPersistence(s,e.browserLocalPersistence),{auth:s,sdk:e}})()}async function rE(){const{auth:o}=await Fc();if(!o.currentUser)throw Error("נדרשת התחברות");return o.currentUser.getIdToken()}async function oE(){const{auth:o,sdk:e}=await Fc(),i=new e.GoogleAuthProvider;i.setCustomParameters({login_hint:"amitmagician6@gmail.com",prompt:"select_account"});try{await e.signInWithPopup(o,i)}catch(s){const l=s.code;if(l==="auth/popup-blocked"||l==="auth/operation-not-supported-in-this-environment")await e.signInWithRedirect(o,i);else throw s}}async function yv(){const{auth:o,sdk:e}=await Fc();await e.signOut(o)}async function qn(o,e,i){const s=await rE(),l=await fetch("https://me-west1-amit-mitrani-crm.cloudfunctions.net/officeApi?route="+encodeURIComponent(e),{method:o,headers:{Authorization:"Bearer "+s,...i?{"Content-Type":"application/json"}:{}},body:i?JSON.stringify(i):void 0}),u=await l.json().catch(()=>({}));if(!l.ok)throw new Error(u.error??`HTTP ${l.status}`);const h=u.events;if(h)for(const d of h)window.dispatchEvent(new CustomEvent("office-event",{detail:d}));return u}const ms={office:()=>qn("GET","/api/office"),createAgent:o=>qn("POST","/api/agents",o),updateAgent:(o,e)=>qn("PUT",`/api/agents/${o}`,e),deleteAgent:o=>qn("DELETE",`/api/agents/${o}`),createProvider:o=>qn("POST","/api/providers",o),updateProvider:(o,e)=>qn("PUT",`/api/providers/${o}`,e),deleteProvider:o=>qn("DELETE",`/api/providers/${o}`),saveLayout:o=>qn("PUT","/api/layout",o),send:(o,e)=>qn("POST","/api/message",{text:o,target:e}),reset:o=>qn("POST","/api/reset",{agentId:o}),permission:(o,e)=>qn("POST","/api/permission",{callId:o,decision:e}),saveSettings:o=>qn("PUT","/api/settings",o),drawLook:(o,e)=>qn("POST",`/api/agents/${o}/look`,{description:e}),deleteLook:o=>qn("DELETE",`/api/agents/${o}/look`)};function lE(o){const[e,i]=oe.useState(!1),s=oe.useRef(o);return s.current=o,oe.useEffect(()=>{let l=!0;const u=p=>{l&&s.current(p.detail)};window.addEventListener("office-event",u);const h=()=>{ms.office().then(p=>{l&&(s.current({type:"office",office:p}),i(!0))}).catch(()=>{l&&i(!1)})};h(),qn("GET","/api/history").catch(()=>{});const d=()=>{document.visibilityState==="visible"&&h()};return document.addEventListener("visibilitychange",d),()=>{l=!1,window.removeEventListener("office-event",u),document.removeEventListener("visibilitychange",d)}},[]),e}function uE(o){return/insufficient_quota|credit_balance_exhausted|no credits remaining/i.test(o)?"אין יתרת קרדיטים בחשבון OpenAI. יש להוסיף קרדיטים בחשבון ה־API ואז לשלוח שוב את המשימה. המפתח שמור; אין צורך ליצור מפתח חדש.":/HTTP 401|invalid_api_key|incorrect api key/i.test(o)?"מפתח ה־AI אינו תקין או בוטל. עדכנו אותו בלשונית חיבור AI.":/model_not_found|does not have access to model/i.test(o)?"המודל שנבחר אינו זמין בחשבון. בדקו את שם המודל בלשונית חיבור AI.":/HTTP 429|rate_limit/i.test(o)?"מנוע ה־AI הגיע למגבלת בקשות זמנית. המתינו מעט ונסו שוב.":o}function Tx(o){return o.steps.filter(e=>e.kind==="text").map(e=>e.text).join("")}function Md(o,e){const i=o[o.length-1];return i?.kind==="text"?[...o.slice(0,-1),{...i,text:i.text+e}]:[...o,{kind:"text",text:e}]}function Mv(o,e,i){return o.map(s=>s.kind==="tool"&&s.callId===e?{...s,...i}:s)}function cE(o,e){return o.some(i=>i.agentId===e)?o:[...o,{agentId:e,task:"",from:null,steps:[],status:"working",tokens:0}]}function fE(o,e){return e.type==="run_start"?[...o.slice(-49),{id:e.runId,text:e.text,target:e.target,note:null,routing:!1,entries:[],done:!1}]:"runId"in e?o.map(i=>{if(i.id!==e.runId)return i;const s=(l,u)=>({...i,entries:cE(i.entries,l).map(h=>h.agentId===l?u(h):h)});switch(e.type){case"routing":return{...i,routing:!0};case"route":return{...i,routing:!1,note:e.note||null};case"agent_start":return{...i,entries:[...i.entries.filter(l=>l.agentId!==e.agentId),{agentId:e.agentId,task:e.task,from:e.from,steps:[],status:"working",tokens:0}]};case"delta":return s(e.agentId,l=>({...l,steps:Md(l.steps,e.text)}));case"tool_call":return s(e.agentId,l=>({...l,steps:l.steps.some(u=>u.kind==="tool"&&u.callId===e.callId)?l.steps:[...l.steps,{kind:"tool",callId:e.callId,name:e.name,summary:e.summary,state:"running"}]}));case"permission_request":return s(e.agentId,l=>({...l,steps:l.steps.some(u=>u.kind==="tool"&&u.callId===e.callId)?Mv(l.steps,e.callId,{state:"asking"}):[...l.steps,{kind:"tool",callId:e.callId,name:e.name,summary:e.summary,state:"asking"}]}));case"permission_resolved":return s(e.agentId,l=>({...l,steps:Mv(l.steps,e.callId,{state:e.decision==="deny"?"denied":"running"})}));case"tool_result":return s(e.agentId,l=>({...l,steps:l.steps.map(u=>u.kind==="tool"&&u.callId===e.callId?{...u,state:u.state==="denied"?"denied":e.ok?"ok":"error",output:e.output}:u)}));case"agent_done":return s(e.agentId,l=>({...l,status:"done",tokens:e.tokens,steps:Tx(l)||!e.text?l.steps:Md(l.steps,e.text)}));case"agent_error":return s(e.agentId,l=>({...l,status:"error",steps:Md(l.steps,`
⚠ ${uE(e.error)}`)}));case"run_done":return{...i,done:!0,routing:!1,entries:i.entries.map(l=>l.status==="working"?{...l,status:"done"}:l)};default:return i}}):o}function hE(o,e){const i=[],s=/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g;let l=0,u,h=0;for(;u=s.exec(o);){u.index>l&&i.push(o.slice(l,u.index));const d=u[0];d.startsWith("`")?i.push(X.jsx("code",{children:d.slice(1,-1)},`${e}-${h++}`)):i.push(X.jsx("strong",{children:d.slice(2,-2)},`${e}-${h++}`)),l=u.index+d.length}return l<o.length&&i.push(o.slice(l)),i}function dE({text:o}){const e=o.split(/```[^\n]*\n?/);return X.jsx("div",{className:"md",children:e.map((i,s)=>{if(s%2===1)return X.jsx("pre",{children:i.replace(/\n$/,"")},s);const l=i.trim();return l?l.split(/\n{2,}/).map((u,h)=>X.jsx("p",{children:u.split(`
`).map((d,p,m)=>X.jsxs("span",{children:[hE(d.replace(/^#{1,6}\s+/,"").replace(/^\s*[*-]\s+/,"• "),`${s}-${h}-${p}`),p<m.length-1&&X.jsx("br",{})]},p))},`${s}-${h}`)):null})})}function pE({office:o,runs:e,target:i,setTarget:s,onSend:l,busy:u}){const[h,d]=oe.useState(!1),[p,m]=oe.useState(""),[_,g]=oe.useState(null),S=oe.useRef(null),M=new Map(o.agents.map(y=>[y.id,y])),T=o.agents.find(y=>y.lead);oe.useEffect(()=>{const y=S.current;y&&(y.scrollTop=y.scrollHeight)},[e]);const A=async()=>{const y=p.trim();if(!(!y||h)){d(!0),g(null);try{await l(y),m("")}catch(x){g(x.message)}finally{d(!1)}}};return X.jsxs("section",{className:"panel chat",children:[X.jsxs("header",{className:"panel-head",children:[X.jsx("span",{children:"💬 שיחה עם הצוות"}),X.jsxs("small",{children:[e.length," משימות"]})]}),X.jsxs("div",{className:"log",ref:S,children:[!e.length&&X.jsx("div",{className:"empty",children:"כתבו למנהל או לחצו על דמות. לכל עובד תפקיד והנחיות המבוססים על העסק שלכם."}),e.map(y=>X.jsxs("div",{className:"run",children:[X.jsxs("div",{className:"msg user",children:[X.jsxs("span",{className:"who",children:["אתה ",y.target?`→ ${M.get(y.target)?.name??"?"}`:"→ הצוות"]}),X.jsx("p",{children:y.text})]}),y.routing&&!y.note&&T&&X.jsxs("div",{className:"route",children:[X.jsx("span",{style:{color:T.appearance.shirt},children:T.name})," מחלק את המשימה לצוות…"]}),y.note&&X.jsxs("div",{className:"route",children:[X.jsx("span",{style:{color:T?.appearance.shirt},children:T?.name}),": ",y.note]}),y.entries.map(x=>{const N=M.get(x.agentId);return X.jsxs("div",{className:`msg agent ${x.status}`,style:{"--c":N?.appearance.shirt??"#999"},children:[X.jsxs("span",{className:"who",children:[N?.name??"?"," ",X.jsx("em",{children:N?.role}),x.status==="working"&&X.jsx("i",{className:"pulse"}),x.status==="done"&&X.jsxs("small",{children:[x.tokens," tok"]})]}),x.from&&X.jsxs("div",{className:"task",children:["📄 ",x.task]}),x.steps.map((P,C)=>X.jsx(gE,{step:P},C)),!Tx(x)&&!x.steps.length&&X.jsx("p",{children:x.status==="working"?"…":""})]},x.agentId)})]},y.id))]}),X.jsxs("div",{className:"composer",children:[X.jsxs("div",{className:"targets",children:[X.jsx("button",{className:i?"":"on",onClick:()=>s(null),children:"👥 כל הצוות"}),o.agents.map(y=>X.jsx("button",{className:i===y.id?"on":"",style:{"--c":y.appearance.shirt},onClick:()=>s(y.id),children:y.name},y.id))]}),X.jsxs("div",{className:"input-row",children:[X.jsx("textarea",{value:p,placeholder:i?"הודעה ישירה אל "+M.get(i)?.name:"מה נרצה לקדם היום? המנהל יחלק את העבודה.",onChange:y=>m(y.target.value),onKeyDown:y=>{y.key==="Enter"&&!y.shiftKey&&(y.preventDefault(),A())},rows:2}),X.jsx("button",{className:"send",disabled:!p.trim()||h||u,onClick:()=>{A()},children:u?"…":"שליחה"})]}),_&&X.jsx("div",{className:"error",children:_})]})]})}const mE={running:"⏳",asking:"🔐",ok:"✓",error:"✕",denied:"⛔"};function gE({step:o}){return o.kind==="text"?o.text.trim()?X.jsx(dE,{text:o.text}):null:X.jsxs("details",{className:`tool ${o.state}`,children:[X.jsxs("summary",{children:[X.jsx("span",{className:"tool-icon",children:mE[o.state]}),X.jsx("code",{children:o.name})," ",X.jsx("span",{className:"tool-sum",children:o.summary}),o.state==="asking"&&X.jsx("em",{children:" ממתין לאישור שלך"}),o.state==="denied"&&X.jsx("em",{children:" נדחה"})]}),o.output&&X.jsx("pre",{children:o.output})]})}const Ev={list_dir:"Mirar una carpeta",read_file:"Leer un archivo",search:"Buscar en archivos",write_file:"Escribir un archivo",edit_file:"Editar un archivo",run_command:"Correr un comando"};function _E(o){const e=o.args;return o.name==="run_command"?`$ ${String(e.command??"")}${e.cwd?`
(en ${String(e.cwd)})`:""}`:o.name==="write_file"?`${String(e.path??"")}

${String(e.content??"").slice(0,1200)}`:o.name==="edit_file"?`${String(e.path??"")}

- ${String(e.old_string??"").slice(0,500)}
+ ${String(e.new_string??"").slice(0,500)}`:JSON.stringify(e,null,2)}function vE({office:o,request:e,queued:i,onDecide:s}){const l=o.agents.find(u=>u.id===e.agentId);return oe.useEffect(()=>{const u=h=>{h.key==="Escape"&&s("deny")};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[s]),X.jsx("div",{className:"modal-back",role:"dialog","aria-modal":"true","aria-labelledby":"perm-title",children:X.jsxs("div",{className:"modal",style:{"--c":l?.appearance.shirt??"#9b7bf2"},children:[X.jsxs("div",{className:"modal-head",children:[X.jsx("span",{className:"lock",children:"🔐"}),X.jsxs("div",{children:[X.jsxs("h3",{id:"perm-title",children:[l?.name??"Alguien"," quiere: ",Ev[e.name]]}),X.jsx("small",{children:e.summary})]})]}),X.jsx("pre",{className:"modal-detail",children:_E(e)}),X.jsxs("p",{className:"modal-note",children:["Se ejecuta en tu PC con tus permisos. Carpeta de trabajo: ",X.jsx("code",{children:o.settings?.workspace??"~"}),i>0&&X.jsxs(X.Fragment,{children:[" · ",i," pedido(s) más en espera"]})]}),X.jsxs("div",{className:"modal-actions",children:[X.jsx("button",{className:"ghost danger",onClick:()=>s("deny"),children:"Denegar"}),X.jsx("span",{className:"spacer"}),X.jsxs("button",{className:"ghost",onClick:()=>s("always"),title:`No volver a preguntar por "${Ev[e.name]}" a ${l?.name} hasta reiniciar`,children:["Siempre para ",l?.name]}),X.jsx("button",{autoFocus:!0,onClick:()=>s("allow"),children:"Permitir"})]})]})})}function xE({office:o}){const e=o.providers.find(_=>_.id==="openai"),[i,s]=oe.useState(""),[l,u]=oe.useState(o.agents.find(_=>_.providerId==="openai")?.model||""),[h,d]=oe.useState(!1),[p,m]=oe.useState("");return X.jsxs("div",{className:"editor",dir:"rtl",children:[X.jsx("div",{className:"editor-head",children:X.jsxs("div",{children:[X.jsx("h2",{children:"חיבור מנוע AI לצוות"}),X.jsx("p",{children:"המשרד כבר פרטי ומאובטח. כדי שהעובדים יכתבו, יתכננו ויחלקו משימות, מחברים מנוע לחשבון שלך."})]})}),X.jsxs("article",{className:"provider",children:[X.jsx("h3",{children:"OpenAI"}),X.jsx("p",{children:"המפתח נשמר בצד השרת ואינו מוחזר לדפדפן. שימוש במנוע עשוי להיות מחויב בחשבון ה־API שלך."}),X.jsxs("label",{children:["מפתח API",X.jsx("input",{type:"password",autoComplete:"off",value:i,onChange:_=>s(_.target.value),placeholder:e?.hasKey?"מפתח כבר שמור. השאר ריק כדי לשמור עליו.":"הדבק מפתח מהחשבון שלך"})]}),X.jsxs("label",{children:["שם המודל",X.jsx("input",{dir:"ltr",value:l,onChange:_=>u(_.target.value),placeholder:"שם המודל הזמין בחשבון ה־API שלך"})]}),X.jsx("button",{disabled:h||!l.trim()||!i.trim()&&!e?.hasKey,onClick:()=>{d(!0),m(""),(async()=>{if(!e)throw Error("המנוע אינו מוגדר");await ms.updateProvider(e.id,{kind:"openai",baseUrl:"https://api.openai.com/v1",...i.trim()?{apiKey:i.trim()}:{}});for(const _ of o.agents)await ms.updateAgent(_.id,{providerId:e.id,model:l.trim(),tools:!1});s(""),m("ההגדרות נשמרו לכל הצוות. שלחו משימה מהמשרד לבדיקת המנוע; נדרשת יתרת קרדיטים בחשבון ה־API.")})().catch(_=>m(_.message)).finally(()=>d(!1))},children:h?"שומר…":"חיבור לצוות"}),X.jsx("p",{role:"status",children:p})]}),X.jsxs("article",{className:"provider",children:[X.jsx("h3",{children:"קרדיטים ובדיקת המנוע"}),X.jsx("p",{children:"שמירת מפתח אינה בדיקת יתרה. אם מופיעה הודעת חוסר קרדיטים, פתחו את חשבון OpenAI והוסיפו קרדיטים; אין צורך להחליף את המפתח."}),X.jsx("a",{href:"https://platform.openai.com/settings/organization/billing/overview",target:"_blank",rel:"noreferrer",children:"פתיחת חיוב OpenAI"})]}),X.jsxs("article",{className:"provider",children:[X.jsx("h3",{children:"סושיאל ועבודה ברקע"}),X.jsx("p",{children:"Facebook, Instagram, TikTok ו־YouTube אומתו כמחוברים ל־Metricool. פרסום ונתונים מתוך המשרד עצמו עדיין אינם פעילים. אין כרגע סנכרון אוטומטי עם ChatGPT או קודקס, ואין משימות מתוזמנות ברקע."})]})]})}function SE(o){const e=o.replace("#",""),i=parseInt(e.length===3?e.split("").map(s=>s+s).join(""):e,16);return[i>>16&255,i>>8&255,i&255]}function Oe(o,e){const[i,s,l]=SE(o),u=h=>Math.max(0,Math.min(255,Math.round(e<0?h*(1+e):h+(255-h)*e)));return`#${[u(i),u(s),u(l)].map(h=>h.toString(16).padStart(2,"0")).join("")}`}const so=26,tr=38;class kr{constructor(e=!1){this.flip=e}flip;px=Array.from({length:tr},()=>Array(so).fill(null));set(e,i,s){const l=this.flip?so-1-(e+1):e+1,u=i+1;u>=0&&u<tr&&l>=0&&l<so&&(this.px[u][l]=s)}rect(e,i,s,l,u){for(let h=i;h<i+l;h++)for(let d=e;d<e+s;d++)this.set(d,h,u)}row(e,i,s,l){for(let u=i;u<=s;u++)this.set(u,e,l)}outline(){const e=this.px.map(i=>i.slice());for(let i=0;i<tr;i++)for(let s=0;s<so;s++){if(e[i][s])continue;const l=e[i+1]?.[s]??e[i]?.[s-1]??e[i]?.[s+1]??e[i-1]?.[s];l&&(this.px[i][s]=Oe(l,-.62))}}}const _t=2;function zc(o,e,i=5,s=14,l=14){for(let u=0;u<l;u++){const h=u===0?3:u===1?1:u===l-1?2:u===l-2?1:0;o.row(_t+u,i+h,i+s-1-h,e)}}function yE(o,e,i){const s=e.skin,l=Oe(s,-.16);zc(o,s),o.rect(16,_t+5,2,8,l),o.row(_t+13,8,15,l),o.set(4,_t+8,s),o.set(4,_t+9,l),o.set(19,_t+8,l),o.set(19,_t+9,l);const u="#2a1d2e";i?(o.row(_t+9,7,9,Oe(s,-.45)),o.row(_t+9,14,16,Oe(s,-.45))):(o.rect(8,_t+7,2,3,u),o.rect(14,_t+7,2,3,u),o.set(9,_t+7,"#ffffff"),o.set(15,_t+7,"#ffffff"),o.set(8,_t+9,"#4b3a5c"),o.set(14,_t+9,"#4b3a5c"));const h="#ef8f86";o.set(7,_t+10,h),o.set(16,_t+10,h),o.row(_t+11,11,12,Oe(s,-.4))}function ME(o,e){const i=e.hair,s=Oe(i,-.28),l=Oe(i,.28),u=h=>{for(let d=0;d<h;d++){const p=d===0?3:d===1?1:0;o.row(_t+d,5+p,18-p,i)}o.row(_t+1,8,11,l),o.set(7,_t+2,l),o.row(_t+h-1,15,18,s)};switch(e.hairStyle){case"bald":o.row(_t+1,8,10,Oe(e.skin,.25));return;case"cap":{u(5),o.row(_t+5,4,19,s),o.row(_t+6,3,13,Oe(i,-.4)),o.set(11,_t+2,"#ffffff"),o.set(12,_t+2,"#ffffff"),o.rect(5,_t+7,1,2,Oe(e.skin,-.5));return}case"long":u(5),o.rect(4,_t+3,2,15,i),o.rect(18,_t+3,2,15,s),o.rect(3,_t+8,1,9,s),o.rect(20,_t+8,1,9,s);for(let h=6;h<=17;h+=3)o.set(h,_t+5,i);return;case"bun":o.rect(9,_t-2,6,3,i),o.row(_t-2,10,11,l),u(4),o.rect(5,_t+4,1,4,i),o.rect(18,_t+4,1,4,s);return;case"curly":{for(let h=-1;h<6;h++)o.row(_t+h,4,19,i);for(let h=4;h<=19;h++)h%3!==0&&o.set(h,_t-2,i),h%3===1&&o.set(h,_t+6,s);for(let h=0;h<8;h++)o.set(h%2?3:4,_t+h,i),o.set(h%2?20:19,_t+h,s);for(const[h,d]of[[6,0],[9,-1],[12,1],[15,0],[7,3],[11,3],[17,2]])o.set(h,_t+d,l),o.set(h+1,_t+d+1,s);o.rect(4,_t+6,1,3,i),o.rect(19,_t+6,1,3,s);return}default:u(5),o.set(6,_t+5,i),o.set(9,_t+5,i),o.set(10,_t+5,i),o.set(14,_t+5,s),o.rect(5,_t+5,1,3,i),o.rect(18,_t+5,1,3,s)}}function Tv(o,e){const i=e.hair,s=Oe(i,-.28),l=Oe(i,.25);if(e.hairStyle==="bald"){zc(o,e.skin),o.rect(15,_t+3,3,10,Oe(e.skin,-.16)),o.row(_t+2,8,10,Oe(e.skin,.25));return}if(zc(o,i),o.rect(15,_t+4,3,9,s),o.row(_t+12,7,16,s),o.row(_t+2,8,11,l),o.set(7,_t+3,l),o.rect(10,_t+13,4,1,Oe(e.skin,-.2)),e.hairStyle==="long"&&(o.rect(5,_t+12,14,6,i),o.rect(15,_t+12,4,6,s)),e.hairStyle==="bun"&&(o.rect(9,_t-2,6,4,s),o.row(_t-2,10,12,i)),e.hairStyle==="curly"){for(let u=-1;u<13;u++)o.row(_t+u,4,19,u>8?s:i);for(let u=-1;u<13;u++)o.set(u%2?3:4,_t+u,i),o.set(u%2?20:19,_t+u,s);for(let u=4;u<=19;u++)u%3!==0&&o.set(u,_t-2,i);for(const[u,h]of[[6,1],[10,0],[14,2],[8,5],[12,6],[16,5],[7,9],[13,10]])o.set(u,_t+h,l),o.set(u+1,_t+h+1,s)}e.hairStyle==="cap"&&(o.rect(5,_t,14,6,Oe(i,.08)),o.row(_t+5,5,18,s),o.rect(10,_t+4,4,1,Oe(i,-.45)))}function EE(o,e,i){const s=e.skin;zc(o,s,6,13),o.set(5,_t+9,s),o.set(5,_t+10,Oe(s,-.16));const l=e.hair,u=Oe(l,-.28);if(e.hairStyle!=="bald"){for(let h=0;h<5;h++)o.row(_t+h,6+(h===0?3:h===1?1:0),18-(h===0?2:0),l);o.rect(12,_t+4,7,8,l),o.rect(16,_t+6,3,6,u),o.row(_t+1,9,12,Oe(l,.28)),e.hairStyle==="long"&&o.rect(13,_t+11,6,7,u),e.hairStyle==="bun"&&o.rect(16,_t-1,4,4,u),e.hairStyle==="curly"&&(o.rect(9,_t-1,11,6,l),o.rect(14,_t+4,6,9,u)),e.hairStyle==="cap"&&o.row(_t+5,3,11,Oe(l,-.4))}o.rect(13,_t+8,2,3,s),o.set(13,_t+9,Oe(s,-.3)),i?o.row(_t+9,8,9,Oe(s,-.45)):(o.rect(8,_t+7,2,3,"#2a1d2e"),o.set(8,_t+7,"#ffffff")),o.set(9,_t+11,"#ef8f86")}function bv(o,e,i){if(e.accessory==="headphones"){const s="#2a2735",l="#e0564d";i==="side"?(o.row(_t-1,8,16,s),o.rect(13,_t+6,3,4,l),o.set(14,_t+7,Oe(l,.3))):(o.row(_t-1,7,16,s),o.set(5,_t,s),o.set(18,_t,s),o.rect(3,_t+7,2,4,l),o.rect(19,_t+7,2,4,l))}if(e.accessory==="glasses"&&i!=="back"){const s="#2a1d2e";if(i==="side"){o.row(_t+6,7,10,s),o.set(7,_t+7,s),o.set(10,_t+7,s),o.row(_t+10,7,10,s),o.row(_t+7,11,13,s);return}for(const l of[7,13])o.row(_t+6,l,l+3,s),o.row(_t+10,l,l+3,s),o.set(l,_t+7,s),o.set(l,_t+8,s),o.set(l,_t+9,s),o.set(l+3,_t+7,s),o.set(l+3,_t+8,s),o.set(l+3,_t+9,s);o.row(_t+7,11,12,s);for(const l of[8,9,14,15])o.set(l,_t+7,"#d8ecff")}}const Rn=_t+14;function Av(o,e,i,s,l){const u=e.shirt,h=Oe(u,-.22),d=Oe(u,.2),p=e.skin;if(i==="side"){o.rect(9,Rn,7,8,u),o.rect(14,Rn,2,8,h),o.row(Rn,9,13,d),o.rect(11,Rn+1+s,3,6,h),o.rect(11,Rn+7+s,3,1,p);return}o.rect(7,Rn,10,8,u),o.rect(15,Rn,2,8,h),o.rect(7,Rn,1,7,d),o.row(Rn+7,7,16,h),i==="front"?(o.row(Rn,10,13,Oe(p,-.12)),o.set(10,Rn+1,d),o.set(13,Rn+1,d)):o.rect(11,Rn+1,2,6,h),o.rect(5,Rn+1+s,2,6,h),o.rect(5,Rn+7+s,2,1,p),o.rect(17,Rn+1+l,2,6,Oe(u,-.32)),o.rect(17,Rn+7+l,2,1,Oe(p,-.12))}function TE(o,e,i,s){const l=e.pants,u=Oe(l,-.25),h="#3a2a33",d=Rn+8;if(i==="side"){const _=s===1?2:s===3?-2:0;o.rect(10+_,d,3,5,l),o.rect(12-_,d,3,5,u),o.rect(9+_,d+5,4,2,h),o.rect(11-_,d+5,4,2,Oe(h,-.2));return}const p=s===1?1:0,m=s===3?1:0;o.rect(8,d,4,5-p,l),o.rect(12,d,4,5-m,u),o.rect(7,d+5-p,5,2,h),o.rect(12,d+5-m,5,2,Oe(h,-.2))}function ec(o,e,i){for(let s=0;s<tr;s++){const l=s+i;if(!(l<0||l>=tr))for(let u=0;u<so;u++)e.px[s][u]&&(o.px[l][u]=e.px[s][u])}}function bE(o,e){if(e.kind==="sit"){const _=new kr,g=new kr;Tv(g,o),bv(g,o,"back");const S=new kr,M=e.typing;return Av(S,o,"back",M===1?-1:0,M===2?-1:0),ec(_,S,0),ec(_,g,M===2?1:0),_.outline(),_.px}const i=e.dir,s=i==="up"?"back":i==="down"?"front":"side",l=i==="right",u=new kr(l),h=e.step===1||e.step===3?-1:0,d=new kr(l);TE(d,o,s,e.step);const p=new kr(l),m=e.step===1?1:e.step===3?-1:0;return Av(p,o,s,m,-m),s==="front"?(yE(p,o,!!e.blink),ME(p,o)):s==="back"?Tv(p,o):EE(p,o,!!e.blink),bv(p,o,s),ec(u,d,0),ec(u,p,h),u.outline(),u.px}const nc=new Map;function AE(o,e){const i=JSON.stringify([o.skin,o.hair,o.hairStyle,o.shirt,o.pants,o.accessory,e]),s=nc.get(i);if(s)return s;const l=document.createElement("canvas");l.width=so,l.height=tr;const u=l.getContext("2d");return bE(o,e).forEach((h,d)=>h.forEach((p,m)=>{p&&(u.fillStyle=p,u.fillRect(m,d,1,1))})),nc.size>2e3&&nc.clear(),nc.set(i,l),l}const fl=new Map,RE=41,CE=72;function wE(o,e,i,s){return s<128?!0:o>120&&i>120&&Math.min(o,i)-e>85}function DE(o,e=3,i=3,s=8){const l=[];let u=-1;o.forEach((p,m)=>{p>=i&&u<0&&(u=m),p<i&&u>=0&&(l.push([u,m-1]),u=-1)}),u>=0&&l.push([u,o.length-1]);const h=[];for(const p of l){const m=h[h.length-1];m&&p[0]-m[1]<=s?m[1]=p[1]:h.push([p[0],p[1]])}const d=[...h].sort((p,m)=>m[1]-m[0]-(p[1]-p[0])).slice(0,e);if(d.length<e){const p=o.length/e;return Array.from({length:e},(m,_)=>[Math.round(_*p),Math.round((_+1)*p)-1])}return d.sort((p,m)=>p[0]-m[0])}function UE(o){const e=o.naturalWidth,i=o.naturalHeight,s=document.createElement("canvas");s.width=e,s.height=i;const l=s.getContext("2d",{willReadFrequently:!0});l.drawImage(o,0,0);const u=l.getImageData(0,0,e,i).data,h=new Uint8Array(e*i),d=new Array(e).fill(0);for(let M=0;M<i;M++)for(let T=0;T<e;T++){const A=(M*e+T)*4;wE(u[A],u[A+1],u[A+2],u[A+3])||(h[M*e+T]=1,d[T]++)}const m=DE(d).map(([M,T])=>{let A=i,y=0;for(let x=0;x<i;x++)for(let N=M;N<=T;N++)h[x*e+N]&&(x<A&&(A=x),x>y&&(y=x));return{x0:M,x1:T,y0:Math.min(A,y),y1:y}}),_=Math.max(...m.map(M=>M.y1-M.y0+1)),g=CE/_,S=m.map(M=>{const T=M.x1-M.x0+1,A=M.y1-M.y0+1,y=document.createElement("canvas");y.width=T,y.height=A;const x=y.getContext("2d"),N=x.createImageData(T,A);for(let V=0;V<A;V++)for(let D=0;D<T;D++){const w=M.x0+D,k=M.y0+V,at=(k*e+w)*4,ct=(V*T+D)*4;if(!h[k*e+w])continue;let gt=u[at],ut=u[at+1],Y=u[at+2];Math.min(gt,Y)-ut>35&&(gt=Math.round(gt*.35),ut=Math.round(ut*.35),Y=Math.round(Y*.35)),N.data[ct]=gt,N.data[ct+1]=ut,N.data[ct+2]=Y,N.data[ct+3]=255}x.putImageData(N,0,0);const P=Math.max(1,Math.round(T*g)),C=Math.max(1,Math.round(A*g)),I=document.createElement("canvas");I.width=P,I.height=C;const F=I.getContext("2d",{willReadFrequently:!0});F.imageSmoothingEnabled=!0,F.imageSmoothingQuality="high",F.drawImage(y,0,0,P,C);const L=F.getImageData(0,0,P,C);for(let V=0;V<L.data.length;V+=4)if(L.data[V+3]<110)L.data[V+3]=0;else{const D=L.data[V+3]/255;L.data[V]=Math.min(255,L.data[V]/D),L.data[V+1]=Math.min(255,L.data[V+1]/D),L.data[V+2]=Math.min(255,L.data[V+2]/D),L.data[V+3]=255}return F.putImageData(L,0,0),I});return{front:S[0],walk:S[1],back:S[2]}}function NE(o){let e=fl.get(o);if(e)return e;e={status:"loading"},fl.set(o,e);const i=new Image;return i.onload=()=>{try{fl.set(o,{status:"ready",frames:UE(i)})}catch{fl.set(o,{status:"error"})}},i.onerror=()=>fl.set(o,{status:"error"}),i.src=o,e}function bx(o,e){const i=o.look?NE(o.look.src):null;if(i?.status==="ready"){const l=i.frames;let u=l.front,h=!1,d=0,p="front";if(e.kind==="sit")u=l.back,p="back",d=e.typing===2?.6:0;else if(e.dir==="up")u=l.back,p="back",d=e.step===1||e.step===3?-.8:0;else{const _=e.step===1||e.step===3;u=_?l.walk:l.front,p=_?"walk":"front",h=e.dir==="left"||e.dir==="down"&&e.step===3,d=_?-.8:0}const m=RE;return{canvas:u,key:`${o.look.src}#${p}`,w:m*u.width/u.height,h:m,shoulder:.56,flip:h,bob:d}}const s=AE(o.appearance,e);return{canvas:s,key:JSON.stringify([o.appearance,e]),w:s.width,h:tr,shoulder:.58,flip:!1,bob:0}}const ic=30,ac=44;function LE({agent:o,scale:e=4,walk:i=!0}){const s=oe.useRef(null);return oe.useEffect(()=>{let l=0;const u=()=>{const d=s.current?.getContext("2d");if(!d)return;d.imageSmoothingEnabled=!1,d.clearRect(0,0,ic*e,ac*e);const p=i?l%4:0,m=bx(o,{kind:"stand",dir:"down",step:p,blink:l%12===0}),_=Math.min((ac-2)/m.h,(ic-2)/m.w)*e,g=m.w*_,S=m.h*_,M=(ic*e-g)/2,T=ac*e-S-e+m.bob*_;d.save(),m.flip?(d.translate(M+g,0),d.scale(-1,1),d.drawImage(m.canvas,0,T,g,S)):d.drawImage(m.canvas,M,T,g,S),d.restore(),l++};u();const h=setInterval(u,170);return()=>clearInterval(h)},[o,e,i]),X.jsx("canvas",{ref:s,width:ic*e,height:ac*e,className:"sprite-preview"})}function OE({agent:o,office:e}){const[i,s]=oe.useState(o),[l,u]=oe.useState(""),[h,d]=oe.useState(!1);return oe.useEffect(()=>s(o),[o]),X.jsxs("article",{className:"provider",children:[X.jsxs("div",{className:"row2",children:[X.jsxs("div",{children:[X.jsxs("h3",{children:[o.lead?"★ ":"",o.name]}),X.jsx("p",{children:o.role})]}),X.jsx(LE,{agent:o})]}),X.jsxs("label",{children:["שם",X.jsx("input",{value:i.name,onChange:p=>s({...i,name:p.target.value})})]}),X.jsxs("label",{children:["תפקיד",X.jsx("input",{value:i.role,onChange:p=>s({...i,role:p.target.value})})]}),X.jsxs("details",{children:[X.jsx("summary",{children:"הנחיות וידע לעובד"}),X.jsx("textarea",{rows:10,value:i.prompt,onChange:p=>s({...i,prompt:p.target.value})})]}),X.jsxs("label",{children:["מנוע",X.jsx("select",{value:i.providerId,onChange:p=>s({...i,providerId:p.target.value}),children:e.providers.map(p=>X.jsx("option",{value:p.id,children:p.name},p.id))})]}),X.jsxs("label",{children:["מודל",X.jsx("input",{value:i.model,onChange:p=>s({...i,model:p.target.value})})]}),X.jsx("button",{disabled:h||JSON.stringify(i)===JSON.stringify(o),onClick:()=>{d(!0),ms.updateAgent(o.id,{...i,tools:!1}).then(()=>u("נשמר")).catch(p=>u(p.message)).finally(()=>d(!1))},children:h?"שומר…":"שמירת עובד"}),X.jsx("span",{role:"status",children:l})]})}function PE({office:o}){const[e,i]=oe.useState(!1),[s,l]=oe.useState(""),[u,h]=oe.useState(""),[d,p]=oe.useState(""),[m,_]=oe.useState(!1),[g,S]=oe.useState("");return X.jsxs("div",{className:"editor",dir:"rtl",children:[X.jsxs("div",{className:"editor-head",children:[X.jsxs("div",{children:[X.jsx("h2",{children:"הצוות של עמית"}),X.jsx("p",{children:"לכל עובד תפקיד וידע מהעסק. רק חשבון המנהל יכול לראות או לערוך אותם."})]}),X.jsx("button",{disabled:o.agents.length>=12,onClick:()=>i(M=>!M),children:e?"סגירת הטופס":"הוספת עובד"})]}),e&&X.jsxs("article",{className:"provider",children:[X.jsx("h3",{children:"עובד חדש בצוות"}),X.jsxs("label",{children:["שם",X.jsx("input",{maxLength:60,value:s,onChange:M=>l(M.target.value)})]}),X.jsxs("label",{children:["תפקיד",X.jsx("input",{maxLength:120,value:u,onChange:M=>h(M.target.value)})]}),X.jsxs("label",{children:["תחומי אחריות והנחיות",X.jsx("textarea",{rows:6,maxLength:18e3,value:d,onChange:M=>p(M.target.value)})]}),X.jsx("p",{children:"העובד יקבל את מנוע ה־AI של מנהל הצוות. אפשר לערוך את ההגדרות אחרי ההוספה. עד 12 עובדים."}),X.jsx("button",{disabled:m||!s.trim()||!u.trim()||!d.trim(),onClick:()=>{_(!0),S(""),ms.createAgent({name:s.trim(),role:u.trim(),prompt:d.trim(),tools:!1}).then(()=>{i(!1),l(""),h(""),p("")}).catch(M=>S(M.message)).finally(()=>_(!1))},children:m?"מוסיף…":"הוספה לצוות"}),X.jsx("p",{role:"status",children:g})]}),X.jsx("div",{className:"cards",children:o.agents.map(M=>X.jsx(OE,{agent:M,office:o},M.id))})]})}const zE=150,IE=.95,BE=12.4;class FE{chars=new Map;layout=null;effects=[];boardText="";boardTitle="";now=0;setOffice(e){const i=!this.layout;this.layout=e.layout;const s=new Set;for(const l of e.agents){s.add(l.id);const u=this.seatOf(l),h=this.chars.get(l.id);if(!h){const p=i?u:e.layout.entry,m={id:l.id,agent:l,x:p.x,y:p.y,dir:"up",seated:i,path:[],actions:[],waitLeft:0,t:Math.random()*10,blinkAt:2+Math.random()*4,working:!1,thinking:!1,bubble:i?null:"¡Hola! 👋",bubbleUntil:this.now+3,gone:!1};this.chars.set(l.id,m),i||m.actions.push({kind:"walk",to:u},{kind:"sit"});continue}const d=h.agent.seat;h.agent=l,h.gone=!1,d!==l.seat&&this.sendHome(h)}for(const l of this.chars.values())s.has(l.id)||l.gone||(l.gone=!0,l.actions=[{kind:"say",text:"¡Chau!",ms:1200},{kind:"walk",to:e.layout.entry},{kind:"vanish"}],this.stand(l))}seatOf(e){const i=this.layout.seats;return i[Math.max(0,Math.min(i.length-1,e.seat))]??this.layout.entry}scaleAt(e){const i=this.layout?.height??940;return(3.3+e/i*1.9)*(i/940)}lanes(){const e=this.layout.seats,i=[];for(const h of[...e].sort((d,p)=>d.y-p.y))i.some(d=>Math.abs(d-h.y)<70)||i.push(h.y);const s=i.map(h=>h+21*this.scaleAt(h)),l=[];for(const h of[...e].sort((d,p)=>d.x-p.x))l.some(d=>Math.abs(d-h.x)<90)||l.push(h.x);const u=[];for(let h=0;h<l.length-1;h++)u.push((l[h]+l[h+1])/2);return l.length&&(u.push(Math.max(40,l[0]-190)),u.push(Math.min(this.layout.width-40,l[l.length-1]+190))),{hLanes:s,vLanes:u}}route(e,i){const{hLanes:s,vLanes:l}=this.lanes();if(!s.length)return[i];const u=m=>s.reduce((_,g)=>Math.abs(g-m)<Math.abs(_-m)?g:_,s[0]),h=u(e.y),d=u(i.y),p=[{x:e.x,y:h}];if(Math.abs(h-d)>1){const m=l.reduce((_,g)=>Math.abs(g-i.x)+Math.abs(g-e.x)<Math.abs(_-i.x)+Math.abs(_-e.x)?g:_,l[0]);p.push({x:m,y:h},{x:m,y:d})}return p.push({x:i.x,y:d},i),p}stand(e){e.seated&&(e.seated=!1,e.y+=4*this.scaleAt(e.y))}sendHome(e){e.actions.push({kind:"walk",to:this.seatOf(e.agent)},{kind:"sit"})}say(e,i,s=4){const l=this.chars.get(e);l&&(l.bubble=i,l.bubbleUntil=this.now+s)}handle(e){switch(e.type){case"run_start":this.boardTitle=e.target?`→ ${this.chars.get(e.target)?.agent.name??""}`:"TAREA",this.boardText=e.text;break;case"routing":{const i=this.chars.get(e.leadId);i&&(i.thinking=!0);break}case"route":{const i=this.chars.get(e.leadId);if(!i||(i.thinking=!1,e.note&&this.say(i.id,e.note,5),!e.assignments.length))break;for(const s of e.assignments){const l=this.chars.get(s.agentId);if(!l)continue;const u=this.seatOf(l.agent),h=this.scaleAt(u.y);i.actions.push({kind:"walk",to:{x:u.x+15*h,y:u.y+3*h}},{kind:"fx",fx:{kind:"paper",x:0,y:0,tx:u.x,ty:u.y-30*h,color:i.agent.appearance.shirt}},{kind:"say",text:`📄 ${l.agent.name}, esto es tuyo`,ms:1300})}this.sendHome(i);break}case"agent_start":{const i=this.chars.get(e.agentId);i&&(i.working=!0,i.thinking=!1,i.bubble=null);break}case"delta":{const i=this.chars.get(e.agentId);i&&(i.working=!0);break}case"agent_done":{const i=this.chars.get(e.agentId);if(i){i.working=!1,this.say(i.id,"✓ ¡Listo!",4);const s=this.spriteRect(i);this.effects.push({kind:"sparkle",x:i.x,y:s.y+s.h*.3,color:i.agent.appearance.shirt})}break}case"agent_error":{const i=this.chars.get(e.agentId);i&&(i.working=!1,i.thinking=!1,this.say(i.id,"⚠ המשימה נעצרה — פרטים בשיחה",6));break}case"tool_call":{const i=e.name==="run_command"?"⌨":e.name==="write_file"||e.name==="edit_file"?"✎":"🔍",s=e.summary.length>34?`${e.summary.slice(0,33)}…`:e.summary;this.say(e.agentId,`${i} ${s}`,3);break}case"permission_request":this.say(e.agentId,"🔐 Necesito tu permiso",600);break;case"permission_resolved":this.say(e.agentId,e.decision==="deny"?"😕 Ok, no lo hago":"👍 ¡Gracias!",2);break;case"run_done":for(const i of this.chars.values())i.thinking=!1;break;case"office":this.setOffice(e.office);break}}wanderClock=12;wander(){const e=[...this.chars.values()].filter(h=>h.seated&&!h.working&&!h.thinking&&!h.actions.length&&!h.gone);if(!e.length||!this.layout)return;const i=e[Math.floor(Math.random()*e.length)],s=this.layout.spots?.length?this.layout.spots:[this.layout.entry],l=s[Math.floor(Math.random()*s.length)],u=["☕","🌿","🤔","💡","🎵"];i.actions.push({kind:"walk",to:l},{kind:"say",text:u[Math.floor(Math.random()*u.length)],ms:2500}),this.sendHome(i)}update(e){this.now+=e,this.wanderClock-=e,this.wanderClock<=0&&(this.wanderClock=14+Math.random()*22,this.wander());for(const i of this.chars.values())i.t+=e,i.bubble&&this.now>i.bubbleUntil&&(i.bubble=null),this.step(i,e)}step(e,i){if(e.path.length){const l=e.path[0],u=l.x-e.x,h=l.y-e.y,d=Math.hypot(u,h),p=zE*(this.scaleAt(e.y)/4)*i;Math.abs(u)>Math.abs(h)?e.dir=u>0?"right":"left":Math.abs(h)>.5&&(e.dir=h>0?"down":"up"),d<=p?(e.x=l.x,e.y=l.y,e.path.shift()):(e.x+=u/d*p,e.y+=h/d*p);return}if(e.waitLeft>0){e.waitLeft-=i;return}const s=e.actions.shift();if(s){if(s.kind==="walk")this.stand(e),e.path=this.route({x:e.x,y:e.y},s.to);else if(s.kind==="wait")e.waitLeft=s.ms/1e3;else if(s.kind==="say")this.say(e.id,s.text,s.ms/1e3),e.dir="down",e.waitLeft=s.ms/1e3;else if(s.kind==="sit"){const l=this.seatOf(e.agent);e.x=l.x,e.y=l.y,e.seated=!0,e.dir="up"}else if(s.kind==="vanish")this.chars.delete(e.id);else if(s.kind==="fx"){const l=this.spriteRect(e);this.effects.push({...s.fx,x:e.x,y:l.y+l.h*.45})}}}pose(e){const i=e.t%e.blinkAt<.14;if(e.seated)return{kind:"sit",typing:e.working?Math.floor(e.t*7)%2+1:0,blink:i};const l=e.path.length>0?Math.floor(e.t*8)%4:0;return{kind:"stand",dir:e.dir,step:l,blink:i}}spriteRect(e){const i=this.scaleAt(e.y),s=i*IE,l=bx(e.agent,this.pose(e)),u=l.w*s,h=l.h*s,d=(e.seated?e.y-BE*i-l.shoulder*h:e.y-h+s)+l.bob*s;return{x:e.x-u/2,y:d,w:u,h,s:i,frame:l}}snapshots(){return[...this.chars.values()].map(e=>{const i=this.spriteRect(e),s=e.seated?e.y-41*i.s:i.y;return{id:e.id,x:e.x,y:e.y,top:s,name:e.agent.name,role:e.agent.role,color:e.agent.appearance.shirt,lead:!!e.agent.lead,working:e.working,thinking:e.thinking,bubble:e.bubble}})}hit(e,i){let s=null,l=-1/0;for(const u of this.chars.values()){const h=this.spriteRect(u);e>=h.x&&e<=h.x+h.w&&i>=h.y&&i<=h.y+h.h&&u.y>l&&(s=u.id,l=u.y)}return s}}const Yp="180",HE=0,Rv=1,GE=2,Ax=1,VE=2,Ta=3,_s=0,ei=1,Aa=2,Ca=0,er=1,ba=2,Cv=3,wv=4,kE=5,Ks=100,XE=101,qE=102,YE=103,WE=104,jE=200,ZE=201,KE=202,QE=203,ep=204,np=205,JE=206,$E=207,tT=208,eT=209,nT=210,iT=211,aT=212,sT=213,rT=214,ip=0,ap=1,sp=2,uo=3,rp=4,op=5,lp=6,up=7,Rx=0,oT=1,lT=2,gs=0,Cx=1,wx=2,Dx=3,Ux=4,Nx=5,Lx=6,Ox=7,Px=300,co=301,fo=302,cp=303,fp=304,Hc=306,hp=1e3,Js=1001,dp=1002,Wn=1003,uT=1004,sc=1005,ta=1006,Ed=1007,$s=1008,Na=1009,zx=1010,Ix=1011,xl=1012,Wp=1013,nr=1014,Ra=1015,wa=1016,jp=1017,Zp=1018,Sl=1020,Bx=35902,Fx=35899,Hx=1021,Gx=1022,Bi=1023,yl=1026,Ml=1027,Vx=1028,Kp=1029,kx=1030,Qp=1031,Jp=1033,Dc=33776,Uc=33777,Nc=33778,Lc=33779,pp=35840,mp=35841,gp=35842,_p=35843,vp=36196,xp=37492,Sp=37496,yp=37808,Mp=37809,Ep=37810,Tp=37811,bp=37812,Ap=37813,Rp=37814,Cp=37815,wp=37816,Dp=37817,Up=37818,Np=37819,Lp=37820,Op=37821,Pp=36492,zp=36494,Ip=36495,Bp=36283,Fp=36284,Hp=36285,Gp=36286,cT=3200,fT=3201,hT=0,dT=1,ps="",gn="srgb",ho="srgb-linear",Ic="linear",ke="srgb",Xr=7680,Dv=519,pT=512,mT=513,gT=514,Xx=515,_T=516,vT=517,xT=518,ST=519,Uv=35044,Nv="300 es",ea=2e3,Bc=2001;class go{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=Math.PI/180,Vp=180/Math.PI;function Al(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function Ae(o,e,i){return Math.max(e,Math.min(i,o))}function yT(o,e){return(o%e+e)%e}function bd(o,e,i){return(1-i)*o+i*e}function hl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class xe{constructor(e=0,i=0){xe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ae(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let p=s[l+0],m=s[l+1],_=s[l+2],g=s[l+3];const S=u[h+0],M=u[h+1],T=u[h+2],A=u[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=_,e[i+3]=g;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=T,e[i+3]=A;return}if(g!==A||p!==S||m!==M||_!==T){let y=1-d;const x=p*S+m*M+_*T+g*A,N=x>=0?1:-1,P=1-x*x;if(P>Number.EPSILON){const I=Math.sqrt(P),F=Math.atan2(I,x*N);y=Math.sin(y*F)/I,d=Math.sin(d*F)/I}const C=d*N;if(p=p*y+S*C,m=m*y+M*C,_=_*y+T*C,g=g*y+A*C,y===1-d){const I=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=I,m*=I,_*=I,g*=I}}e[i]=p,e[i+1]=m,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],p=s[l+1],m=s[l+2],_=s[l+3],g=u[h],S=u[h+1],M=u[h+2],T=u[h+3];return e[i]=d*T+_*g+p*M-m*S,e[i+1]=p*T+_*S+m*g-d*M,e[i+2]=m*T+_*M+d*S-p*g,e[i+3]=_*T-d*g-p*S-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(l/2),g=d(u/2),S=p(s/2),M=p(l/2),T=p(u/2);switch(h){case"XYZ":this._x=S*_*g+m*M*T,this._y=m*M*g-S*_*T,this._z=m*_*T+S*M*g,this._w=m*_*g-S*M*T;break;case"YXZ":this._x=S*_*g+m*M*T,this._y=m*M*g-S*_*T,this._z=m*_*T-S*M*g,this._w=m*_*g+S*M*T;break;case"ZXY":this._x=S*_*g-m*M*T,this._y=m*M*g+S*_*T,this._z=m*_*T+S*M*g,this._w=m*_*g-S*M*T;break;case"ZYX":this._x=S*_*g-m*M*T,this._y=m*M*g+S*_*T,this._z=m*_*T-S*M*g,this._w=m*_*g+S*M*T;break;case"YZX":this._x=S*_*g+m*M*T,this._y=m*M*g+S*_*T,this._z=m*_*T-S*M*g,this._w=m*_*g-S*M*T;break;case"XZY":this._x=S*_*g-m*M*T,this._y=m*M*g-S*_*T,this._z=m*_*T+S*M*g,this._w=m*_*g+S*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],S=s+d+g;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(_-p)*M,this._y=(u-m)*M,this._z=(h-l)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(_-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(u+m)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(u-m)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+_)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(h-l)/M,this._x=(u+m)/M,this._y=(p+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+h*d+l*m-u*p,this._y=l*_+h*p+u*d-s*m,this._z=u*_+h*m+s*p-l*d,this._w=h*_-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,d),g=Math.sin((1-i)*_)/m,S=Math.sin(i*_)/m;return this._w=h*g+this._w*S,this._x=s*g+this._x*S,this._y=l*g+this._y*S,this._z=u*g+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class rt{constructor(e=0,i=0,s=0){rt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Lv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Lv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*s),_=2*(d*i-u*l),g=2*(u*s-h*i);return this.x=i+p*m+h*g-d*_,this.y=s+p*_+d*m-u*g,this.z=l+p*g+u*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ae(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ad=new rt,Lv=new Rl;class me{constructor(e,i,s,l,u,h,d,p,m){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m)}set(e,i,s,l,u,h,d,p,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],_=s[4],g=s[7],S=s[2],M=s[5],T=s[8],A=l[0],y=l[3],x=l[6],N=l[1],P=l[4],C=l[7],I=l[2],F=l[5],L=l[8];return u[0]=h*A+d*N+p*I,u[3]=h*y+d*P+p*F,u[6]=h*x+d*C+p*L,u[1]=m*A+_*N+g*I,u[4]=m*y+_*P+g*F,u[7]=m*x+_*C+g*L,u[2]=S*A+M*N+T*I,u[5]=S*y+M*P+T*F,u[8]=S*x+M*C+T*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-s*u*_+s*d*p+l*u*m-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=_*h-d*m,S=d*p-_*u,M=m*u-h*p,T=i*g+s*S+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=g*A,e[1]=(l*m-_*s)*A,e[2]=(d*s-l*h)*A,e[3]=S*A,e[4]=(_*i-l*p)*A,e[5]=(l*u-d*i)*A,e[6]=M*A,e[7]=(s*p-m*i)*A,e[8]=(h*i-s*u)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Rd.makeScale(e,i)),this}rotate(e){return this.premultiply(Rd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Rd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rd=new me;function qx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function El(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function MT(){const o=El("canvas");return o.style.display="block",o}const Ov={};function Tl(o){o in Ov||(Ov[o]=!0,console.warn(o))}function ET(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const Pv=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zv=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function TT(){const o={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===ke&&(l.r=Da(l.r),l.g=Da(l.g),l.b=Da(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(l.r=lo(l.r),l.g=lo(l.g),l.b=lo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ps?Ic:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return Tl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return Tl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[ho]:{primaries:e,whitePoint:s,transfer:Ic,toXYZ:Pv,fromXYZ:zv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:s,transfer:ke,toXYZ:Pv,fromXYZ:zv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),o}const De=TT();function Da(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function lo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let qr;class bT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{qr===void 0&&(qr=El("canvas")),qr.width=e.width,qr.height=e.height;const l=qr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=qr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=El("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Da(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Da(i[s]/255)*255):i[s]=Da(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let AT=0;class $p{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:AT++}),this.uuid=Al(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Cd(l[h].image)):u.push(Cd(l[h]))}else u=Cd(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Cd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?bT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let RT=0;const wd=new rt;class Fn extends go{constructor(e=Fn.DEFAULT_IMAGE,i=Fn.DEFAULT_MAPPING,s=Js,l=Js,u=ta,h=$s,d=Bi,p=Na,m=Fn.DEFAULT_ANISOTROPY,_=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=Al(),this.name="",this.source=new $p(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wd).x}get height(){return this.source.getSize(wd).y}get depth(){return this.source.getSize(wd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Px)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hp:e.x=e.x-Math.floor(e.x);break;case Js:e.x=e.x<0?0:1;break;case dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hp:e.y=e.y-Math.floor(e.y);break;case Js:e.y=e.y<0?0:1;break;case dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Px;Fn.DEFAULT_ANISOTROPY=1;class un{constructor(e=0,i=0,s=0,l=1){un.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,m=p[0],_=p[4],g=p[8],S=p[1],M=p[5],T=p[9],A=p[2],y=p[6],x=p[10];if(Math.abs(_-S)<.01&&Math.abs(g-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+S)<.1&&Math.abs(g+A)<.1&&Math.abs(T+y)<.1&&Math.abs(m+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(m+1)/2,C=(M+1)/2,I=(x+1)/2,F=(_+S)/4,L=(g+A)/4,V=(T+y)/4;return P>C&&P>I?P<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(P),l=F/s,u=L/s):C>I?C<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),s=F/l,u=V/l):I<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(I),s=L/u,l=V/u),this.set(s,l,u,i),this}let N=Math.sqrt((y-T)*(y-T)+(g-A)*(g-A)+(S-_)*(S-_));return Math.abs(N)<.001&&(N=1),this.x=(y-T)/N,this.y=(g-A)/N,this.z=(S-_)/N,this.w=Math.acos((m+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this.w=Ae(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this.w=Ae(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CT extends go{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ta,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new un(0,0,e,i),this.scissorTest=!1,this.viewport=new un(0,0,e,i);const l={width:e,height:i,depth:s.depth},u=new Fn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:ta,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new $p(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends CT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Yx extends Fn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wT extends Fn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cl{constructor(e=new rt(1/0,1/0,1/0),i=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Li.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Li.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Li.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Li):Li.fromBufferAttribute(u,h),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),rc.copy(s.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dl),oc.subVectors(this.max,dl),Yr.subVectors(e.a,dl),Wr.subVectors(e.b,dl),jr.subVectors(e.c,dl),ls.subVectors(Wr,Yr),us.subVectors(jr,Wr),Vs.subVectors(Yr,jr);let i=[0,-ls.z,ls.y,0,-us.z,us.y,0,-Vs.z,Vs.y,ls.z,0,-ls.x,us.z,0,-us.x,Vs.z,0,-Vs.x,-ls.y,ls.x,0,-us.y,us.x,0,-Vs.y,Vs.x,0];return!Dd(i,Yr,Wr,jr,oc)||(i=[1,0,0,0,1,0,0,0,1],!Dd(i,Yr,Wr,jr,oc))?!1:(lc.crossVectors(ls,us),i=[lc.x,lc.y,lc.z],Dd(i,Yr,Wr,jr,oc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xa=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Li=new rt,rc=new Cl,Yr=new rt,Wr=new rt,jr=new rt,ls=new rt,us=new rt,Vs=new rt,dl=new rt,oc=new rt,lc=new rt,ks=new rt;function Dd(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){ks.fromArray(o,u);const d=l.x*Math.abs(ks.x)+l.y*Math.abs(ks.y)+l.z*Math.abs(ks.z),p=e.dot(ks),m=i.dot(ks),_=s.dot(ks);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const DT=new Cl,pl=new rt,Ud=new rt;class Gc{constructor(e=new rt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):DT.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pl.subVectors(e,this.center);const i=pl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(pl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pl.copy(e.center).add(Ud)),this.expandByPoint(pl.copy(e.center).sub(Ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Sa=new rt,Nd=new rt,uc=new rt,cs=new rt,Ld=new rt,cc=new rt,Od=new rt;class Wx{constructor(e=new rt,i=new rt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,i),Sa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Nd.copy(e).add(i).multiplyScalar(.5),uc.copy(i).sub(e).normalize(),cs.copy(this.origin).sub(Nd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(uc),d=cs.dot(this.direction),p=-cs.dot(uc),m=cs.lengthSq(),_=Math.abs(1-h*h);let g,S,M,T;if(_>0)if(g=h*p-d,S=h*d-p,T=u*_,g>=0)if(S>=-T)if(S<=T){const A=1/_;g*=A,S*=A,M=g*(g+h*S+2*d)+S*(h*g+S+2*p)+m}else S=u,g=Math.max(0,-(h*S+d)),M=-g*g+S*(S+2*p)+m;else S=-u,g=Math.max(0,-(h*S+d)),M=-g*g+S*(S+2*p)+m;else S<=-T?(g=Math.max(0,-(-h*u+d)),S=g>0?-u:Math.min(Math.max(-u,-p),u),M=-g*g+S*(S+2*p)+m):S<=T?(g=0,S=Math.min(Math.max(-u,-p),u),M=S*(S+2*p)+m):(g=Math.max(0,-(h*u+d)),S=g>0?u:Math.min(Math.max(-u,-p),u),M=-g*g+S*(S+2*p)+m);else S=h>0?-u:u,g=Math.max(0,-(h*S+d)),M=-g*g+S*(S+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Nd).addScaledVector(uc,S),M}intersectSphere(e,i){Sa.subVectors(e.center,this.origin);const s=Sa.dot(this.direction),l=Sa.dot(Sa)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,S=this.origin;return m>=0?(s=(e.min.x-S.x)*m,l=(e.max.x-S.x)*m):(s=(e.max.x-S.x)*m,l=(e.min.x-S.x)*m),_>=0?(u=(e.min.y-S.y)*_,h=(e.max.y-S.y)*_):(u=(e.max.y-S.y)*_,h=(e.min.y-S.y)*_),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-S.z)*g,p=(e.max.z-S.z)*g):(d=(e.max.z-S.z)*g,p=(e.min.z-S.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,i,s,l,u){Ld.subVectors(i,e),cc.subVectors(s,e),Od.crossVectors(Ld,cc);let h=this.direction.dot(Od),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;cs.subVectors(this.origin,e);const p=d*this.direction.dot(cc.crossVectors(cs,cc));if(p<0)return null;const m=d*this.direction.dot(Ld.cross(cs));if(m<0||p+m>h)return null;const _=-d*cs.dot(Od);return _<0?null:this.at(_/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _n{constructor(e,i,s,l,u,h,d,p,m,_,g,S,M,T,A,y){_n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m,_,g,S,M,T,A,y)}set(e,i,s,l,u,h,d,p,m,_,g,S,M,T,A,y){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=u,x[5]=h,x[9]=d,x[13]=p,x[2]=m,x[6]=_,x[10]=g,x[14]=S,x[3]=M,x[7]=T,x[11]=A,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _n().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Zr.setFromMatrixColumn(e,0).length(),u=1/Zr.setFromMatrixColumn(e,1).length(),h=1/Zr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(u),g=Math.sin(u);if(e.order==="XYZ"){const S=h*_,M=h*g,T=d*_,A=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=M+T*m,i[5]=S-A*m,i[9]=-d*p,i[2]=A-S*m,i[6]=T+M*m,i[10]=h*p}else if(e.order==="YXZ"){const S=p*_,M=p*g,T=m*_,A=m*g;i[0]=S+A*d,i[4]=T*d-M,i[8]=h*m,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=M*d-T,i[6]=A+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*_,M=p*g,T=m*_,A=m*g;i[0]=S-A*d,i[4]=-h*g,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*_,i[9]=A-S*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*_,M=h*g,T=d*_,A=d*g;i[0]=p*_,i[4]=T*m-M,i[8]=S*m+A,i[1]=p*g,i[5]=A*m+S,i[9]=M*m-T,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*m,T=d*p,A=d*m;i[0]=p*_,i[4]=A-S*g,i[8]=T*g+M,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=M*g+T,i[10]=S-A*g}else if(e.order==="XZY"){const S=h*p,M=h*m,T=d*p,A=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=S*g+A,i[5]=h*_,i[9]=M*g-T,i[2]=T*g-M,i[6]=d*_,i[10]=A*g+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(UT,e,NT)}lookAt(e,i,s){const l=this.elements;return hi.subVectors(e,i),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),fs.crossVectors(s,hi),fs.lengthSq()===0&&(Math.abs(s.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),fs.crossVectors(s,hi)),fs.normalize(),fc.crossVectors(hi,fs),l[0]=fs.x,l[4]=fc.x,l[8]=hi.x,l[1]=fs.y,l[5]=fc.y,l[9]=hi.y,l[2]=fs.z,l[6]=fc.z,l[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],_=s[1],g=s[5],S=s[9],M=s[13],T=s[2],A=s[6],y=s[10],x=s[14],N=s[3],P=s[7],C=s[11],I=s[15],F=l[0],L=l[4],V=l[8],D=l[12],w=l[1],k=l[5],at=l[9],ct=l[13],gt=l[2],ut=l[6],Y=l[10],st=l[14],K=l[3],xt=l[7],yt=l[11],Vt=l[15];return u[0]=h*F+d*w+p*gt+m*K,u[4]=h*L+d*k+p*ut+m*xt,u[8]=h*V+d*at+p*Y+m*yt,u[12]=h*D+d*ct+p*st+m*Vt,u[1]=_*F+g*w+S*gt+M*K,u[5]=_*L+g*k+S*ut+M*xt,u[9]=_*V+g*at+S*Y+M*yt,u[13]=_*D+g*ct+S*st+M*Vt,u[2]=T*F+A*w+y*gt+x*K,u[6]=T*L+A*k+y*ut+x*xt,u[10]=T*V+A*at+y*Y+x*yt,u[14]=T*D+A*ct+y*st+x*Vt,u[3]=N*F+P*w+C*gt+I*K,u[7]=N*L+P*k+C*ut+I*xt,u[11]=N*V+P*at+C*Y+I*yt,u[15]=N*D+P*ct+C*st+I*Vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],m=e[13],_=e[2],g=e[6],S=e[10],M=e[14],T=e[3],A=e[7],y=e[11],x=e[15];return T*(+u*p*g-l*m*g-u*d*S+s*m*S+l*d*M-s*p*M)+A*(+i*p*M-i*m*S+u*h*S-l*h*M+l*m*_-u*p*_)+y*(+i*m*g-i*d*M-u*h*g+s*h*M+u*d*_-s*m*_)+x*(-l*d*_-i*p*g+i*d*S+l*h*g-s*h*S+s*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=e[9],S=e[10],M=e[11],T=e[12],A=e[13],y=e[14],x=e[15],N=g*y*m-A*S*m+A*p*M-d*y*M-g*p*x+d*S*x,P=T*S*m-_*y*m-T*p*M+h*y*M+_*p*x-h*S*x,C=_*A*m-T*g*m+T*d*M-h*A*M-_*d*x+h*g*x,I=T*g*p-_*A*p-T*d*S+h*A*S+_*d*y-h*g*y,F=i*N+s*P+l*C+u*I;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/F;return e[0]=N*L,e[1]=(A*S*u-g*y*u-A*l*M+s*y*M+g*l*x-s*S*x)*L,e[2]=(d*y*u-A*p*u+A*l*m-s*y*m-d*l*x+s*p*x)*L,e[3]=(g*p*u-d*S*u-g*l*m+s*S*m+d*l*M-s*p*M)*L,e[4]=P*L,e[5]=(_*y*u-T*S*u+T*l*M-i*y*M-_*l*x+i*S*x)*L,e[6]=(T*p*u-h*y*u-T*l*m+i*y*m+h*l*x-i*p*x)*L,e[7]=(h*S*u-_*p*u+_*l*m-i*S*m-h*l*M+i*p*M)*L,e[8]=C*L,e[9]=(T*g*u-_*A*u-T*s*M+i*A*M+_*s*x-i*g*x)*L,e[10]=(h*A*u-T*d*u+T*s*m-i*A*m-h*s*x+i*d*x)*L,e[11]=(_*d*u-h*g*u-_*s*m+i*g*m+h*s*M-i*d*M)*L,e[12]=I*L,e[13]=(_*A*l-T*g*l+T*s*S-i*A*S-_*s*y+i*g*y)*L,e[14]=(T*d*l-h*A*l-T*s*p+i*A*p+h*s*y-i*d*y)*L,e[15]=(h*g*l-_*d*l+_*s*p-i*g*p-h*s*S+i*d*S)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,p=e.z,m=u*h,_=u*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+s,_*p-l*h,0,m*p-l*d,_*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,_=h+h,g=d+d,S=u*m,M=u*_,T=u*g,A=h*_,y=h*g,x=d*g,N=p*m,P=p*_,C=p*g,I=s.x,F=s.y,L=s.z;return l[0]=(1-(A+x))*I,l[1]=(M+C)*I,l[2]=(T-P)*I,l[3]=0,l[4]=(M-C)*F,l[5]=(1-(S+x))*F,l[6]=(y+N)*F,l[7]=0,l[8]=(T+P)*L,l[9]=(y-N)*L,l[10]=(1-(S+A))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=Zr.set(l[0],l[1],l[2]).length();const h=Zr.set(l[4],l[5],l[6]).length(),d=Zr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Oi.copy(this);const m=1/u,_=1/h,g=1/d;return Oi.elements[0]*=m,Oi.elements[1]*=m,Oi.elements[2]*=m,Oi.elements[4]*=_,Oi.elements[5]*=_,Oi.elements[6]*=_,Oi.elements[8]*=g,Oi.elements[9]*=g,Oi.elements[10]*=g,i.setFromRotationMatrix(Oi),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=ea,p=!1){const m=this.elements,_=2*u/(i-e),g=2*u/(s-l),S=(i+e)/(i-e),M=(s+l)/(s-l);let T,A;if(p)T=u/(h-u),A=h*u/(h-u);else if(d===ea)T=-(h+u)/(h-u),A=-2*h*u/(h-u);else if(d===Bc)T=-h/(h-u),A=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=g,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=ea,p=!1){const m=this.elements,_=2/(i-e),g=2/(s-l),S=-(i+e)/(i-e),M=-(s+l)/(s-l);let T,A;if(p)T=1/(h-u),A=h/(h-u);else if(d===ea)T=-2/(h-u),A=-(h+u)/(h-u);else if(d===Bc)T=-1/(h-u),A=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=g,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=T,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Zr=new rt,Oi=new _n,UT=new rt(0,0,0),NT=new rt(1,1,1),fs=new rt,fc=new rt,hi=new rt,Iv=new _n,Bv=new Rl;class La{constructor(e=0,i=0,s=0,l=La.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],g=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Iv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Bv.setFromEuler(this),this.setFromQuaternion(Bv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}La.DEFAULT_ORDER="XYZ";class jx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let LT=0;const Fv=new rt,Kr=new Rl,ya=new _n,hc=new rt,ml=new rt,OT=new rt,PT=new Rl,Hv=new rt(1,0,0),Gv=new rt(0,1,0),Vv=new rt(0,0,1),kv={type:"added"},zT={type:"removed"},Qr={type:"childadded",child:null},Pd={type:"childremoved",child:null};class ni extends go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=Al(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ni.DEFAULT_UP.clone();const e=new rt,i=new La,s=new Rl,l=new rt(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new _n},normalMatrix:{value:new me}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=ni.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Kr.setFromAxisAngle(e,i),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,i){return Kr.setFromAxisAngle(e,i),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(Hv,e)}rotateY(e){return this.rotateOnAxis(Gv,e)}rotateZ(e){return this.rotateOnAxis(Vv,e)}translateOnAxis(e,i){return Fv.copy(e).applyQuaternion(this.quaternion),this.position.add(Fv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Hv,e)}translateY(e){return this.translateOnAxis(Gv,e)}translateZ(e){return this.translateOnAxis(Vv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?hc.copy(e):hc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(ml,hc,this.up):ya.lookAt(hc,ml,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),Kr.setFromRotationMatrix(ya),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kv),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(zT),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kv),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,e,OT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,PT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(e.shapes,g)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),_=h(e.images),g=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}ni.DEFAULT_UP=new rt(0,1,0);ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new rt,Ma=new rt,zd=new rt,Ea=new rt,Jr=new rt,$r=new rt,Xv=new rt,Id=new rt,Bd=new rt,Fd=new rt,Hd=new un,Gd=new un,Vd=new un;class Ii{constructor(e=new rt,i=new rt,s=new rt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Pi.subVectors(e,i),l.cross(Pi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Pi.subVectors(l,i),Ma.subVectors(s,i),zd.subVectors(e,i);const h=Pi.dot(Pi),d=Pi.dot(Ma),p=Pi.dot(zd),m=Ma.dot(Ma),_=Ma.dot(zd),g=h*m-d*d;if(g===0)return u.set(0,0,0),null;const S=1/g,M=(m*p-d*_)*S,T=(h*_-d*p)*S;return u.set(1-M-T,T,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,s,l,u,h,d,p){return this.getBarycoord(e,i,s,l,Ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ea.x),p.addScaledVector(h,Ea.y),p.addScaledVector(d,Ea.z),p)}static getInterpolatedAttribute(e,i,s,l,u,h){return Hd.setScalar(0),Gd.setScalar(0),Vd.setScalar(0),Hd.fromBufferAttribute(e,i),Gd.fromBufferAttribute(e,s),Vd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Hd,u.x),h.addScaledVector(Gd,u.y),h.addScaledVector(Vd,u.z),h}static isFrontFacing(e,i,s,l){return Pi.subVectors(s,i),Ma.subVectors(e,i),Pi.cross(Ma).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Pi.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ii.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Ii.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;Jr.subVectors(l,s),$r.subVectors(u,s),Id.subVectors(e,s);const p=Jr.dot(Id),m=$r.dot(Id);if(p<=0&&m<=0)return i.copy(s);Bd.subVectors(e,l);const _=Jr.dot(Bd),g=$r.dot(Bd);if(_>=0&&g<=_)return i.copy(l);const S=p*g-_*m;if(S<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(s).addScaledVector(Jr,h);Fd.subVectors(e,u);const M=Jr.dot(Fd),T=$r.dot(Fd);if(T>=0&&M<=T)return i.copy(u);const A=M*m-p*T;if(A<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(s).addScaledVector($r,d);const y=_*T-M*g;if(y<=0&&g-_>=0&&M-T>=0)return Xv.subVectors(u,l),d=(g-_)/(g-_+(M-T)),i.copy(l).addScaledVector(Xv,d);const x=1/(y+A+S);return h=A*x,d=S*x,i.copy(s).addScaledVector(Jr,h).addScaledVector($r,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},dc={h:0,s:0,l:0};function kd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class we{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=De.workingColorSpace){return this.r=e,this.g=i,this.b=s,De.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=De.workingColorSpace){if(e=yT(e,1),i=Ae(i,0,1),s=Ae(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=kd(h,u,e+1/3),this.g=kd(h,u,e),this.b=kd(h,u,e-1/3)}return De.colorSpaceToWorking(this,l),this}setStyle(e,i=gn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=gn){const s=Zx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return De.workingToColorSpace(Bn.copy(this),e),Math.round(Ae(Bn.r*255,0,255))*65536+Math.round(Ae(Bn.g*255,0,255))*256+Math.round(Ae(Bn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=De.workingColorSpace){De.workingToColorSpace(Bn.copy(this),i);const s=Bn.r,l=Bn.g,u=Bn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const _=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=_<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-u)/g+(l<u?6:0);break;case l:p=(u-s)/g+2;break;case u:p=(s-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,i=De.workingColorSpace){return De.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=gn){De.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,s=Bn.g,l=Bn.b;return e!==gn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+i,hs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(hs),e.getHSL(dc);const s=bd(hs.h,dc.h,i),l=bd(hs.s,dc.s,i),u=bd(hs.l,dc.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new we;we.NAMES=Zx;let IT=0;class wl extends go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IT++}),this.uuid=Al(),this.name="",this.type="Material",this.blending=er,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ep,this.blendDst=np,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(s.blending=this.blending),this.side!==_s&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ep&&(s.blendSrc=this.blendSrc),this.blendDst!==np&&(s.blendDst=this.blendDst),this.blendEquation!==Ks&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ai extends wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new La,this.combine=Rx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new rt,pc=new xe;let BT=0;class Hi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:BT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Uv,this.updateRanges=[],this.gpuType=Ra,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)pc.fromBufferAttribute(this,i),pc.applyMatrix3(e),this.setXY(i,pc.x,pc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=hl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ti(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=hl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=hl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=hl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=hl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array),u=ti(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uv&&(e.usage=this.usage),e}}class Kx extends Hi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Qx extends Hi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Ua extends Hi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let FT=0;const Ti=new _n,Xd=new ni,to=new rt,di=new Cl,gl=new Cl,An=new rt;class na extends go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FT++}),this.uuid=Al(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qx(e)?Qx:Kx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new me().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,i,s){return Ti.makeTranslation(e,i,s),this.applyMatrix4(Ti),this}scale(e,i,s){return Ti.makeScale(e,i,s),this.applyMatrix4(Ti),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ua(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];di.setFromBufferAttribute(u),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(e){const s=this.boundingSphere.center;if(di.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];gl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(di.min,gl.min),di.expandByPoint(An),An.addVectors(di.max,gl.max),di.expandByPoint(An)):(di.expandByPoint(gl.min),di.expandByPoint(gl.max))}di.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)An.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(An));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)An.fromBufferAttribute(d,m),p&&(to.fromBufferAttribute(e,m),An.add(to)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let V=0;V<s.count;V++)d[V]=new rt,p[V]=new rt;const m=new rt,_=new rt,g=new rt,S=new xe,M=new xe,T=new xe,A=new rt,y=new rt;function x(V,D,w){m.fromBufferAttribute(s,V),_.fromBufferAttribute(s,D),g.fromBufferAttribute(s,w),S.fromBufferAttribute(u,V),M.fromBufferAttribute(u,D),T.fromBufferAttribute(u,w),_.sub(m),g.sub(m),M.sub(S),T.sub(S);const k=1/(M.x*T.y-T.x*M.y);isFinite(k)&&(A.copy(_).multiplyScalar(T.y).addScaledVector(g,-M.y).multiplyScalar(k),y.copy(g).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(k),d[V].add(A),d[D].add(A),d[w].add(A),p[V].add(y),p[D].add(y),p[w].add(y))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let V=0,D=N.length;V<D;++V){const w=N[V],k=w.start,at=w.count;for(let ct=k,gt=k+at;ct<gt;ct+=3)x(e.getX(ct+0),e.getX(ct+1),e.getX(ct+2))}const P=new rt,C=new rt,I=new rt,F=new rt;function L(V){I.fromBufferAttribute(l,V),F.copy(I);const D=d[V];P.copy(D),P.sub(I.multiplyScalar(I.dot(D))).normalize(),C.crossVectors(F,D);const k=C.dot(p[V])<0?-1:1;h.setXYZW(V,P.x,P.y,P.z,k)}for(let V=0,D=N.length;V<D;++V){const w=N[V],k=w.start,at=w.count;for(let ct=k,gt=k+at;ct<gt;ct+=3)L(e.getX(ct+0)),L(e.getX(ct+1)),L(e.getX(ct+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Hi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const l=new rt,u=new rt,h=new rt,d=new rt,p=new rt,m=new rt,_=new rt,g=new rt;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),A=e.getX(S+1),y=e.getX(S+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),_.subVectors(h,u),g.subVectors(l,u),_.cross(g),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,A),m.fromBufferAttribute(s,y),d.add(_),p.add(_),m.add(_),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),u.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),_.subVectors(h,u),g.subVectors(l,u),_.cross(g),s.setXYZ(S+0,_.x,_.y,_.z),s.setXYZ(S+1,_.x,_.y,_.z),s.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,p){const m=d.array,_=d.itemSize,g=d.normalized,S=new m.constructor(p.length*_);let M=0,T=0;for(let A=0,y=p.length;A<y;A++){d.isInterleavedBufferAttribute?M=p[A]*d.data.stride+d.offset:M=p[A]*_;for(let x=0;x<_;x++)S[T++]=m[M++]}return new Hi(S,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new na,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,g=m.length;_<g;_++){const S=m[_],M=e(S,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,S=m.length;g<S;g++){const M=m[g];_.push(M.toJSON(e.data))}_.length>0&&(l[p]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const u=e.morphAttributes;for(const m in u){const _=[],g=u[m];for(let S=0,M=g.length;S<M;S++)_.push(g[S].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qv=new _n,Xs=new Wx,mc=new Gc,Yv=new rt,gc=new rt,_c=new rt,vc=new rt,qd=new rt,xc=new rt,Wv=new rt,Sc=new rt;class on extends ni{constructor(e=new na,i=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){xc.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=d[p],g=u[p];_!==0&&(qd.fromBufferAttribute(g,e),h?xc.addScaledVector(qd,_):xc.addScaledVector(qd.sub(i),_))}i.add(xc)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),mc.copy(s.boundingSphere),mc.applyMatrix4(u),Xs.copy(e.ray).recast(e.near),!(mc.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(mc,Yv)===null||Xs.origin.distanceToSquared(Yv)>(e.far-e.near)**2))&&(qv.copy(u).invert(),Xs.copy(e.ray).applyMatrix4(qv),!(s.boundingBox!==null&&Xs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Xs)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,S=u.groups,M=u.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],x=h[y.materialIndex],N=Math.max(y.start,M.start),P=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let C=N,I=P;C<I;C+=3){const F=d.getX(C),L=d.getX(C+1),V=d.getX(C+2);l=yc(this,x,e,s,m,_,g,F,L,V),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let y=T,x=A;y<x;y+=3){const N=d.getX(y),P=d.getX(y+1),C=d.getX(y+2);l=yc(this,h,e,s,m,_,g,N,P,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const y=S[T],x=h[y.materialIndex],N=Math.max(y.start,M.start),P=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let C=N,I=P;C<I;C+=3){const F=C,L=C+1,V=C+2;l=yc(this,x,e,s,m,_,g,F,L,V),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let y=T,x=A;y<x;y+=3){const N=y,P=y+1,C=y+2;l=yc(this,h,e,s,m,_,g,N,P,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function HT(o,e,i,s,l,u,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,e.side===_s,d),p===null)return null;Sc.copy(d),Sc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Sc);return m<i.near||m>i.far?null:{distance:m,point:Sc.clone(),object:o}}function yc(o,e,i,s,l,u,h,d,p,m){o.getVertexPosition(d,gc),o.getVertexPosition(p,_c),o.getVertexPosition(m,vc);const _=HT(o,e,i,s,gc,_c,vc,Wv);if(_){const g=new rt;Ii.getBarycoord(Wv,gc,_c,vc,g),l&&(_.uv=Ii.getInterpolatedAttribute(l,d,p,m,g,new xe)),u&&(_.uv1=Ii.getInterpolatedAttribute(u,d,p,m,g,new xe)),h&&(_.normal=Ii.getInterpolatedAttribute(h,d,p,m,g,new rt),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:p,c:m,normal:new rt,materialIndex:0};Ii.getNormal(gc,_c,vc,S.normal),_.face=S,_.barycoord=g}return _}class Dl extends na{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],_=[],g=[];let S=0,M=0;T("z","y","x",-1,-1,s,i,e,h,u,0),T("z","y","x",1,-1,s,i,-e,h,u,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,u,4),T("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new Ua(m,3)),this.setAttribute("normal",new Ua(_,3)),this.setAttribute("uv",new Ua(g,2));function T(A,y,x,N,P,C,I,F,L,V,D){const w=C/L,k=I/V,at=C/2,ct=I/2,gt=F/2,ut=L+1,Y=V+1;let st=0,K=0;const xt=new rt;for(let yt=0;yt<Y;yt++){const Vt=yt*k-ct;for(let le=0;le<ut;le++){const Re=le*w-at;xt[A]=Re*N,xt[y]=Vt*P,xt[x]=gt,m.push(xt.x,xt.y,xt.z),xt[A]=0,xt[y]=0,xt[x]=F>0?1:-1,_.push(xt.x,xt.y,xt.z),g.push(le/L),g.push(1-yt/V),st+=1}}for(let yt=0;yt<V;yt++)for(let Vt=0;Vt<L;Vt++){const le=S+Vt+ut*yt,Re=S+Vt+ut*(yt+1),B=S+(Vt+1)+ut*(yt+1),ft=S+(Vt+1)+ut*yt;p.push(le,Re,ft),p.push(Re,B,ft),K+=6}d.addGroup(M,K,D),M+=K,S+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function po(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const s=po(o[i]);for(const l in s)e[l]=s[l]}return e}function GT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Jx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const bl={clone:po,merge:Yn};var VT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends wl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VT,this.fragmentShader=kT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=GT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class $x extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=ea,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new rt,jv=new xe,Zv=new xe;class zi extends $x{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Vp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vp*2*Math.atan(Math.tan(Td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,i){return this.getViewBounds(e,jv,Zv),i.subVectors(Zv,jv)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Td*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const eo=-90,no=1;class XT extends ni{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new zi(eo,no,e,i);l.layers=this.layers,this.add(l);const u=new zi(eo,no,e,i);u.layers=this.layers,this.add(u);const h=new zi(eo,no,e,i);h.layers=this.layers,this.add(h);const d=new zi(eo,no,e,i);d.layers=this.layers,this.add(d);const p=new zi(eo,no,e,i);p.layers=this.layers,this.add(p);const m=new zi(eo,no,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(e===ea)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Bc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,_]=this.children,g=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(g,S,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class tS extends Fn{constructor(e=[],i=co,s,l,u,h,d,p,m,_){super(e,i,s,l,u,h,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qT extends Fi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new tS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Dl(5,5,5),u=new jn({name:"CubemapFromEquirect",uniforms:po(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:Ca});u.uniforms.tEquirect.value=i;const h=new on(l,u),d=i.minFilter;return i.minFilter===$s&&(i.minFilter=ta),new XT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class _l extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}}const YT={type:"move"};class Yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _l,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _l,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _l,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const A of e.hand.values()){const y=i.getJointPose(A,s),x=this._getHandJoint(m,A);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],S=_.position.distanceTo(g.position),M=.02,T=.005;m.inputState.pinching&&S>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(YT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new _l;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class WT extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new La,this.environmentIntensity=1,this.environmentRotation=new La,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Wd=new rt,jT=new rt,ZT=new me;class js{constructor(e=new rt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Wd.subVectors(s,i).cross(jT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Wd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||ZT.getNormalMatrix(e),l=this.coplanarPoint(Wd).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qs=new Gc,KT=new xe(.5,.5),Mc=new rt;class eS{constructor(e=new js,i=new js,s=new js,l=new js,u=new js,h=new js){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ea,s=!1){const l=this.planes,u=e.elements,h=u[0],d=u[1],p=u[2],m=u[3],_=u[4],g=u[5],S=u[6],M=u[7],T=u[8],A=u[9],y=u[10],x=u[11],N=u[12],P=u[13],C=u[14],I=u[15];if(l[0].setComponents(m-h,M-_,x-T,I-N).normalize(),l[1].setComponents(m+h,M+_,x+T,I+N).normalize(),l[2].setComponents(m+d,M+g,x+A,I+P).normalize(),l[3].setComponents(m-d,M-g,x-A,I-P).normalize(),s)l[4].setComponents(p,S,y,C).normalize(),l[5].setComponents(m-p,M-S,x-y,I-C).normalize();else if(l[4].setComponents(m-p,M-S,x-y,I-C).normalize(),i===ea)l[5].setComponents(m+p,M+S,x+y,I+C).normalize();else if(i===Bc)l[5].setComponents(p,S,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);const i=KT.distanceTo(e.center);return qs.radius=.7071067811865476+i,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Mc.x=l.normal.x>0?e.max.x:e.min.x,Mc.y=l.normal.y>0?e.max.y:e.min.y,Mc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nS extends wl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kv=new _n,kp=new Wx,Ec=new Gc,Tc=new rt;class QT extends ni{constructor(e=new na,i=new nS){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ec.copy(s.boundingSphere),Ec.applyMatrix4(l),Ec.radius+=u,e.ray.intersectsSphere(Ec)===!1)return;Kv.copy(l).invert(),kp.copy(e.ray).applyMatrix4(Kv);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,g=s.attributes.position;if(m!==null){const S=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let T=S,A=M;T<A;T++){const y=m.getX(T);Tc.fromBufferAttribute(g,y),Qv(Tc,y,p,l,e,i,this)}}else{const S=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let T=S,A=M;T<A;T++)Tc.fromBufferAttribute(g,T),Qv(Tc,T,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Qv(o,e,i,s,l,u,h){const d=kp.distanceSqToPoint(o);if(d<i){const p=new rt;kp.closestPointToPoint(o,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;u.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class ro extends Fn{constructor(e,i,s,l,u,h,d,p,m){super(e,i,s,l,u,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class iS extends Fn{constructor(e,i,s=nr,l,u,h,d=Wn,p=Wn,m,_=yl,g=1){if(_!==yl&&_!==Ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:g};super(S,l,u,h,d,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class aS extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ul extends na{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,_=p+1,g=e/d,S=i/p,M=[],T=[],A=[],y=[];for(let x=0;x<_;x++){const N=x*S-h;for(let P=0;P<m;P++){const C=P*g-u;T.push(C,-N,0),A.push(0,0,1),y.push(P/d),y.push(1-x/p)}}for(let x=0;x<p;x++)for(let N=0;N<d;N++){const P=N+m*x,C=N+m*(x+1),I=N+1+m*(x+1),F=N+1+m*x;M.push(P,C,F),M.push(C,I,F)}this.setIndex(M),this.setAttribute("position",new Ua(T,3)),this.setAttribute("normal",new Ua(A,3)),this.setAttribute("uv",new Ua(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.widthSegments,e.heightSegments)}}class JT extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $T extends wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tb extends wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jd={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class eb{constructor(e,i,s){const l=this;let u=!1,h=0,d=0,p;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.abortController=new AbortController,this.itemStart=function(_){d++,u===!1&&l.onStart!==void 0&&l.onStart(_,h,d),u=!0},this.itemEnd=function(_){h++,l.onProgress!==void 0&&l.onProgress(_,h,d),h===d&&(u=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(_){l.onError!==void 0&&l.onError(_)},this.resolveURL=function(_){return p?p(_):_},this.setURLModifier=function(_){return p=_,this},this.addHandler=function(_,g){return m.push(_,g),this},this.removeHandler=function(_){const g=m.indexOf(_);return g!==-1&&m.splice(g,2),this},this.getHandler=function(_){for(let g=0,S=m.length;g<S;g+=2){const M=m[g],T=m[g+1];if(M.global&&(M.lastIndex=0),M.test(_))return T}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const nb=new eb;class tm{constructor(e){this.manager=e!==void 0?e:nb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,u){s.load(e,l,i,u)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}tm.DEFAULT_MATERIAL_NAME="__DEFAULT";const io=new WeakMap;class ib extends tm{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const u=this,h=jd.get(`image:${e}`);if(h!==void 0){if(h.complete===!0)u.manager.itemStart(e),setTimeout(function(){i&&i(h),u.manager.itemEnd(e)},0);else{let g=io.get(h);g===void 0&&(g=[],io.set(h,g)),g.push({onLoad:i,onError:l})}return h}const d=El("img");function p(){_(),i&&i(this);const g=io.get(this)||[];for(let S=0;S<g.length;S++){const M=g[S];M.onLoad&&M.onLoad(this)}io.delete(this),u.manager.itemEnd(e)}function m(g){_(),l&&l(g),jd.remove(`image:${e}`);const S=io.get(this)||[];for(let M=0;M<S.length;M++){const T=S[M];T.onError&&T.onError(g)}io.delete(this),u.manager.itemError(e),u.manager.itemEnd(e)}function _(){d.removeEventListener("load",p,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",p,!1),d.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),jd.add(`image:${e}`,d),u.manager.itemStart(e),d.src=e,d}}class ab extends tm{constructor(e){super(e)}load(e,i,s,l){const u=new Fn,h=new ib(this.manager);return h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(e,function(d){u.image=d,u.needsUpdate=!0,i!==void 0&&i(u)},s,l),u}}class em extends $x{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class sb extends zi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class rb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function Jv(o,e,i,s){const l=ob(s);switch(i){case Hx:return o*e;case Vx:return o*e/l.components*l.byteLength;case Kp:return o*e/l.components*l.byteLength;case kx:return o*e*2/l.components*l.byteLength;case Qp:return o*e*2/l.components*l.byteLength;case Gx:return o*e*3/l.components*l.byteLength;case Bi:return o*e*4/l.components*l.byteLength;case Jp:return o*e*4/l.components*l.byteLength;case Dc:case Uc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:case _p:return Math.max(o,16)*Math.max(e,8)/4;case pp:case gp:return Math.max(o,8)*Math.max(e,8)/2;case vp:case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Pp:case zp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ob(o){switch(o){case Na:case zx:return{byteLength:1,components:1};case xl:case Ix:case wa:return{byteLength:2,components:1};case jp:case Zp:return{byteLength:2,components:4};case nr:case Wp:case Ra:return{byteLength:4,components:1};case Bx:case Fx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);function sS(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function lb(o){const e=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,m,_),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const _=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,_);else{g.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<g.length;M++){const T=g[S],A=g[M];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,g[S]=A)}g.length=S+1;for(let M=0,T=g.length;M<T;M++){const A=g[M];o.bufferSubData(m,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:h}}var ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cb=`#ifdef USE_ALPHAHASH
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
#endif`,fb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,db=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mb=`#ifdef USE_AOMAP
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
#endif`,gb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_b=`#ifdef USE_BATCHING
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
#endif`,vb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mb=`#ifdef USE_IRIDESCENCE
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
#endif`,Eb=`#ifdef USE_BUMPMAP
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nb=`#define PI 3.141592653589793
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
} // validated`,Lb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ob=`vec3 transformedNormal = objectNormal;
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
#endif`,Pb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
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
#endif`,Yb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kb=`#ifdef USE_GRADIENTMAP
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
}`,Qb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,o1=`struct PhysicalMaterial {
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
}`,l1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nA=`#ifdef USE_TRANSMISSION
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
#endif`,iA=`#ifdef USE_TRANSMISSION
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uA=`uniform sampler2D t2D;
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
}`,cA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pA=`#include <common>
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
}`,mA=`#if DEPTH_PACKING == 3200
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
}`,gA=`#define DISTANCE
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
}`,_A=`#define DISTANCE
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
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SA=`uniform float scale;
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
}`,yA=`uniform vec3 diffuse;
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
}`,MA=`#include <common>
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
}`,EA=`uniform vec3 diffuse;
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
}`,TA=`#define LAMBERT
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
}`,bA=`#define LAMBERT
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
}`,AA=`#define MATCAP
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
}`,RA=`#define MATCAP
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
}`,CA=`#define NORMAL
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
}`,wA=`#define NORMAL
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
}`,DA=`#define PHONG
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
}`,UA=`#define PHONG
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
}`,NA=`#define STANDARD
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
}`,LA=`#define STANDARD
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
}`,OA=`#define TOON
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
}`,PA=`#define TOON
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
}`,zA=`uniform float size;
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
}`,IA=`uniform vec3 diffuse;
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
}`,BA=`#include <common>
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
}`,FA=`uniform vec3 color;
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
}`,HA=`uniform float rotation;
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
}`,GA=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:ub,alphahash_pars_fragment:cb,alphamap_fragment:fb,alphamap_pars_fragment:hb,alphatest_fragment:db,alphatest_pars_fragment:pb,aomap_fragment:mb,aomap_pars_fragment:gb,batching_pars_vertex:_b,batching_vertex:vb,begin_vertex:xb,beginnormal_vertex:Sb,bsdfs:yb,iridescence_fragment:Mb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Tb,clipping_planes_pars_fragment:bb,clipping_planes_pars_vertex:Ab,clipping_planes_vertex:Rb,color_fragment:Cb,color_pars_fragment:wb,color_pars_vertex:Db,color_vertex:Ub,common:Nb,cube_uv_reflection_fragment:Lb,defaultnormal_vertex:Ob,displacementmap_pars_vertex:Pb,displacementmap_vertex:zb,emissivemap_fragment:Ib,emissivemap_pars_fragment:Bb,colorspace_fragment:Fb,colorspace_pars_fragment:Hb,envmap_fragment:Gb,envmap_common_pars_fragment:Vb,envmap_pars_fragment:kb,envmap_pars_vertex:Xb,envmap_physical_pars_fragment:e1,envmap_vertex:qb,fog_vertex:Yb,fog_pars_vertex:Wb,fog_fragment:jb,fog_pars_fragment:Zb,gradientmap_pars_fragment:Kb,lightmap_pars_fragment:Qb,lights_lambert_fragment:Jb,lights_lambert_pars_fragment:$b,lights_pars_begin:t1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:a1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:o1,lights_fragment_begin:l1,lights_fragment_maps:u1,lights_fragment_end:c1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:_1,map_particle_pars_fragment:v1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:S1,morphinstance_vertex:y1,morphcolor_vertex:M1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:b1,normal_fragment_begin:A1,normal_fragment_maps:R1,normal_pars_fragment:C1,normal_pars_vertex:w1,normal_vertex:D1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:P1,opaque_fragment:z1,packing:I1,premultiplied_alpha_fragment:B1,project_vertex:F1,dithering_fragment:H1,dithering_pars_fragment:G1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:Y1,shadowmask_pars_fragment:W1,skinbase_vertex:j1,skinning_pars_vertex:Z1,skinning_vertex:K1,skinnormal_vertex:Q1,specularmap_fragment:J1,specularmap_pars_fragment:$1,tonemapping_fragment:tA,tonemapping_pars_fragment:eA,transmission_fragment:nA,transmission_pars_fragment:iA,uv_pars_fragment:aA,uv_pars_vertex:sA,uv_vertex:rA,worldpos_vertex:oA,background_vert:lA,background_frag:uA,backgroundCube_vert:cA,backgroundCube_frag:fA,cube_vert:hA,cube_frag:dA,depth_vert:pA,depth_frag:mA,distanceRGBA_vert:gA,distanceRGBA_frag:_A,equirect_vert:vA,equirect_frag:xA,linedashed_vert:SA,linedashed_frag:yA,meshbasic_vert:MA,meshbasic_frag:EA,meshlambert_vert:TA,meshlambert_frag:bA,meshmatcap_vert:AA,meshmatcap_frag:RA,meshnormal_vert:CA,meshnormal_frag:wA,meshphong_vert:DA,meshphong_frag:UA,meshphysical_vert:NA,meshphysical_frag:LA,meshtoon_vert:OA,meshtoon_frag:PA,points_vert:zA,points_frag:IA,shadow_vert:BA,shadow_frag:FA,sprite_vert:HA,sprite_frag:GA},Bt={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},$i={basic:{uniforms:Yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Yn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Yn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Yn([Bt.points,Bt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Yn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Yn([Bt.common,Bt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Yn([Bt.sprite,Bt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Yn([Bt.common,Bt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Yn([Bt.lights,Bt.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};$i.physical={uniforms:Yn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const bc={r:0,b:0,g:0},Ys=new La,VA=new _n;function kA(o,e,i,s,l,u,h){const d=new we(0);let p=u===!0?0:1,m,_,g=null,S=0,M=null;function T(P){let C=P.isScene===!0?P.background:null;return C&&C.isTexture&&(C=(P.backgroundBlurriness>0?i:e).get(C)),C}function A(P){let C=!1;const I=T(P);I===null?x(d,p):I&&I.isColor&&(x(I,1),C=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,h):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||C)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(P,C){const I=T(C);I&&(I.isCubeTexture||I.mapping===Hc)?(_===void 0&&(_=new on(new Dl(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:po($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,L,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Ys.copy(C.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),_.material.uniforms.envMap.value=I,_.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(VA.makeRotationFromEuler(Ys)),_.material.toneMapped=De.getTransfer(I.colorSpace)!==ke,(g!==I||S!==I.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=I,S=I.version,M=o.toneMapping),_.layers.enableAll(),P.unshift(_,_.geometry,_.material,0,0,null)):I&&I.isTexture&&(m===void 0&&(m=new on(new Ul(2,2),new jn({name:"BackgroundMaterial",uniforms:po($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=I,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.toneMapped=De.getTransfer(I.colorSpace)!==ke,I.matrixAutoUpdate===!0&&I.updateMatrix(),m.material.uniforms.uvTransform.value.copy(I.matrix),(g!==I||S!==I.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,g=I,S=I.version,M=o.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function x(P,C){P.getRGB(bc,Jx(o)),s.buffers.color.setClear(bc.r,bc.g,bc.b,C,h)}function N(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,C=1){d.set(P),p=C,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,x(d,p)},render:A,addToRenderList:y,dispose:N}}function XA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let u=l,h=!1;function d(w,k,at,ct,gt){let ut=!1;const Y=g(ct,at,k);u!==Y&&(u=Y,m(u.object)),ut=M(w,ct,at,gt),ut&&T(w,ct,at,gt),gt!==null&&e.update(gt,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,C(w,k,at,ct),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(gt).buffer))}function p(){return o.createVertexArray()}function m(w){return o.bindVertexArray(w)}function _(w){return o.deleteVertexArray(w)}function g(w,k,at){const ct=at.wireframe===!0;let gt=s[w.id];gt===void 0&&(gt={},s[w.id]=gt);let ut=gt[k.id];ut===void 0&&(ut={},gt[k.id]=ut);let Y=ut[ct];return Y===void 0&&(Y=S(p()),ut[ct]=Y),Y}function S(w){const k=[],at=[],ct=[];for(let gt=0;gt<i;gt++)k[gt]=0,at[gt]=0,ct[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:at,attributeDivisors:ct,object:w,attributes:{},index:null}}function M(w,k,at,ct){const gt=u.attributes,ut=k.attributes;let Y=0;const st=at.getAttributes();for(const K in st)if(st[K].location>=0){const yt=gt[K];let Vt=ut[K];if(Vt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Vt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Vt=w.instanceColor)),yt===void 0||yt.attribute!==Vt||Vt&&yt.data!==Vt.data)return!0;Y++}return u.attributesNum!==Y||u.index!==ct}function T(w,k,at,ct){const gt={},ut=k.attributes;let Y=0;const st=at.getAttributes();for(const K in st)if(st[K].location>=0){let yt=ut[K];yt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(yt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(yt=w.instanceColor));const Vt={};Vt.attribute=yt,yt&&yt.data&&(Vt.data=yt.data),gt[K]=Vt,Y++}u.attributes=gt,u.attributesNum=Y,u.index=ct}function A(){const w=u.newAttributes;for(let k=0,at=w.length;k<at;k++)w[k]=0}function y(w){x(w,0)}function x(w,k){const at=u.newAttributes,ct=u.enabledAttributes,gt=u.attributeDivisors;at[w]=1,ct[w]===0&&(o.enableVertexAttribArray(w),ct[w]=1),gt[w]!==k&&(o.vertexAttribDivisor(w,k),gt[w]=k)}function N(){const w=u.newAttributes,k=u.enabledAttributes;for(let at=0,ct=k.length;at<ct;at++)k[at]!==w[at]&&(o.disableVertexAttribArray(at),k[at]=0)}function P(w,k,at,ct,gt,ut,Y){Y===!0?o.vertexAttribIPointer(w,k,at,gt,ut):o.vertexAttribPointer(w,k,at,ct,gt,ut)}function C(w,k,at,ct){A();const gt=ct.attributes,ut=at.getAttributes(),Y=k.defaultAttributeValues;for(const st in ut){const K=ut[st];if(K.location>=0){let xt=gt[st];if(xt===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){const yt=xt.normalized,Vt=xt.itemSize,le=e.get(xt);if(le===void 0)continue;const Re=le.buffer,B=le.type,ft=le.bytesPerElement,$=B===o.INT||B===o.UNSIGNED_INT||xt.gpuType===Wp;if(xt.isInterleavedBufferAttribute){const it=xt.data,Et=it.stride,Lt=xt.offset;if(it.isInstancedInterleavedBuffer){for(let Ct=0;Ct<K.locationSize;Ct++)x(K.location+Ct,it.meshPerAttribute);w.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ct=0;Ct<K.locationSize;Ct++)y(K.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Re);for(let Ct=0;Ct<K.locationSize;Ct++)P(K.location+Ct,Vt/K.locationSize,B,yt,Et*ft,(Lt+Vt/K.locationSize*Ct)*ft,$)}else{if(xt.isInstancedBufferAttribute){for(let it=0;it<K.locationSize;it++)x(K.location+it,xt.meshPerAttribute);w.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let it=0;it<K.locationSize;it++)y(K.location+it);o.bindBuffer(o.ARRAY_BUFFER,Re);for(let it=0;it<K.locationSize;it++)P(K.location+it,Vt/K.locationSize,B,yt,Vt*ft,Vt/K.locationSize*it*ft,$)}}else if(Y!==void 0){const yt=Y[st];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(K.location,yt);break;case 3:o.vertexAttrib3fv(K.location,yt);break;case 4:o.vertexAttrib4fv(K.location,yt);break;default:o.vertexAttrib1fv(K.location,yt)}}}}N()}function I(){V();for(const w in s){const k=s[w];for(const at in k){const ct=k[at];for(const gt in ct)_(ct[gt].object),delete ct[gt];delete k[at]}delete s[w]}}function F(w){if(s[w.id]===void 0)return;const k=s[w.id];for(const at in k){const ct=k[at];for(const gt in ct)_(ct[gt].object),delete ct[gt];delete k[at]}delete s[w.id]}function L(w){for(const k in s){const at=s[k];if(at[w.id]===void 0)continue;const ct=at[w.id];for(const gt in ct)_(ct[gt].object),delete ct[gt];delete at[w.id]}}function V(){D(),h=!0,u!==l&&(u=l,m(u.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:F,releaseStatesOfProgram:L,initAttributes:A,enableAttribute:y,disableUnusedAttributes:N}}function qA(o,e,i){let s;function l(m){s=m}function u(m,_){o.drawArrays(s,m,_),i.update(_,s,1)}function h(m,_,g){g!==0&&(o.drawArraysInstanced(s,m,_,g),i.update(_,s,g))}function d(m,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,g);let M=0;for(let T=0;T<g;T++)M+=_[T];i.update(M,s,1)}function p(m,_,g,S){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)h(m[T],_[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,_,0,S,0,g);let T=0;for(let A=0;A<g;A++)T+=_[A]*S[A];i.update(T,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function YA(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Bi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const V=L===wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Na&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ra&&!V)}function p(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=T>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:N,maxVaryings:P,maxFragmentUniforms:C,vertexTextures:I,maxSamples:F}}function WA(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new js,d=new me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,S){const M=g.length!==0||S||s!==0||l;return l=S,s=g.length,M},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,S){i=_(g,S,0)},this.setState=function(g,S,M){const T=g.clippingPlanes,A=g.clipIntersection,y=g.clipShadows,x=o.get(g);if(!l||T===null||T.length===0||u&&!y)u?_(null):m();else{const N=u?0:s,P=N*4;let C=x.clippingState||null;p.value=C,C=_(T,S,P,M);for(let I=0;I!==P;++I)C[I]=i[I];x.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(g,S,M,T){const A=g!==null?g.length:0;let y=null;if(A!==0){if(y=p.value,T!==!0||y===null){const x=M+A*4,N=S.matrixWorldInverse;d.getNormalMatrix(N),(y===null||y.length<x)&&(y=new Float32Array(x));for(let P=0,C=M;P!==A;++P,C+=4)h.copy(g[P]).applyMatrix4(N,d),h.normal.toArray(y,C),y[C+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function jA(o){let e=new WeakMap;function i(h,d){return d===cp?h.mapping=co:d===fp&&(h.mapping=fo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===cp||d===fp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new qT(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const oo=4,$v=[.125,.215,.35,.446,.526,.582],Qs=20,Zd=new em,tx=new we;let Kd=null,Qd=0,Jd=0,$d=!1;const Zs=(1+Math.sqrt(5))/2,ao=1/Zs,ex=[new rt(-Zs,ao,0),new rt(Zs,ao,0),new rt(-ao,0,Zs),new rt(ao,0,Zs),new rt(0,Zs,-ao),new rt(0,Zs,ao),new rt(-1,1,-1),new rt(1,1,-1),new rt(-1,1,1),new rt(1,1,1)],ZA=new rt;class nx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=ZA}=u;Kd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ax(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kd,Qd,Jd),this._renderer.xr.enabled=$d,e.scissorTest=!1,Ac(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ta,minFilter:ta,generateMipmaps:!1,type:wa,format:Bi,colorSpace:ho,depthBuffer:!1},l=ix(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ix(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KA(u)),this._blurMaterial=QA(u,e,i)}return l}_compileMaterial(e){const i=new on(this._lodPlanes[0],e);this._renderer.compile(i,Zd)}_sceneToCubeUV(e,i,s,l,u){const p=new zi(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,S=g.autoClear,M=g.toneMapping;g.getClearColor(tx),g.toneMapping=gs,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null));const A=new Ai({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),y=new on(new Dl,A);let x=!1;const N=e.background;N?N.isColor&&(A.color.copy(N),e.background=null,x=!0):(A.color.copy(tx),x=!0);for(let P=0;P<6;P++){const C=P%3;C===0?(p.up.set(0,m[P],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+_[P],u.y,u.z)):C===1?(p.up.set(0,0,m[P]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+_[P],u.z)):(p.up.set(0,m[P],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+_[P]));const I=this._cubeSize;Ac(l,C*I,P>2?I:0,I,I),g.setRenderTarget(l),x&&g.render(y,p),g.render(e,p)}y.geometry.dispose(),y.material.dispose(),g.toneMapping=M,g.autoClear=S,e.background=N}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===co||e.mapping===fo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=sx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ax());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new on(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;Ac(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Zd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=ex[(l-u-1)%ex.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new on(this._lodPlanes[l],m),S=m.uniforms,M=this._sizeLods[s]-1,T=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Qs-1),A=u/T,y=isFinite(u)?1+Math.floor(_*A):Qs;y>Qs&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Qs}`);const x=[];let N=0;for(let L=0;L<Qs;++L){const V=L/A,D=Math.exp(-V*V/2);x.push(D),L===0?N+=D:L<y&&(N+=2*D)}for(let L=0;L<x.length;L++)x[L]=x[L]/N;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=x,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:P}=this;S.dTheta.value=T,S.mipInt.value=P-s;const C=this._sizeLods[l],I=3*C*(l>P-oo?l-P+oo:0),F=4*(this._cubeSize-C);Ac(i,I,F,3*C,2*C),p.setRenderTarget(i),p.render(g,Zd)}}function KA(o){const e=[],i=[],s=[];let l=o;const u=o-oo+1+$v.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-oo?p=$v[h-o+oo-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),_=-m,g=1+m,S=[_,_,g,_,g,g,_,_,g,g,_,g],M=6,T=6,A=3,y=2,x=1,N=new Float32Array(A*T*M),P=new Float32Array(y*T*M),C=new Float32Array(x*T*M);for(let F=0;F<M;F++){const L=F%3*2/3-1,V=F>2?0:-1,D=[L,V,0,L+2/3,V,0,L+2/3,V+1,0,L,V,0,L+2/3,V+1,0,L,V+1,0];N.set(D,A*T*F),P.set(S,y*T*F);const w=[F,F,F,F,F,F];C.set(w,x*T*F)}const I=new na;I.setAttribute("position",new Hi(N,A)),I.setAttribute("uv",new Hi(P,y)),I.setAttribute("faceIndex",new Hi(C,x)),e.push(I),l>oo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function ix(o,e,i){const s=new Fi(o,e,i);return s.texture.mapping=Hc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ac(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function QA(o,e,i){const s=new Float32Array(Qs),l=new rt(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:nm(),fragmentShader:`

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
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function ax(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nm(),fragmentShader:`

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
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function sx(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function nm(){return`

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
	`}function JA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===cp||p===fp,_=p===co||p===fo;if(m||_){let g=e.get(d);const S=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new nx(o)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return m&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new nx(o)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function $A(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Tl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function tR(o,e,i,s){const l={},u=new WeakMap;function h(g){const S=g.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete l[S.id];const M=u.get(S);M&&(e.remove(M),u.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(g,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function p(g){const S=g.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function m(g){const S=[],M=g.index,T=g.attributes.position;let A=0;if(M!==null){const N=M.array;A=M.version;for(let P=0,C=N.length;P<C;P+=3){const I=N[P+0],F=N[P+1],L=N[P+2];S.push(I,F,F,L,L,I)}}else if(T!==void 0){const N=T.array;A=T.version;for(let P=0,C=N.length/3-1;P<C;P+=3){const I=P+0,F=P+1,L=P+2;S.push(I,F,F,L,L,I)}}else return;const y=new(qx(S)?Qx:Kx)(S,1);y.version=A;const x=u.get(g);x&&e.remove(x),u.set(g,y)}function _(g){const S=u.get(g);if(S){const M=g.index;M!==null&&S.version<M.version&&m(g)}else m(g);return u.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function eR(o,e,i){let s;function l(S){s=S}let u,h;function d(S){u=S.type,h=S.bytesPerElement}function p(S,M){o.drawElements(s,M,u,S*h),i.update(M,s,1)}function m(S,M,T){T!==0&&(o.drawElementsInstanced(s,M,u,S*h,T),i.update(M,s,T))}function _(S,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,u,S,0,T);let y=0;for(let x=0;x<T;x++)y+=M[x];i.update(y,s,1)}function g(S,M,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<S.length;x++)m(S[x]/h,M[x],A[x]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,u,S,0,A,0,T);let x=0;for(let N=0;N<T;N++)x+=M[N]*A[N];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function nR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function iR(o,e,i){const s=new WeakMap,l=new un;function u(h,d,p){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let S=s.get(d);if(S===void 0||S.count!==g){let w=function(){V.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var M=w;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let C=0;T===!0&&(C=1),A===!0&&(C=2),y===!0&&(C=3);let I=d.attributes.position.count*C,F=1;I>e.maxTextureSize&&(F=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const L=new Float32Array(I*F*4*g),V=new Yx(L,I,F,g);V.type=Ra,V.needsUpdate=!0;const D=C*4;for(let k=0;k<g;k++){const at=x[k],ct=N[k],gt=P[k],ut=I*F*4*k;for(let Y=0;Y<at.count;Y++){const st=Y*D;T===!0&&(l.fromBufferAttribute(at,Y),L[ut+st+0]=l.x,L[ut+st+1]=l.y,L[ut+st+2]=l.z,L[ut+st+3]=0),A===!0&&(l.fromBufferAttribute(ct,Y),L[ut+st+4]=l.x,L[ut+st+5]=l.y,L[ut+st+6]=l.z,L[ut+st+7]=0),y===!0&&(l.fromBufferAttribute(gt,Y),L[ut+st+8]=l.x,L[ut+st+9]=l.y,L[ut+st+10]=l.z,L[ut+st+11]=gt.itemSize===4?l.w:1)}}S={count:g,texture:V,size:new xe(I,F)},s.set(d,S),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<m.length;y++)T+=m[y];const A=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:u}}function aR(o,e,i,s){let l=new WeakMap;function u(p){const m=s.render.frame,_=p.geometry,g=e.get(p,_);if(l.get(g)!==m&&(e.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==m&&(S.update(),l.set(S,m))}return g}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:u,dispose:h}}const rS=new Fn,rx=new iS(1,1),oS=new Yx,lS=new wT,uS=new tS,ox=[],lx=[],ux=new Float32Array(16),cx=new Float32Array(9),fx=new Float32Array(4);function _o(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=ox[l];if(u===void 0&&(u=new Float32Array(l),ox[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function yn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Mn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Vc(o,e){let i=lx[e];i===void 0&&(i=new Int32Array(e),lx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function sR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function rR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2fv(this.addr,e),Mn(i,e)}}function oR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(yn(i,e))return;o.uniform3fv(this.addr,e),Mn(i,e)}}function lR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4fv(this.addr,e),Mn(i,e)}}function uR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Mn(i,e)}else{if(yn(i,s))return;fx.set(s),o.uniformMatrix2fv(this.addr,!1,fx),Mn(i,s)}}function cR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Mn(i,e)}else{if(yn(i,s))return;cx.set(s),o.uniformMatrix3fv(this.addr,!1,cx),Mn(i,s)}}function fR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Mn(i,e)}else{if(yn(i,s))return;ux.set(s),o.uniformMatrix4fv(this.addr,!1,ux),Mn(i,s)}}function hR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function dR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2iv(this.addr,e),Mn(i,e)}}function pR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;o.uniform3iv(this.addr,e),Mn(i,e)}}function mR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4iv(this.addr,e),Mn(i,e)}}function gR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function _R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2uiv(this.addr,e),Mn(i,e)}}function vR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;o.uniform3uiv(this.addr,e),Mn(i,e)}}function xR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4uiv(this.addr,e),Mn(i,e)}}function SR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(rx.compareFunction=Xx,u=rx):u=rS,i.setTexture2D(e||u,l)}function yR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||lS,l)}function MR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||uS,l)}function ER(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||oS,l)}function TR(o){switch(o){case 5126:return sR;case 35664:return rR;case 35665:return oR;case 35666:return lR;case 35674:return uR;case 35675:return cR;case 35676:return fR;case 5124:case 35670:return hR;case 35667:case 35671:return dR;case 35668:case 35672:return pR;case 35669:case 35673:return mR;case 5125:return gR;case 36294:return _R;case 36295:return vR;case 36296:return xR;case 35678:case 36198:case 36298:case 36306:case 35682:return SR;case 35679:case 36299:case 36307:return yR;case 35680:case 36300:case 36308:case 36293:return MR;case 36289:case 36303:case 36311:case 36292:return ER}}function bR(o,e){o.uniform1fv(this.addr,e)}function AR(o,e){const i=_o(e,this.size,2);o.uniform2fv(this.addr,i)}function RR(o,e){const i=_o(e,this.size,3);o.uniform3fv(this.addr,i)}function CR(o,e){const i=_o(e,this.size,4);o.uniform4fv(this.addr,i)}function wR(o,e){const i=_o(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function DR(o,e){const i=_o(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function UR(o,e){const i=_o(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function NR(o,e){o.uniform1iv(this.addr,e)}function LR(o,e){o.uniform2iv(this.addr,e)}function OR(o,e){o.uniform3iv(this.addr,e)}function PR(o,e){o.uniform4iv(this.addr,e)}function zR(o,e){o.uniform1uiv(this.addr,e)}function IR(o,e){o.uniform2uiv(this.addr,e)}function BR(o,e){o.uniform3uiv(this.addr,e)}function FR(o,e){o.uniform4uiv(this.addr,e)}function HR(o,e,i){const s=this.cache,l=e.length,u=Vc(i,l);yn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||rS,u[h])}function GR(o,e,i){const s=this.cache,l=e.length,u=Vc(i,l);yn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||lS,u[h])}function VR(o,e,i){const s=this.cache,l=e.length,u=Vc(i,l);yn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||uS,u[h])}function kR(o,e,i){const s=this.cache,l=e.length,u=Vc(i,l);yn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||oS,u[h])}function XR(o){switch(o){case 5126:return bR;case 35664:return AR;case 35665:return RR;case 35666:return CR;case 35674:return wR;case 35675:return DR;case 35676:return UR;case 5124:case 35670:return NR;case 35667:case 35671:return LR;case 35668:case 35672:return OR;case 35669:case 35673:return PR;case 5125:return zR;case 36294:return IR;case 36295:return BR;case 36296:return FR;case 35678:case 36198:case 36298:case 36306:case 35682:return HR;case 35679:case 36299:case 36307:return GR;case 35680:case 36300:case 36308:case 36293:return VR;case 36289:case 36303:case 36311:case 36292:return kR}}class qR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=TR(i.type)}}class YR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=XR(i.type)}}class WR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const tp=/(\w+)(\])?(\[|\.)?/g;function hx(o,e){o.seq.push(e),o.map[e.id]=e}function jR(o,e,i){const s=o.name,l=s.length;for(tp.lastIndex=0;;){const u=tp.exec(s),h=tp.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){hx(i,m===void 0?new qR(d,o,e):new YR(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new WR(d),hx(i,g)),i=g}}}class Oc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);jR(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function dx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const ZR=37297;let KR=0;function QR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const px=new me;function JR(o){De._getMatrix(px,De.workingColorSpace,o);const e=`mat3( ${px.elements.map(i=>i.toFixed(4))} )`;switch(De.getTransfer(o)){case Ic:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function mx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+QR(o.getShaderSource(e),d)}else return u}function $R(o,e){const i=JR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function tC(o,e){let i;switch(e){case Cx:i="Linear";break;case wx:i="Reinhard";break;case Dx:i="Cineon";break;case Ux:i="ACESFilmic";break;case Lx:i="AgX";break;case Ox:i="Neutral";break;case Nx:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Rc=new rt;function eC(){De.getLuminanceCoefficients(Rc);const o=Rc.x.toFixed(4),e=Rc.y.toFixed(4),i=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function iC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function aC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function vl(o){return o!==""}function gx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _x(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(o){return o.replace(sC,oC)}const rC=new Map;function oC(o,e){let i=ge[e];if(i===void 0){const s=rC.get(e);if(s!==void 0)i=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Xp(i)}const lC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vx(o){return o.replace(lC,uC)}function uC(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function xx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ax?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===VE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function fC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case fo:e="ENVMAP_TYPE_CUBE";break;case Hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hC(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===fo&&(e="ENVMAP_MODE_REFRACTION"),e}function dC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Rx:e="ENVMAP_BLENDING_MULTIPLY";break;case oT:e="ENVMAP_BLENDING_MIX";break;case lT:e="ENVMAP_BLENDING_ADD";break}return e}function pC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function mC(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=cC(i),m=fC(i),_=hC(i),g=dC(i),S=pC(i),M=nC(i),T=iC(u),A=l.createProgram();let y,x,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vl).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vl).join(`
`),x.length>0&&(x+=`
`)):(y=[xx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),x=[xx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==gs?"#define TONE_MAPPING":"",i.toneMapping!==gs?ge.tonemapping_pars_fragment:"",i.toneMapping!==gs?tC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,$R("linearToOutputTexel",i.outputColorSpace),eC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),h=Xp(h),h=gx(h,i),h=_x(h,i),d=Xp(d),d=gx(d,i),d=_x(d,i),h=vx(h),d=vx(d),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",i.glslVersion===Nv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Nv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const P=N+y+h,C=N+x+d,I=dx(l,l.VERTEX_SHADER,P),F=dx(l,l.FRAGMENT_SHADER,C);l.attachShader(A,I),l.attachShader(A,F),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function L(k){if(o.debug.checkShaderErrors){const at=l.getProgramInfoLog(A)||"",ct=l.getShaderInfoLog(I)||"",gt=l.getShaderInfoLog(F)||"",ut=at.trim(),Y=ct.trim(),st=gt.trim();let K=!0,xt=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,I,F);else{const yt=mx(l,I,"vertex"),Vt=mx(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ut+`
`+yt+`
`+Vt)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(Y===""||st==="")&&(xt=!1);xt&&(k.diagnostics={runnable:K,programLog:ut,vertexShader:{log:Y,prefix:y},fragmentShader:{log:st,prefix:x}})}l.deleteShader(I),l.deleteShader(F),V=new Oc(l,A),D=aC(l,A)}let V;this.getUniforms=function(){return V===void 0&&L(this),V};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(A,ZR)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=KR++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=I,this.fragmentShader=F,this}let gC=0;class _C{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new vC(e),i.set(e,s)),s}}class vC{constructor(e){this.id=gC++,this.code=e,this.usedTimes=0}}function xC(o,e,i,s,l,u,h){const d=new jx,p=new _C,m=new Set,_=[],g=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return m.add(D),D===0?"uv":`uv${D}`}function y(D,w,k,at,ct){const gt=at.fog,ut=ct.geometry,Y=D.isMeshStandardMaterial?at.environment:null,st=(D.isMeshStandardMaterial?i:e).get(D.envMap||Y),K=st&&st.mapping===Hc?st.image.height:null,xt=T[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const yt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Vt=yt!==void 0?yt.length:0;let le=0;ut.morphAttributes.position!==void 0&&(le=1),ut.morphAttributes.normal!==void 0&&(le=2),ut.morphAttributes.color!==void 0&&(le=3);let Re,B,ft,$;if(xt){const Ee=$i[xt];Re=Ee.vertexShader,B=Ee.fragmentShader}else Re=D.vertexShader,B=D.fragmentShader,p.update(D),ft=p.getVertexShaderID(D),$=p.getFragmentShaderID(D);const it=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Lt=ct.isInstancedMesh===!0,Ct=ct.isBatchedMesh===!0,Tt=!!D.map,Wt=!!D.matcap,z=!!st,Xe=!!D.aoMap,re=!!D.lightMap,Jt=!!D.bumpMap,Ot=!!D.normalMap,ae=!!D.displacementMap,Ht=!!D.emissiveMap,ue=!!D.metalnessMap,We=!!D.roughnessMap,Ze=D.anisotropy>0,U=D.clearcoat>0,b=D.dispersion>0,et=D.iridescence>0,pt=D.sheen>0,St=D.transmission>0,ht=Ze&&!!D.anisotropyMap,Xt=U&&!!D.clearcoatMap,wt=U&&!!D.clearcoatNormalMap,Zt=U&&!!D.clearcoatRoughnessMap,Qt=et&&!!D.iridescenceMap,At=et&&!!D.iridescenceThicknessMap,Pt=pt&&!!D.sheenColorMap,ie=pt&&!!D.sheenRoughnessMap,Kt=!!D.specularMap,zt=!!D.specularColorMap,he=!!D.specularIntensityMap,G=St&&!!D.transmissionMap,Rt=St&&!!D.thicknessMap,Ut=!!D.gradientMap,kt=!!D.alphaMap,Mt=D.alphaTest>0,vt=!!D.alphaHash,jt=!!D.extensions;let fe=gs;D.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(fe=o.toneMapping);const qe={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:Re,fragmentShader:B,defines:D.defines,customVertexShaderID:ft,customFragmentShaderID:$,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Ct,batchingColor:Ct&&ct._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&ct.instanceColor!==null,instancingMorph:Lt&&ct.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:it===null?o.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ho,alphaToCoverage:!!D.alphaToCoverage,map:Tt,matcap:Wt,envMap:z,envMapMode:z&&st.mapping,envMapCubeUVHeight:K,aoMap:Xe,lightMap:re,bumpMap:Jt,normalMap:Ot,displacementMap:S&&ae,emissiveMap:Ht,normalMapObjectSpace:Ot&&D.normalMapType===dT,normalMapTangentSpace:Ot&&D.normalMapType===hT,metalnessMap:ue,roughnessMap:We,anisotropy:Ze,anisotropyMap:ht,clearcoat:U,clearcoatMap:Xt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Zt,dispersion:b,iridescence:et,iridescenceMap:Qt,iridescenceThicknessMap:At,sheen:pt,sheenColorMap:Pt,sheenRoughnessMap:ie,specularMap:Kt,specularColorMap:zt,specularIntensityMap:he,transmission:St,transmissionMap:G,thicknessMap:Rt,gradientMap:Ut,opaque:D.transparent===!1&&D.blending===er&&D.alphaToCoverage===!1,alphaMap:kt,alphaTest:Mt,alphaHash:vt,combine:D.combine,mapUv:Tt&&A(D.map.channel),aoMapUv:Xe&&A(D.aoMap.channel),lightMapUv:re&&A(D.lightMap.channel),bumpMapUv:Jt&&A(D.bumpMap.channel),normalMapUv:Ot&&A(D.normalMap.channel),displacementMapUv:ae&&A(D.displacementMap.channel),emissiveMapUv:Ht&&A(D.emissiveMap.channel),metalnessMapUv:ue&&A(D.metalnessMap.channel),roughnessMapUv:We&&A(D.roughnessMap.channel),anisotropyMapUv:ht&&A(D.anisotropyMap.channel),clearcoatMapUv:Xt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:wt&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:At&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:ie&&A(D.sheenRoughnessMap.channel),specularMapUv:Kt&&A(D.specularMap.channel),specularColorMapUv:zt&&A(D.specularColorMap.channel),specularIntensityMapUv:he&&A(D.specularIntensityMap.channel),transmissionMapUv:G&&A(D.transmissionMap.channel),thicknessMapUv:Rt&&A(D.thicknessMap.channel),alphaMapUv:kt&&A(D.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Ot||Ze),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:ct.isPoints===!0&&!!ut.attributes.uv&&(Tt||kt),fog:!!gt,useFog:D.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Et,skinning:ct.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:le,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:Tt&&D.map.isVideoTexture===!0&&De.getTransfer(D.map.colorSpace)===ke,decodeVideoTextureEmissive:Ht&&D.emissiveMap.isVideoTexture===!0&&De.getTransfer(D.emissiveMap.colorSpace)===ke,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Aa,flipSided:D.side===ei,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:jt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&D.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return qe.vertexUv1s=m.has(1),qe.vertexUv2s=m.has(2),qe.vertexUv3s=m.has(3),m.clear(),qe}function x(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const k in D.defines)w.push(k),w.push(D.defines[k]);return D.isRawShaderMaterial===!1&&(N(w,D),P(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function N(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function P(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function C(D){const w=T[D.type];let k;if(w){const at=$i[w];k=bl.clone(at.uniforms)}else k=D.uniforms;return k}function I(D,w){let k;for(let at=0,ct=_.length;at<ct;at++){const gt=_[at];if(gt.cacheKey===w){k=gt,++k.usedTimes;break}}return k===void 0&&(k=new mC(o,w,D,u),_.push(k)),k}function F(D){if(--D.usedTimes===0){const w=_.indexOf(D);_[w]=_[_.length-1],_.pop(),D.destroy()}}function L(D){p.remove(D)}function V(){p.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:C,acquireProgram:I,releaseProgram:F,releaseShaderCache:L,programs:_,dispose:V}}function SC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function yC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Sx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function yx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(g,S,M,T,A,y){let x=o[e];return x===void 0?(x={id:g.id,object:g,geometry:S,material:M,groupOrder:T,renderOrder:g.renderOrder,z:A,group:y},o[e]=x):(x.id=g.id,x.object=g,x.geometry=S,x.material=M,x.groupOrder=T,x.renderOrder=g.renderOrder,x.z=A,x.group=y),e++,x}function d(g,S,M,T,A,y){const x=h(g,S,M,T,A,y);M.transmission>0?s.push(x):M.transparent===!0?l.push(x):i.push(x)}function p(g,S,M,T,A,y){const x=h(g,S,M,T,A,y);M.transmission>0?s.unshift(x):M.transparent===!0?l.unshift(x):i.unshift(x)}function m(g,S){i.length>1&&i.sort(g||yC),s.length>1&&s.sort(S||Sx),l.length>1&&l.sort(S||Sx)}function _(){for(let g=e,S=o.length;g<S;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:p,finish:_,sort:m}}function MC(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new yx,o.set(s,[h])):l>=u.length?(h=new yx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function EC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new rt,color:new we};break;case"SpotLight":i={position:new rt,direction:new rt,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new rt,color:new we,distance:0,decay:0};break;case"HemisphereLight":i={direction:new rt,skyColor:new we,groundColor:new we};break;case"RectAreaLight":i={color:new we,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return o[e.id]=i,i}}}function TC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let bC=0;function AC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function RC(o){const e=new EC,i=TC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new rt);const l=new rt,u=new _n,h=new _n;function d(m){let _=0,g=0,S=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,T=0,A=0,y=0,x=0,N=0,P=0,C=0,I=0,F=0,L=0;m.sort(AC);for(let D=0,w=m.length;D<w;D++){const k=m[D],at=k.color,ct=k.intensity,gt=k.distance,ut=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)_+=at.r*ct,g+=at.g*ct,S+=at.b*ct;else if(k.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(k.sh.coefficients[Y],ct);L++}else if(k.isDirectionalLight){const Y=e.get(k);if(Y.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const st=k.shadow,K=i.get(k);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=ut,s.directionalShadowMatrix[M]=k.shadow.matrix,N++}s.directional[M]=Y,M++}else if(k.isSpotLight){const Y=e.get(k);Y.position.setFromMatrixPosition(k.matrixWorld),Y.color.copy(at).multiplyScalar(ct),Y.distance=gt,Y.coneCos=Math.cos(k.angle),Y.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Y.decay=k.decay,s.spot[A]=Y;const st=k.shadow;if(k.map&&(s.spotLightMap[I]=k.map,I++,st.updateMatrices(k),k.castShadow&&F++),s.spotLightMatrix[A]=st.matrix,k.castShadow){const K=i.get(k);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,s.spotShadow[A]=K,s.spotShadowMap[A]=ut,C++}A++}else if(k.isRectAreaLight){const Y=e.get(k);Y.color.copy(at).multiplyScalar(ct),Y.halfWidth.set(k.width*.5,0,0),Y.halfHeight.set(0,k.height*.5,0),s.rectArea[y]=Y,y++}else if(k.isPointLight){const Y=e.get(k);if(Y.color.copy(k.color).multiplyScalar(k.intensity),Y.distance=k.distance,Y.decay=k.decay,k.castShadow){const st=k.shadow,K=i.get(k);K.shadowIntensity=st.intensity,K.shadowBias=st.bias,K.shadowNormalBias=st.normalBias,K.shadowRadius=st.radius,K.shadowMapSize=st.mapSize,K.shadowCameraNear=st.camera.near,K.shadowCameraFar=st.camera.far,s.pointShadow[T]=K,s.pointShadowMap[T]=ut,s.pointShadowMatrix[T]=k.shadow.matrix,P++}s.point[T]=Y,T++}else if(k.isHemisphereLight){const Y=e.get(k);Y.skyColor.copy(k.color).multiplyScalar(ct),Y.groundColor.copy(k.groundColor).multiplyScalar(ct),s.hemi[x]=Y,x++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Bt.LTC_FLOAT_1,s.rectAreaLTC2=Bt.LTC_FLOAT_2):(s.rectAreaLTC1=Bt.LTC_HALF_1,s.rectAreaLTC2=Bt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=S;const V=s.hash;(V.directionalLength!==M||V.pointLength!==T||V.spotLength!==A||V.rectAreaLength!==y||V.hemiLength!==x||V.numDirectionalShadows!==N||V.numPointShadows!==P||V.numSpotShadows!==C||V.numSpotMaps!==I||V.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=y,s.point.length=T,s.hemi.length=x,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=C+I-F,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=L,V.directionalLength=M,V.pointLength=T,V.spotLength=A,V.rectAreaLength=y,V.hemiLength=x,V.numDirectionalShadows=N,V.numPointShadows=P,V.numSpotShadows=C,V.numSpotMaps=I,V.numLightProbes=L,s.version=bC++)}function p(m,_){let g=0,S=0,M=0,T=0,A=0;const y=_.matrixWorldInverse;for(let x=0,N=m.length;x<N;x++){const P=m[x];if(P.isDirectionalLight){const C=s.directional[g];C.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(y),g++}else if(P.isSpotLight){const C=s.spot[M];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(y),C.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(y),M++}else if(P.isRectAreaLight){const C=s.rectArea[T];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(y),h.identity(),u.copy(P.matrixWorld),u.premultiply(y),h.extractRotation(u),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),T++}else if(P.isPointLight){const C=s.point[S];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(y),S++}else if(P.isHemisphereLight){const C=s.hemi[A];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(y),A++}}}return{setup:d,setupView:p,state:s}}function Mx(o){const e=new RC(o),i=[],s=[];function l(_){m.camera=_,i.length=0,s.length=0}function u(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function p(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:h}}function CC(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new Mx(o),e.set(l,[d])):u>=h.length?(d=new Mx(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const wC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DC=`uniform sampler2D shadow_pass;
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
}`;function UC(o,e,i){let s=new eS;const l=new xe,u=new xe,h=new un,d=new $T({depthPacking:fT}),p=new tb,m={},_=i.maxTextureSize,g={[_s]:ei,[ei]:_s,[Aa]:Aa},S=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:wC,fragmentShader:DC}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new na;T.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new on(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ax;let x=this.type;this.render=function(F,L,V){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),at=o.state;at.setBlending(Ca),at.buffers.depth.getReversed()===!0?at.buffers.color.setClear(0,0,0,0):at.buffers.color.setClear(1,1,1,1),at.buffers.depth.setTest(!0),at.setScissorTest(!1);const ct=x!==Ta&&this.type===Ta,gt=x===Ta&&this.type!==Ta;for(let ut=0,Y=F.length;ut<Y;ut++){const st=F[ut],K=st.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const xt=K.getFrameExtents();if(l.multiply(xt),u.copy(K.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/xt.x),l.x=u.x*xt.x,K.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/xt.y),l.y=u.y*xt.y,K.mapSize.y=u.y)),K.map===null||ct===!0||gt===!0){const Vt=this.type!==Ta?{minFilter:Wn,magFilter:Wn}:{};K.map!==null&&K.map.dispose(),K.map=new Fi(l.x,l.y,Vt),K.map.texture.name=st.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const yt=K.getViewportCount();for(let Vt=0;Vt<yt;Vt++){const le=K.getViewport(Vt);h.set(u.x*le.x,u.y*le.y,u.x*le.z,u.y*le.w),at.viewport(h),K.updateMatrices(st,Vt),s=K.getFrustum(),C(L,V,K.camera,st,this.type)}K.isPointLightShadow!==!0&&this.type===Ta&&N(K,V),K.needsUpdate=!1}x=this.type,y.needsUpdate=!1,o.setRenderTarget(D,w,k)};function N(F,L){const V=e.update(A);S.defines.VSM_SAMPLES!==F.blurSamples&&(S.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Fi(l.x,l.y)),S.uniforms.shadow_pass.value=F.map.texture,S.uniforms.resolution.value=F.mapSize,S.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(L,null,V,S,A,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(L,null,V,M,A,null)}function P(F,L,V,D){let w=null;const k=V.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(k!==void 0)w=k;else if(w=V.isPointLight===!0?p:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const at=w.uuid,ct=L.uuid;let gt=m[at];gt===void 0&&(gt={},m[at]=gt);let ut=gt[ct];ut===void 0&&(ut=w.clone(),gt[ct]=ut,L.addEventListener("dispose",I)),w=ut}if(w.visible=L.visible,w.wireframe=L.wireframe,D===Ta?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:g[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,V.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const at=o.properties.get(w);at.light=V}return w}function C(F,L,V,D,w){if(F.visible===!1)return;if(F.layers.test(L.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Ta)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld);const ct=e.update(F),gt=F.material;if(Array.isArray(gt)){const ut=ct.groups;for(let Y=0,st=ut.length;Y<st;Y++){const K=ut[Y],xt=gt[K.materialIndex];if(xt&&xt.visible){const yt=P(F,xt,D,w);F.onBeforeShadow(o,F,L,V,ct,yt,K),o.renderBufferDirect(V,null,ct,yt,F,K),F.onAfterShadow(o,F,L,V,ct,yt,K)}}}else if(gt.visible){const ut=P(F,gt,D,w);F.onBeforeShadow(o,F,L,V,ct,ut,null),o.renderBufferDirect(V,null,ct,ut,F,null),F.onAfterShadow(o,F,L,V,ct,ut,null)}}const at=F.children;for(let ct=0,gt=at.length;ct<gt;ct++)C(at[ct],L,V,D,w)}function I(F){F.target.removeEventListener("dispose",I);for(const V in m){const D=m[V],w=F.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const NC={[ip]:ap,[sp]:lp,[rp]:up,[uo]:op,[ap]:ip,[lp]:sp,[up]:rp,[op]:uo};function LC(o,e){function i(){let G=!1;const Rt=new un;let Ut=null;const kt=new un(0,0,0,0);return{setMask:function(Mt){Ut!==Mt&&!G&&(o.colorMask(Mt,Mt,Mt,Mt),Ut=Mt)},setLocked:function(Mt){G=Mt},setClear:function(Mt,vt,jt,fe,qe){qe===!0&&(Mt*=fe,vt*=fe,jt*=fe),Rt.set(Mt,vt,jt,fe),kt.equals(Rt)===!1&&(o.clearColor(Mt,vt,jt,fe),kt.copy(Rt))},reset:function(){G=!1,Ut=null,kt.set(-1,0,0,0)}}}function s(){let G=!1,Rt=!1,Ut=null,kt=null,Mt=null;return{setReversed:function(vt){if(Rt!==vt){const jt=e.get("EXT_clip_control");vt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Rt=vt;const fe=Mt;Mt=null,this.setClear(fe)}},getReversed:function(){return Rt},setTest:function(vt){vt?it(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(vt){Ut!==vt&&!G&&(o.depthMask(vt),Ut=vt)},setFunc:function(vt){if(Rt&&(vt=NC[vt]),kt!==vt){switch(vt){case ip:o.depthFunc(o.NEVER);break;case ap:o.depthFunc(o.ALWAYS);break;case sp:o.depthFunc(o.LESS);break;case uo:o.depthFunc(o.LEQUAL);break;case rp:o.depthFunc(o.EQUAL);break;case op:o.depthFunc(o.GEQUAL);break;case lp:o.depthFunc(o.GREATER);break;case up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}kt=vt}},setLocked:function(vt){G=vt},setClear:function(vt){Mt!==vt&&(Rt&&(vt=1-vt),o.clearDepth(vt),Mt=vt)},reset:function(){G=!1,Ut=null,kt=null,Mt=null,Rt=!1}}}function l(){let G=!1,Rt=null,Ut=null,kt=null,Mt=null,vt=null,jt=null,fe=null,qe=null;return{setTest:function(Ee){G||(Ee?it(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(Ee){Rt!==Ee&&!G&&(o.stencilMask(Ee),Rt=Ee)},setFunc:function(Ee,en,vn){(Ut!==Ee||kt!==en||Mt!==vn)&&(o.stencilFunc(Ee,en,vn),Ut=Ee,kt=en,Mt=vn)},setOp:function(Ee,en,vn){(vt!==Ee||jt!==en||fe!==vn)&&(o.stencilOp(Ee,en,vn),vt=Ee,jt=en,fe=vn)},setLocked:function(Ee){G=Ee},setClear:function(Ee){qe!==Ee&&(o.clearStencil(Ee),qe=Ee)},reset:function(){G=!1,Rt=null,Ut=null,kt=null,Mt=null,vt=null,jt=null,fe=null,qe=null}}}const u=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let _={},g={},S=new WeakMap,M=[],T=null,A=!1,y=null,x=null,N=null,P=null,C=null,I=null,F=null,L=new we(0,0,0),V=0,D=!1,w=null,k=null,at=null,ct=null,gt=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,st=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=st>=1):K.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=st>=2);let xt=null,yt={};const Vt=o.getParameter(o.SCISSOR_BOX),le=o.getParameter(o.VIEWPORT),Re=new un().fromArray(Vt),B=new un().fromArray(le);function ft(G,Rt,Ut,kt){const Mt=new Uint8Array(4),vt=o.createTexture();o.bindTexture(G,vt),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<Ut;jt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,kt,0,o.RGBA,o.UNSIGNED_BYTE,Mt):o.texImage2D(Rt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Mt);return vt}const $={};$[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),it(o.DEPTH_TEST),h.setFunc(uo),Jt(!1),Ot(Rv),it(o.CULL_FACE),Xe(Ca);function it(G){_[G]!==!0&&(o.enable(G),_[G]=!0)}function Et(G){_[G]!==!1&&(o.disable(G),_[G]=!1)}function Lt(G,Rt){return g[G]!==Rt?(o.bindFramebuffer(G,Rt),g[G]=Rt,G===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Rt),G===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ct(G,Rt){let Ut=M,kt=!1;if(G){Ut=S.get(Rt),Ut===void 0&&(Ut=[],S.set(Rt,Ut));const Mt=G.textures;if(Ut.length!==Mt.length||Ut[0]!==o.COLOR_ATTACHMENT0){for(let vt=0,jt=Mt.length;vt<jt;vt++)Ut[vt]=o.COLOR_ATTACHMENT0+vt;Ut.length=Mt.length,kt=!0}}else Ut[0]!==o.BACK&&(Ut[0]=o.BACK,kt=!0);kt&&o.drawBuffers(Ut)}function Tt(G){return T!==G?(o.useProgram(G),T=G,!0):!1}const Wt={[Ks]:o.FUNC_ADD,[XE]:o.FUNC_SUBTRACT,[qE]:o.FUNC_REVERSE_SUBTRACT};Wt[YE]=o.MIN,Wt[WE]=o.MAX;const z={[jE]:o.ZERO,[ZE]:o.ONE,[KE]:o.SRC_COLOR,[ep]:o.SRC_ALPHA,[nT]:o.SRC_ALPHA_SATURATE,[tT]:o.DST_COLOR,[JE]:o.DST_ALPHA,[QE]:o.ONE_MINUS_SRC_COLOR,[np]:o.ONE_MINUS_SRC_ALPHA,[eT]:o.ONE_MINUS_DST_COLOR,[$E]:o.ONE_MINUS_DST_ALPHA,[iT]:o.CONSTANT_COLOR,[aT]:o.ONE_MINUS_CONSTANT_COLOR,[sT]:o.CONSTANT_ALPHA,[rT]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(G,Rt,Ut,kt,Mt,vt,jt,fe,qe,Ee){if(G===Ca){A===!0&&(Et(o.BLEND),A=!1);return}if(A===!1&&(it(o.BLEND),A=!0),G!==kE){if(G!==y||Ee!==D){if((x!==Ks||C!==Ks)&&(o.blendEquation(o.FUNC_ADD),x=Ks,C=Ks),Ee)switch(G){case er:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ba:o.blendFunc(o.ONE,o.ONE);break;case Cv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case wv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case er:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ba:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Cv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}N=null,P=null,I=null,F=null,L.set(0,0,0),V=0,y=G,D=Ee}return}Mt=Mt||Rt,vt=vt||Ut,jt=jt||kt,(Rt!==x||Mt!==C)&&(o.blendEquationSeparate(Wt[Rt],Wt[Mt]),x=Rt,C=Mt),(Ut!==N||kt!==P||vt!==I||jt!==F)&&(o.blendFuncSeparate(z[Ut],z[kt],z[vt],z[jt]),N=Ut,P=kt,I=vt,F=jt),(fe.equals(L)===!1||qe!==V)&&(o.blendColor(fe.r,fe.g,fe.b,qe),L.copy(fe),V=qe),y=G,D=!1}function re(G,Rt){G.side===Aa?Et(o.CULL_FACE):it(o.CULL_FACE);let Ut=G.side===ei;Rt&&(Ut=!Ut),Jt(Ut),G.blending===er&&G.transparent===!1?Xe(Ca):Xe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),u.setMask(G.colorWrite);const kt=G.stencilWrite;d.setTest(kt),kt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ht(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?it(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(G){w!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),w=G)}function Ot(G){G!==HE?(it(o.CULL_FACE),G!==k&&(G===Rv?o.cullFace(o.BACK):G===GE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),k=G}function ae(G){G!==at&&(Y&&o.lineWidth(G),at=G)}function Ht(G,Rt,Ut){G?(it(o.POLYGON_OFFSET_FILL),(ct!==Rt||gt!==Ut)&&(o.polygonOffset(Rt,Ut),ct=Rt,gt=Ut)):Et(o.POLYGON_OFFSET_FILL)}function ue(G){G?it(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function We(G){G===void 0&&(G=o.TEXTURE0+ut-1),xt!==G&&(o.activeTexture(G),xt=G)}function Ze(G,Rt,Ut){Ut===void 0&&(xt===null?Ut=o.TEXTURE0+ut-1:Ut=xt);let kt=yt[Ut];kt===void 0&&(kt={type:void 0,texture:void 0},yt[Ut]=kt),(kt.type!==G||kt.texture!==Rt)&&(xt!==Ut&&(o.activeTexture(Ut),xt=Ut),o.bindTexture(G,Rt||$[G]),kt.type=G,kt.texture=Rt)}function U(){const G=yt[xt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qt(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(G){Re.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Re.copy(G))}function ie(G){B.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),B.copy(G))}function Kt(G,Rt){let Ut=m.get(Rt);Ut===void 0&&(Ut=new WeakMap,m.set(Rt,Ut));let kt=Ut.get(G);kt===void 0&&(kt=o.getUniformBlockIndex(Rt,G.name),Ut.set(G,kt))}function zt(G,Rt){const kt=m.get(Rt).get(G);p.get(Rt)!==kt&&(o.uniformBlockBinding(Rt,kt,G.__bindingPointIndex),p.set(Rt,kt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},xt=null,yt={},g={},S=new WeakMap,M=[],T=null,A=!1,y=null,x=null,N=null,P=null,C=null,I=null,F=null,L=new we(0,0,0),V=0,D=!1,w=null,k=null,at=null,ct=null,gt=null,Re.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:it,disable:Et,bindFramebuffer:Lt,drawBuffers:Ct,useProgram:Tt,setBlending:Xe,setMaterial:re,setFlipSided:Jt,setCullFace:Ot,setLineWidth:ae,setPolygonOffset:Ht,setScissorTest:ue,activeTexture:We,bindTexture:Ze,unbindTexture:U,compressedTexImage2D:b,compressedTexImage3D:et,texImage2D:Qt,texImage3D:At,updateUBOMapping:Kt,uniformBlockBinding:zt,texStorage2D:wt,texStorage3D:Zt,texSubImage2D:pt,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:Xt,scissor:Pt,viewport:ie,reset:he}}function OC(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new xe,_=new WeakMap;let g;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(U,b){return M?new OffscreenCanvas(U,b):El("canvas")}function A(U,b,et){let pt=1;const St=Ze(U);if((St.width>et||St.height>et)&&(pt=et/Math.max(St.width,St.height)),pt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ht=Math.floor(pt*St.width),Xt=Math.floor(pt*St.height);g===void 0&&(g=T(ht,Xt));const wt=b?T(ht,Xt):g;return wt.width=ht,wt.height=Xt,wt.getContext("2d").drawImage(U,0,0,ht,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ht+"x"+Xt+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),U;return U}function y(U){return U.generateMipmaps}function x(U){o.generateMipmap(U)}function N(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(U,b,et,pt,St=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ht=b;if(b===o.RED&&(et===o.FLOAT&&(ht=o.R32F),et===o.HALF_FLOAT&&(ht=o.R16F),et===o.UNSIGNED_BYTE&&(ht=o.R8)),b===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ht=o.R8UI),et===o.UNSIGNED_SHORT&&(ht=o.R16UI),et===o.UNSIGNED_INT&&(ht=o.R32UI),et===o.BYTE&&(ht=o.R8I),et===o.SHORT&&(ht=o.R16I),et===o.INT&&(ht=o.R32I)),b===o.RG&&(et===o.FLOAT&&(ht=o.RG32F),et===o.HALF_FLOAT&&(ht=o.RG16F),et===o.UNSIGNED_BYTE&&(ht=o.RG8)),b===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ht=o.RG8UI),et===o.UNSIGNED_SHORT&&(ht=o.RG16UI),et===o.UNSIGNED_INT&&(ht=o.RG32UI),et===o.BYTE&&(ht=o.RG8I),et===o.SHORT&&(ht=o.RG16I),et===o.INT&&(ht=o.RG32I)),b===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),et===o.UNSIGNED_INT&&(ht=o.RGB32UI),et===o.BYTE&&(ht=o.RGB8I),et===o.SHORT&&(ht=o.RGB16I),et===o.INT&&(ht=o.RGB32I)),b===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),et===o.UNSIGNED_INT&&(ht=o.RGBA32UI),et===o.BYTE&&(ht=o.RGBA8I),et===o.SHORT&&(ht=o.RGBA16I),et===o.INT&&(ht=o.RGBA32I)),b===o.RGB&&(et===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),b===o.RGBA){const Xt=St?Ic:De.getTransfer(pt);et===o.FLOAT&&(ht=o.RGBA32F),et===o.HALF_FLOAT&&(ht=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ht=Xt===ke?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function C(U,b){let et;return U?b===null||b===nr||b===Sl?et=o.DEPTH24_STENCIL8:b===Ra?et=o.DEPTH32F_STENCIL8:b===xl&&(et=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===nr||b===Sl?et=o.DEPTH_COMPONENT24:b===Ra?et=o.DEPTH_COMPONENT32F:b===xl&&(et=o.DEPTH_COMPONENT16),et}function I(U,b){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==Wn&&U.minFilter!==ta?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function F(U){const b=U.target;b.removeEventListener("dispose",F),V(b),b.isVideoTexture&&_.delete(b)}function L(U){const b=U.target;b.removeEventListener("dispose",L),w(b)}function V(U){const b=s.get(U);if(b.__webglInit===void 0)return;const et=U.source,pt=S.get(et);if(pt){const St=pt[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(U),Object.keys(pt).length===0&&S.delete(et)}s.remove(U)}function D(U){const b=s.get(U);o.deleteTexture(b.__webglTexture);const et=U.source,pt=S.get(et);delete pt[b.__cacheKey],h.memory.textures--}function w(U){const b=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(b.__webglFramebuffer[pt]))for(let St=0;St<b.__webglFramebuffer[pt].length;St++)o.deleteFramebuffer(b.__webglFramebuffer[pt][St]);else o.deleteFramebuffer(b.__webglFramebuffer[pt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[pt])}else{if(Array.isArray(b.__webglFramebuffer))for(let pt=0;pt<b.__webglFramebuffer.length;pt++)o.deleteFramebuffer(b.__webglFramebuffer[pt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pt=0;pt<b.__webglColorRenderbuffer.length;pt++)b.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[pt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const et=U.textures;for(let pt=0,St=et.length;pt<St;pt++){const ht=s.get(et[pt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),h.memory.textures--),s.remove(et[pt])}s.remove(U)}let k=0;function at(){k=0}function ct(){const U=k;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),k+=1,U}function gt(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function ut(U,b){const et=s.get(U);if(U.isVideoTexture&&ue(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&et.__version!==U.version){const pt=U.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(et,U,b);return}}else U.isExternalTexture&&(et.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+b)}function Y(U,b){const et=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&et.__version!==U.version){$(et,U,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+b)}function st(U,b){const et=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&et.__version!==U.version){$(et,U,b);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+b)}function K(U,b){const et=s.get(U);if(U.version>0&&et.__version!==U.version){it(et,U,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+b)}const xt={[hp]:o.REPEAT,[Js]:o.CLAMP_TO_EDGE,[dp]:o.MIRRORED_REPEAT},yt={[Wn]:o.NEAREST,[uT]:o.NEAREST_MIPMAP_NEAREST,[sc]:o.NEAREST_MIPMAP_LINEAR,[ta]:o.LINEAR,[Ed]:o.LINEAR_MIPMAP_NEAREST,[$s]:o.LINEAR_MIPMAP_LINEAR},Vt={[pT]:o.NEVER,[ST]:o.ALWAYS,[mT]:o.LESS,[Xx]:o.LEQUAL,[gT]:o.EQUAL,[xT]:o.GEQUAL,[_T]:o.GREATER,[vT]:o.NOTEQUAL};function le(U,b){if(b.type===Ra&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ta||b.magFilter===Ed||b.magFilter===sc||b.magFilter===$s||b.minFilter===ta||b.minFilter===Ed||b.minFilter===sc||b.minFilter===$s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,xt[b.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,xt[b.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,xt[b.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,yt[b.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,yt[b.minFilter]),b.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==sc&&b.minFilter!==$s||b.type===Ra&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function Re(U,b){let et=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",F));const pt=b.source;let St=S.get(pt);St===void 0&&(St={},S.set(pt,St));const ht=gt(b);if(ht!==U.__cacheKey){St[ht]===void 0&&(St[ht]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),St[ht].usedTimes++;const Xt=St[U.__cacheKey];Xt!==void 0&&(St[U.__cacheKey].usedTimes--,Xt.usedTimes===0&&D(b)),U.__cacheKey=ht,U.__webglTexture=St[ht].texture}return et}function B(U,b,et){return Math.floor(Math.floor(U/et)/b)}function ft(U,b,et,pt){const ht=U.updateRanges;if(ht.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,et,pt,b.data);else{ht.sort((At,Pt)=>At.start-Pt.start);let Xt=0;for(let At=1;At<ht.length;At++){const Pt=ht[Xt],ie=ht[At],Kt=Pt.start+Pt.count,zt=B(ie.start,b.width,4),he=B(Pt.start,b.width,4);ie.start<=Kt+1&&zt===he&&B(ie.start+ie.count-1,b.width,4)===zt?Pt.count=Math.max(Pt.count,ie.start+ie.count-Pt.start):(++Xt,ht[Xt]=ie)}ht.length=Xt+1;const wt=o.getParameter(o.UNPACK_ROW_LENGTH),Zt=o.getParameter(o.UNPACK_SKIP_PIXELS),Qt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let At=0,Pt=ht.length;At<Pt;At++){const ie=ht[At],Kt=Math.floor(ie.start/4),zt=Math.ceil(ie.count/4),he=Kt%b.width,G=Math.floor(Kt/b.width),Rt=zt,Ut=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,G),i.texSubImage2D(o.TEXTURE_2D,0,he,G,Rt,Ut,et,pt,b.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,wt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Zt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Qt)}}function $(U,b,et){let pt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pt=o.TEXTURE_3D);const St=Re(U,b),ht=b.source;i.bindTexture(pt,U.__webglTexture,o.TEXTURE0+et);const Xt=s.get(ht);if(ht.version!==Xt.__version||St===!0){i.activeTexture(o.TEXTURE0+et);const wt=De.getPrimaries(De.workingColorSpace),Zt=b.colorSpace===ps?null:De.getPrimaries(b.colorSpace),Qt=b.colorSpace===ps||wt===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let At=A(b.image,!1,l.maxTextureSize);At=We(b,At);const Pt=u.convert(b.format,b.colorSpace),ie=u.convert(b.type);let Kt=P(b.internalFormat,Pt,ie,b.colorSpace,b.isVideoTexture);le(pt,b);let zt;const he=b.mipmaps,G=b.isVideoTexture!==!0,Rt=Xt.__version===void 0||St===!0,Ut=ht.dataReady,kt=I(b,At);if(b.isDepthTexture)Kt=C(b.format===Ml,b.type),Rt&&(G?i.texStorage2D(o.TEXTURE_2D,1,Kt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Kt,At.width,At.height,0,Pt,ie,null));else if(b.isDataTexture)if(he.length>0){G&&Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Kt,he[0].width,he[0].height);for(let Mt=0,vt=he.length;Mt<vt;Mt++)zt=he[Mt],G?Ut&&i.texSubImage2D(o.TEXTURE_2D,Mt,0,0,zt.width,zt.height,Pt,ie,zt.data):i.texImage2D(o.TEXTURE_2D,Mt,Kt,zt.width,zt.height,0,Pt,ie,zt.data);b.generateMipmaps=!1}else G?(Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Kt,At.width,At.height),Ut&&ft(b,At,Pt,ie)):i.texImage2D(o.TEXTURE_2D,0,Kt,At.width,At.height,0,Pt,ie,At.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Kt,he[0].width,he[0].height,At.depth);for(let Mt=0,vt=he.length;Mt<vt;Mt++)if(zt=he[Mt],b.format!==Bi)if(Pt!==null)if(G){if(Ut)if(b.layerUpdates.size>0){const jt=Jv(zt.width,zt.height,b.format,b.type);for(const fe of b.layerUpdates){const qe=zt.data.subarray(fe*jt/zt.data.BYTES_PER_ELEMENT,(fe+1)*jt/zt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,fe,zt.width,zt.height,1,Pt,qe)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,0,zt.width,zt.height,At.depth,Pt,zt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Mt,Kt,zt.width,zt.height,At.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Ut&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,0,zt.width,zt.height,At.depth,Pt,ie,zt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Mt,Kt,zt.width,zt.height,At.depth,0,Pt,ie,zt.data)}else{G&&Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Kt,he[0].width,he[0].height);for(let Mt=0,vt=he.length;Mt<vt;Mt++)zt=he[Mt],b.format!==Bi?Pt!==null?G?Ut&&i.compressedTexSubImage2D(o.TEXTURE_2D,Mt,0,0,zt.width,zt.height,Pt,zt.data):i.compressedTexImage2D(o.TEXTURE_2D,Mt,Kt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Ut&&i.texSubImage2D(o.TEXTURE_2D,Mt,0,0,zt.width,zt.height,Pt,ie,zt.data):i.texImage2D(o.TEXTURE_2D,Mt,Kt,zt.width,zt.height,0,Pt,ie,zt.data)}else if(b.isDataArrayTexture)if(G){if(Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Kt,At.width,At.height,At.depth),Ut)if(b.layerUpdates.size>0){const Mt=Jv(At.width,At.height,b.format,b.type);for(const vt of b.layerUpdates){const jt=At.data.subarray(vt*Mt/At.data.BYTES_PER_ELEMENT,(vt+1)*Mt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Pt,ie,jt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,ie,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Kt,At.width,At.height,At.depth,0,Pt,ie,At.data);else if(b.isData3DTexture)G?(Rt&&i.texStorage3D(o.TEXTURE_3D,kt,Kt,At.width,At.height,At.depth),Ut&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,ie,At.data)):i.texImage3D(o.TEXTURE_3D,0,Kt,At.width,At.height,At.depth,0,Pt,ie,At.data);else if(b.isFramebufferTexture){if(Rt)if(G)i.texStorage2D(o.TEXTURE_2D,kt,Kt,At.width,At.height);else{let Mt=At.width,vt=At.height;for(let jt=0;jt<kt;jt++)i.texImage2D(o.TEXTURE_2D,jt,Kt,Mt,vt,0,Pt,ie,null),Mt>>=1,vt>>=1}}else if(he.length>0){if(G&&Rt){const Mt=Ze(he[0]);i.texStorage2D(o.TEXTURE_2D,kt,Kt,Mt.width,Mt.height)}for(let Mt=0,vt=he.length;Mt<vt;Mt++)zt=he[Mt],G?Ut&&i.texSubImage2D(o.TEXTURE_2D,Mt,0,0,Pt,ie,zt):i.texImage2D(o.TEXTURE_2D,Mt,Kt,Pt,ie,zt);b.generateMipmaps=!1}else if(G){if(Rt){const Mt=Ze(At);i.texStorage2D(o.TEXTURE_2D,kt,Kt,Mt.width,Mt.height)}Ut&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,ie,At)}else i.texImage2D(o.TEXTURE_2D,0,Kt,Pt,ie,At);y(b)&&x(pt),Xt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function it(U,b,et){if(b.image.length!==6)return;const pt=Re(U,b),St=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+et);const ht=s.get(St);if(St.version!==ht.__version||pt===!0){i.activeTexture(o.TEXTURE0+et);const Xt=De.getPrimaries(De.workingColorSpace),wt=b.colorSpace===ps?null:De.getPrimaries(b.colorSpace),Zt=b.colorSpace===ps||Xt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,Pt=[];for(let vt=0;vt<6;vt++)!Qt&&!At?Pt[vt]=A(b.image[vt],!0,l.maxCubemapSize):Pt[vt]=At?b.image[vt].image:b.image[vt],Pt[vt]=We(b,Pt[vt]);const ie=Pt[0],Kt=u.convert(b.format,b.colorSpace),zt=u.convert(b.type),he=P(b.internalFormat,Kt,zt,b.colorSpace),G=b.isVideoTexture!==!0,Rt=ht.__version===void 0||pt===!0,Ut=St.dataReady;let kt=I(b,ie);le(o.TEXTURE_CUBE_MAP,b);let Mt;if(Qt){G&&Rt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,he,ie.width,ie.height);for(let vt=0;vt<6;vt++){Mt=Pt[vt].mipmaps;for(let jt=0;jt<Mt.length;jt++){const fe=Mt[jt];b.format!==Bi?Kt!==null?G?Ut&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,0,0,fe.width,fe.height,Kt,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,he,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,0,0,fe.width,fe.height,Kt,zt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt,he,fe.width,fe.height,0,Kt,zt,fe.data)}}}else{if(Mt=b.mipmaps,G&&Rt){Mt.length>0&&kt++;const vt=Ze(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,he,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){G?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Pt[vt].width,Pt[vt].height,Kt,zt,Pt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,he,Pt[vt].width,Pt[vt].height,0,Kt,zt,Pt[vt].data);for(let jt=0;jt<Mt.length;jt++){const qe=Mt[jt].image[vt].image;G?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,0,0,qe.width,qe.height,Kt,zt,qe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,he,qe.width,qe.height,0,Kt,zt,qe.data)}}else{G?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Kt,zt,Pt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,he,Kt,zt,Pt[vt]);for(let jt=0;jt<Mt.length;jt++){const fe=Mt[jt];G?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,0,0,Kt,zt,fe.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,jt+1,he,Kt,zt,fe.image[vt])}}}y(b)&&x(o.TEXTURE_CUBE_MAP),ht.__version=St.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Et(U,b,et,pt,St,ht){const Xt=u.convert(et.format,et.colorSpace),wt=u.convert(et.type),Zt=P(et.internalFormat,Xt,wt,et.colorSpace),Qt=s.get(b),At=s.get(et);if(At.__renderTarget=b,!Qt.__hasExternalTextures){const Pt=Math.max(1,b.width>>ht),ie=Math.max(1,b.height>>ht);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,ht,Zt,Pt,ie,b.depth,0,Xt,wt,null):i.texImage2D(St,ht,Zt,Pt,ie,0,Xt,wt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Ht(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,St,At.__webglTexture,0,ae(b)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,St,At.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Lt(U,b,et){if(o.bindRenderbuffer(o.RENDERBUFFER,U),b.depthBuffer){const pt=b.depthTexture,St=pt&&pt.isDepthTexture?pt.type:null,ht=C(b.stencilBuffer,St),Xt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=ae(b);Ht(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,ht,b.width,b.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,ht,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,ht,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,U)}else{const pt=b.textures;for(let St=0;St<pt.length;St++){const ht=pt[St],Xt=u.convert(ht.format,ht.colorSpace),wt=u.convert(ht.type),Zt=P(ht.internalFormat,Xt,wt,ht.colorSpace),Qt=ae(b);et&&Ht(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Zt,b.width,b.height):Ht(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Qt,Zt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=s.get(b.depthTexture);pt.__renderTarget=b,(!pt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ut(b.depthTexture,0);const St=pt.__webglTexture,ht=ae(b);if(b.depthTexture.format===yl)Ht(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(b.depthTexture.format===Ml)Ht(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Tt(U){const b=s.get(U),et=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const pt=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pt){const St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pt.removeEventListener("dispose",St)};pt.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=pt}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const pt=U.texture.mipmaps;pt&&pt.length>0?Ct(b.__webglFramebuffer[0],U):Ct(b.__webglFramebuffer,U)}else if(et){b.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[pt]),b.__webglDepthbuffer[pt]===void 0)b.__webglDepthbuffer[pt]=o.createRenderbuffer(),Lt(b.__webglDepthbuffer[pt],U,!1);else{const St=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}else{const pt=U.texture.mipmaps;if(pt&&pt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),Lt(b.__webglDepthbuffer,U,!1);else{const St=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Wt(U,b,et){const pt=s.get(U);b!==void 0&&Et(pt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&Tt(U)}function z(U){const b=U.texture,et=s.get(U),pt=s.get(b);U.addEventListener("dispose",L);const St=U.textures,ht=U.isWebGLCubeRenderTarget===!0,Xt=St.length>1;if(Xt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=b.version,h.memory.textures++),ht){et.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){et.__webglFramebuffer[wt]=[];for(let Zt=0;Zt<b.mipmaps.length;Zt++)et.__webglFramebuffer[wt][Zt]=o.createFramebuffer()}else et.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){et.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)et.__webglFramebuffer[wt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let wt=0,Zt=St.length;wt<Zt;wt++){const Qt=s.get(St[wt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Ht(U)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let wt=0;wt<St.length;wt++){const Zt=St[wt];et.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[wt]);const Qt=u.convert(Zt.format,Zt.colorSpace),At=u.convert(Zt.type),Pt=P(Zt.internalFormat,Qt,At,Zt.colorSpace,U.isXRRenderTarget===!0),ie=ae(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Pt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,et.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),Lt(et.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),le(o.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Zt=0;Zt<b.mipmaps.length;Zt++)Et(et.__webglFramebuffer[wt][Zt],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt);else Et(et.__webglFramebuffer[wt],U,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);y(b)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let wt=0,Zt=St.length;wt<Zt;wt++){const Qt=St[wt],At=s.get(Qt);let Pt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,At.__webglTexture),le(Pt,Qt),Et(et.__webglFramebuffer,U,Qt,o.COLOR_ATTACHMENT0+wt,Pt,0),y(Qt)&&x(Pt)}i.unbindTexture()}else{let wt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(wt,pt.__webglTexture),le(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let Zt=0;Zt<b.mipmaps.length;Zt++)Et(et.__webglFramebuffer[Zt],U,b,o.COLOR_ATTACHMENT0,wt,Zt);else Et(et.__webglFramebuffer,U,b,o.COLOR_ATTACHMENT0,wt,0);y(b)&&x(wt),i.unbindTexture()}U.depthBuffer&&Tt(U)}function Xe(U){const b=U.textures;for(let et=0,pt=b.length;et<pt;et++){const St=b[et];if(y(St)){const ht=N(U),Xt=s.get(St).__webglTexture;i.bindTexture(ht,Xt),x(ht),i.unbindTexture()}}}const re=[],Jt=[];function Ot(U){if(U.samples>0){if(Ht(U)===!1){const b=U.textures,et=U.width,pt=U.height;let St=o.COLOR_BUFFER_BIT;const ht=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(U),wt=b.length>1;if(wt)for(let Qt=0;Qt<b.length;Qt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const Zt=U.texture.mipmaps;Zt&&Zt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Qt=0;Qt<b.length;Qt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Qt]);const At=s.get(b[Qt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,et,pt,0,0,et,pt,St,o.NEAREST),p===!0&&(re.length=0,Jt.length=0,re.push(o.COLOR_ATTACHMENT0+Qt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(ht),Jt.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Jt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let Qt=0;Qt<b.length;Qt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Qt]);const At=s.get(b[Qt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const b=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function ae(U){return Math.min(l.maxSamples,U.samples)}function Ht(U){const b=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ue(U){const b=h.render.frame;_.get(U)!==b&&(_.set(U,b),U.update())}function We(U,b){const et=U.colorSpace,pt=U.format,St=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||et!==ho&&et!==ps&&(De.getTransfer(et)===ke?(pt!==Bi||St!==Na)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),b}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=ct,this.resetTextureUnits=at,this.setTexture2D=ut,this.setTexture2DArray=Y,this.setTexture3D=st,this.setTextureCube=K,this.rebindTextures=Wt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Ht}function PC(o,e){function i(s,l=ps){let u;const h=De.getTransfer(l);if(s===Na)return o.UNSIGNED_BYTE;if(s===jp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Zp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Bx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Fx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===zx)return o.BYTE;if(s===Ix)return o.SHORT;if(s===xl)return o.UNSIGNED_SHORT;if(s===Wp)return o.INT;if(s===nr)return o.UNSIGNED_INT;if(s===Ra)return o.FLOAT;if(s===wa)return o.HALF_FLOAT;if(s===Hx)return o.ALPHA;if(s===Gx)return o.RGB;if(s===Bi)return o.RGBA;if(s===yl)return o.DEPTH_COMPONENT;if(s===Ml)return o.DEPTH_STENCIL;if(s===Vx)return o.RED;if(s===Kp)return o.RED_INTEGER;if(s===kx)return o.RG;if(s===Qp)return o.RG_INTEGER;if(s===Jp)return o.RGBA_INTEGER;if(s===Dc||s===Uc||s===Nc||s===Lc)if(h===ke)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Dc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Uc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Nc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Lc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Dc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Uc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Nc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Lc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===pp||s===mp||s===gp||s===_p)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===pp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===mp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===gp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===_p)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===vp||s===xp||s===Sp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===vp||s===xp)return h===ke?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Sp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Up||s===Np||s===Lp||s===Op)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===yp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Mp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ep)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Tp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===bp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ap)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Rp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Cp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===wp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Dp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Up)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Np)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Lp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Op)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Pp||s===zp||s===Ip)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Pp)return h===ke?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===zp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ip)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Bp||s===Fp||s===Hp||s===Gp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Bp)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Fp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Hp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Sl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const zC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IC=`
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

}`;class BC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new aS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new jn({vertexShader:zC,fragmentShader:IC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new on(new Ul(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FC extends go{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,_=null,g=null,S=null,M=null,T=null;const A=typeof XRWebGLBinding<"u",y=new BC,x={},N=i.getContextAttributes();let P=null,C=null;const I=[],F=[],L=new xe;let V=null;const D=new zi;D.viewport=new un;const w=new zi;w.viewport=new un;const k=[D,w],at=new sb;let ct=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=I[$];return it===void 0&&(it=new Yd,I[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=I[$];return it===void 0&&(it=new Yd,I[$]=it),it.getGripSpace()},this.getHand=function($){let it=I[$];return it===void 0&&(it=new Yd,I[$]=it),it.getHandSpace()};function ut($){const it=F.indexOf($.inputSource);if(it===-1)return;const Et=I[it];Et!==void 0&&(Et.update($.inputSource,$.frame,m||h),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){l.removeEventListener("select",ut),l.removeEventListener("selectstart",ut),l.removeEventListener("selectend",ut),l.removeEventListener("squeeze",ut),l.removeEventListener("squeezestart",ut),l.removeEventListener("squeezeend",ut),l.removeEventListener("end",Y),l.removeEventListener("inputsourceschange",st);for(let $=0;$<I.length;$++){const it=F[$];it!==null&&(F[$]=null,I[$].disconnect(it))}ct=null,gt=null,y.reset();for(const $ in x)delete x[$];e.setRenderTarget(P),M=null,S=null,g=null,l=null,C=null,ft.stop(),s.isPresenting=!1,e.setPixelRatio(V),e.setSize(L.width,L.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){u=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function($){m=$},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function($){if(l=$,l!==null){if(P=e.getRenderTarget(),l.addEventListener("select",ut),l.addEventListener("selectstart",ut),l.addEventListener("selectend",ut),l.addEventListener("squeeze",ut),l.addEventListener("squeezestart",ut),l.addEventListener("squeezeend",ut),l.addEventListener("end",Y),l.addEventListener("inputsourceschange",st),N.xrCompatible!==!0&&await i.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(L),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Lt=null,Ct=null;N.depth&&(Ct=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Et=N.stencil?Ml:yl,Lt=N.stencil?Sl:nr);const Tt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:u};g=this.getBinding(),S=g.createProjectionLayer(Tt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),C=new Fi(S.textureWidth,S.textureHeight,{format:Bi,type:Na,depthTexture:new iS(S.textureWidth,S.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Et={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,Et),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),C=new Fi(M.framebufferWidth,M.framebufferHeight,{format:Bi,type:Na,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),ft.setContext(l),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function st($){for(let it=0;it<$.removed.length;it++){const Et=$.removed[it],Lt=F.indexOf(Et);Lt>=0&&(F[Lt]=null,I[Lt].disconnect(Et))}for(let it=0;it<$.added.length;it++){const Et=$.added[it];let Lt=F.indexOf(Et);if(Lt===-1){for(let Tt=0;Tt<I.length;Tt++)if(Tt>=F.length){F.push(Et),Lt=Tt;break}else if(F[Tt]===null){F[Tt]=Et,Lt=Tt;break}if(Lt===-1)break}const Ct=I[Lt];Ct&&Ct.connect(Et)}}const K=new rt,xt=new rt;function yt($,it,Et){K.setFromMatrixPosition(it.matrixWorld),xt.setFromMatrixPosition(Et.matrixWorld);const Lt=K.distanceTo(xt),Ct=it.projectionMatrix.elements,Tt=Et.projectionMatrix.elements,Wt=Ct[14]/(Ct[10]-1),z=Ct[14]/(Ct[10]+1),Xe=(Ct[9]+1)/Ct[5],re=(Ct[9]-1)/Ct[5],Jt=(Ct[8]-1)/Ct[0],Ot=(Tt[8]+1)/Tt[0],ae=Wt*Jt,Ht=Wt*Ot,ue=Lt/(-Jt+Ot),We=ue*-Jt;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(We),$.translateZ(ue),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Ze=Wt+ue,U=z+ue,b=ae-We,et=Ht+(Lt-We),pt=Xe*z/U*Ze,St=re*z/U*Ze;$.projectionMatrix.makePerspective(b,et,pt,St,Ze,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Vt($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(l===null)return;let it=$.near,Et=$.far;y.texture!==null&&(y.depthNear>0&&(it=y.depthNear),y.depthFar>0&&(Et=y.depthFar)),at.near=w.near=D.near=it,at.far=w.far=D.far=Et,(ct!==at.near||gt!==at.far)&&(l.updateRenderState({depthNear:at.near,depthFar:at.far}),ct=at.near,gt=at.far),at.layers.mask=$.layers.mask|6,D.layers.mask=at.layers.mask&3,w.layers.mask=at.layers.mask&5;const Lt=$.parent,Ct=at.cameras;Vt(at,Lt);for(let Tt=0;Tt<Ct.length;Tt++)Vt(Ct[Tt],Lt);Ct.length===2?yt(at,D,w):at.projectionMatrix.copy(D.projectionMatrix),le($,at,Lt)};function le($,it,Et){Et===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return at},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function($){p=$,S!==null&&(S.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(at)},this.getCameraTexture=function($){return x[$]};let Re=null;function B($,it){if(_=it.getViewerPose(m||h),T=it,_!==null){const Et=_.views;M!==null&&(e.setRenderTargetFramebuffer(C,M.framebuffer),e.setRenderTarget(C));let Lt=!1;Et.length!==at.cameras.length&&(at.cameras.length=0,Lt=!0);for(let z=0;z<Et.length;z++){const Xe=Et[z];let re=null;if(M!==null)re=M.getViewport(Xe);else{const Ot=g.getViewSubImage(S,Xe);re=Ot.viewport,z===0&&(e.setRenderTargetTextures(C,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(C))}let Jt=k[z];Jt===void 0&&(Jt=new zi,Jt.layers.enable(z),Jt.viewport=new un,k[z]=Jt),Jt.matrix.fromArray(Xe.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Xe.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(re.x,re.y,re.width,re.height),z===0&&(at.matrix.copy(Jt.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale)),Lt===!0&&at.cameras.push(Jt)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){g=s.getBinding();const z=g.getDepthInformation(Et[0]);z&&z.isValid&&z.texture&&y.init(z,l.renderState)}if(Ct&&Ct.includes("camera-access")&&A){e.state.unbindTexture(),g=s.getBinding();for(let z=0;z<Et.length;z++){const Xe=Et[z].camera;if(Xe){let re=x[Xe];re||(re=new aS,x[Xe]=re);const Jt=g.getCameraImage(Xe);re.sourceTexture=Jt}}}}for(let Et=0;Et<I.length;Et++){const Lt=F[Et],Ct=I[Et];Lt!==null&&Ct!==void 0&&Ct.update(Lt,it,m||h)}Re&&Re($,it),it.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:it}),T=null}const ft=new sS;ft.setAnimationLoop(B),this.setAnimationLoop=function($){Re=$},this.dispose=function(){}}}const Ws=new La,HC=new _n;function GC(o,e){function i(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function s(y,x){x.color.getRGB(y.fogColor.value,Jx(o)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function l(y,x,N,P,C){x.isMeshBasicMaterial||x.isMeshLambertMaterial?u(y,x):x.isMeshToonMaterial?(u(y,x),g(y,x)):x.isMeshPhongMaterial?(u(y,x),_(y,x)):x.isMeshStandardMaterial?(u(y,x),S(y,x),x.isMeshPhysicalMaterial&&M(y,x,C)):x.isMeshMatcapMaterial?(u(y,x),T(y,x)):x.isMeshDepthMaterial?u(y,x):x.isMeshDistanceMaterial?(u(y,x),A(y,x)):x.isMeshNormalMaterial?u(y,x):x.isLineBasicMaterial?(h(y,x),x.isLineDashedMaterial&&d(y,x)):x.isPointsMaterial?p(y,x,N,P):x.isSpriteMaterial?m(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function u(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,i(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===ei&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,i(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===ei&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,i(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,i(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const N=e.get(x),P=N.envMap,C=N.envMapRotation;P&&(y.envMap.value=P,Ws.copy(C),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),y.envMapRotation.value.setFromMatrix4(HC.makeRotationFromEuler(Ws)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,y.aoMapTransform))}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform))}function d(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function p(y,x,N,P){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*N,y.scale.value=P*.5,x.map&&(y.map.value=x.map,i(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function m(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function _(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function g(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function S(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function M(y,x,N){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ei&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,x){x.matcap&&(y.matcap.value=x.matcap)}function A(y,x){const N=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function VC(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,P){const C=P.program;s.uniformBlockBinding(N,C)}function m(N,P){let C=l[N.id];C===void 0&&(T(N),C=_(N),l[N.id]=C,N.addEventListener("dispose",y));const I=P.program;s.updateUBOMapping(N,I);const F=e.render.frame;u[N.id]!==F&&(S(N),u[N.id]=F)}function _(N){const P=g();N.__bindingPointIndex=P;const C=o.createBuffer(),I=N.__size,F=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,I,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,C),C}function g(){for(let N=0;N<d;N++)if(h.indexOf(N)===-1)return h.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(N){const P=l[N.id],C=N.uniforms,I=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let F=0,L=C.length;F<L;F++){const V=Array.isArray(C[F])?C[F]:[C[F]];for(let D=0,w=V.length;D<w;D++){const k=V[D];if(M(k,F,D,I)===!0){const at=k.__offset,ct=Array.isArray(k.value)?k.value:[k.value];let gt=0;for(let ut=0;ut<ct.length;ut++){const Y=ct[ut],st=A(Y);typeof Y=="number"||typeof Y=="boolean"?(k.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,at+gt,k.__data)):Y.isMatrix3?(k.__data[0]=Y.elements[0],k.__data[1]=Y.elements[1],k.__data[2]=Y.elements[2],k.__data[3]=0,k.__data[4]=Y.elements[3],k.__data[5]=Y.elements[4],k.__data[6]=Y.elements[5],k.__data[7]=0,k.__data[8]=Y.elements[6],k.__data[9]=Y.elements[7],k.__data[10]=Y.elements[8],k.__data[11]=0):(Y.toArray(k.__data,gt),gt+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,at,k.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(N,P,C,I){const F=N.value,L=P+"_"+C;if(I[L]===void 0)return typeof F=="number"||typeof F=="boolean"?I[L]=F:I[L]=F.clone(),!0;{const V=I[L];if(typeof F=="number"||typeof F=="boolean"){if(V!==F)return I[L]=F,!0}else if(V.equals(F)===!1)return V.copy(F),!0}return!1}function T(N){const P=N.uniforms;let C=0;const I=16;for(let L=0,V=P.length;L<V;L++){const D=Array.isArray(P[L])?P[L]:[P[L]];for(let w=0,k=D.length;w<k;w++){const at=D[w],ct=Array.isArray(at.value)?at.value:[at.value];for(let gt=0,ut=ct.length;gt<ut;gt++){const Y=ct[gt],st=A(Y),K=C%I,xt=K%st.boundary,yt=K+xt;C+=xt,yt!==0&&I-yt<st.storage&&(C+=I-yt),at.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),at.__offset=C,C+=st.storage}}}const F=C%I;return F>0&&(C+=I-F),N.__size=C,N.__cache={},this}function A(N){const P={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(P.boundary=4,P.storage=4):N.isVector2?(P.boundary=8,P.storage=8):N.isVector3||N.isColor?(P.boundary=16,P.storage=12):N.isVector4?(P.boundary=16,P.storage=16):N.isMatrix3?(P.boundary=48,P.storage=48):N.isMatrix4?(P.boundary=64,P.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),P}function y(N){const P=N.target;P.removeEventListener("dispose",y);const C=h.indexOf(P.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete u[P.id]}function x(){for(const N in l)o.deleteBuffer(l[N]);h=[],l={},u={}}return{bind:p,update:m,dispose:x}}class kC{constructor(e={}){const{canvas:i=MT(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),A=new Int32Array(4);let y=null,x=null;const N=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1;this._outputColorSpace=gn;let F=0,L=0,V=null,D=-1,w=null;const k=new un,at=new un;let ct=null;const gt=new we(0);let ut=0,Y=i.width,st=i.height,K=1,xt=null,yt=null;const Vt=new un(0,0,Y,st),le=new un(0,0,Y,st);let Re=!1;const B=new eS;let ft=!1,$=!1;const it=new _n,Et=new rt,Lt=new un,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Wt(){return V===null?K:1}let z=s;function Xe(R,Z){return i.getContext(R,Z)}try{const R={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Yp}`),i.addEventListener("webglcontextlost",Ut,!1),i.addEventListener("webglcontextrestored",kt,!1),i.addEventListener("webglcontextcreationerror",Mt,!1),z===null){const Z="webgl2";if(z=Xe(Z,R),z===null)throw Xe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,Jt,Ot,ae,Ht,ue,We,Ze,U,b,et,pt,St,ht,Xt,wt,Zt,Qt,At,Pt,ie,Kt,zt,he;function G(){re=new $A(z),re.init(),Kt=new PC(z,re),Jt=new YA(z,re,e,Kt),Ot=new LC(z,re),Jt.reversedDepthBuffer&&S&&Ot.buffers.depth.setReversed(!0),ae=new nR(z),Ht=new SC,ue=new OC(z,re,Ot,Ht,Jt,Kt,ae),We=new jA(C),Ze=new JA(C),U=new lb(z),zt=new XA(z,U),b=new tR(z,U,ae,zt),et=new aR(z,b,U,ae),At=new iR(z,Jt,ue),wt=new WA(Ht),pt=new xC(C,We,Ze,re,Jt,zt,wt),St=new GC(C,Ht),ht=new MC,Xt=new CC(re),Qt=new kA(C,We,Ze,Ot,et,M,p),Zt=new UC(C,et,Jt),he=new VC(z,ae,Jt,Ot),Pt=new qA(z,re,ae),ie=new eR(z,re,ae),ae.programs=pt.programs,C.capabilities=Jt,C.extensions=re,C.properties=Ht,C.renderLists=ht,C.shadowMap=Zt,C.state=Ot,C.info=ae}G();const Rt=new FC(C,z);this.xr=Rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(Y,st,!1))},this.getSize=function(R){return R.set(Y,st)},this.setSize=function(R,Z,ot=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,st=Z,i.width=Math.floor(R*K),i.height=Math.floor(Z*K),ot===!0&&(i.style.width=R+"px",i.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(Y*K,st*K).floor()},this.setDrawingBufferSize=function(R,Z,ot){Y=R,st=Z,K=ot,i.width=Math.floor(R*ot),i.height=Math.floor(Z*ot),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy(Vt)},this.setViewport=function(R,Z,ot,lt){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,Z,ot,lt),Ot.viewport(k.copy(Vt).multiplyScalar(K).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,Z,ot,lt){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,Z,ot,lt),Ot.scissor(at.copy(le).multiplyScalar(K).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){Ot.setScissorTest(Re=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){yt=R},this.getClearColor=function(R){return R.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,ot=!0){let lt=0;if(R){let Q=!1;if(V!==null){const bt=V.texture.format;Q=bt===Jp||bt===Qp||bt===Kp}if(Q){const bt=V.texture.type,It=bt===Na||bt===nr||bt===xl||bt===Sl||bt===jp||bt===Zp,Ft=Qt.getClearColor(),Dt=Qt.getClearAlpha(),qt=Ft.r,ne=Ft.g,te=Ft.b;It?(T[0]=qt,T[1]=ne,T[2]=te,T[3]=Dt,z.clearBufferuiv(z.COLOR,0,T)):(A[0]=qt,A[1]=ne,A[2]=te,A[3]=Dt,z.clearBufferiv(z.COLOR,0,A))}else lt|=z.COLOR_BUFFER_BIT}Z&&(lt|=z.DEPTH_BUFFER_BIT),ot&&(lt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ut,!1),i.removeEventListener("webglcontextrestored",kt,!1),i.removeEventListener("webglcontextcreationerror",Mt,!1),Qt.dispose(),ht.dispose(),Xt.dispose(),Ht.dispose(),We.dispose(),Ze.dispose(),et.dispose(),zt.dispose(),he.dispose(),pt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",vn),Rt.removeEventListener("sessionend",On),ia.stop()};function Ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const R=ae.autoReset,Z=Zt.enabled,ot=Zt.autoUpdate,lt=Zt.needsUpdate,Q=Zt.type;G(),ae.autoReset=R,Zt.enabled=Z,Zt.autoUpdate=ot,Zt.needsUpdate=lt,Zt.type=Q}function Mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function vt(R){const Z=R.target;Z.removeEventListener("dispose",vt),jt(Z)}function jt(R){fe(R),Ht.remove(R)}function fe(R){const Z=Ht.get(R).programs;Z!==void 0&&(Z.forEach(function(ot){pt.releaseProgram(ot)}),R.isShaderMaterial&&pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ot,lt,Q,bt){Z===null&&(Z=Ct);const It=Q.isMesh&&Q.matrixWorld.determinant()<0,Ft=Ll(R,Z,ot,lt,Q);Ot.setMaterial(lt,It);let Dt=ot.index,qt=1;if(lt.wireframe===!0){if(Dt=b.getWireframeAttribute(ot),Dt===void 0)return;qt=2}const ne=ot.drawRange,te=ot.attributes.position;let Se=ne.start*qt,Be=(ne.start+ne.count)*qt;bt!==null&&(Se=Math.max(Se,bt.start*qt),Be=Math.min(Be,(bt.start+bt.count)*qt)),Dt!==null?(Se=Math.max(Se,0),Be=Math.min(Be,Dt.count)):te!=null&&(Se=Math.max(Se,0),Be=Math.min(Be,te.count));const $e=Be-Se;if($e<0||$e===1/0)return;zt.setup(Q,lt,Ft,ot,Dt);let Pe,Ue=Pt;if(Dt!==null&&(Pe=U.get(Dt),Ue=ie,Ue.setIndex(Pe)),Q.isMesh)lt.wireframe===!0?(Ot.setLineWidth(lt.wireframeLinewidth*Wt()),Ue.setMode(z.LINES)):Ue.setMode(z.TRIANGLES);else if(Q.isLine){let ee=lt.linewidth;ee===void 0&&(ee=1),Ot.setLineWidth(ee*Wt()),Q.isLineSegments?Ue.setMode(z.LINES):Q.isLineLoop?Ue.setMode(z.LINE_LOOP):Ue.setMode(z.LINE_STRIP)}else Q.isPoints?Ue.setMode(z.POINTS):Q.isSprite&&Ue.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Tl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Ue.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const ee=Q._multiDrawStarts,ze=Q._multiDrawCounts,_e=Q._multiDrawCount,xn=Dt?U.get(Dt).bytesPerElement:1,ii=Ht.get(lt).currentProgram.getUniforms();for(let Ne=0;Ne<_e;Ne++)ii.setValue(z,"_gl_DrawID",Ne),Ue.render(ee[Ne]/xn,ze[Ne])}else if(Q.isInstancedMesh)Ue.renderInstances(Se,$e,Q.count);else if(ot.isInstancedBufferGeometry){const ee=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ze=Math.min(ot.instanceCount,ee);Ue.renderInstances(Se,$e,ze)}else Ue.render(Se,$e)};function qe(R,Z,ot){R.transparent===!0&&R.side===Aa&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,pi(R,Z,ot),R.side=_s,R.needsUpdate=!0,pi(R,Z,ot),R.side=Aa):pi(R,Z,ot)}this.compile=function(R,Z,ot=null){ot===null&&(ot=R),x=Xt.get(ot),x.init(Z),P.push(x),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(x.pushLight(Q),Q.castShadow&&x.pushShadow(Q))}),R!==ot&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(x.pushLight(Q),Q.castShadow&&x.pushShadow(Q))}),x.setupLights();const lt=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const bt=Q.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){const Ft=bt[It];qe(Ft,ot,Q),lt.add(Ft)}else qe(bt,ot,Q),lt.add(bt)}),x=P.pop(),lt},this.compileAsync=function(R,Z,ot=null){const lt=this.compile(R,Z,ot);return new Promise(Q=>{function bt(){if(lt.forEach(function(It){Ht.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){Q(R);return}setTimeout(bt,10)}re.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ee=null;function en(R){Ee&&Ee(R)}function vn(){ia.stop()}function On(){ia.start()}const ia=new sS;ia.setAnimationLoop(en),typeof self<"u"&&ia.setContext(self),this.setAnimationLoop=function(R){Ee=R,Rt.setAnimationLoop(R),R===null?ia.stop():ia.start()},Rt.addEventListener("sessionstart",vn),Rt.addEventListener("sessionend",On),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(Z),Z=Rt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,Z,V),x=Xt.get(R,P.length),x.init(Z),P.push(x),it.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B.setFromProjectionMatrix(it,ea,Z.reversedDepth),$=this.localClippingEnabled,ft=wt.init(this.clippingPlanes,$),y=ht.get(R,N.length),y.init(),N.push(y),Rt.enabled===!0&&Rt.isPresenting===!0){const bt=C.xr.getDepthSensingMesh();bt!==null&&xo(bt,Z,-1/0,C.sortObjects)}xo(R,Z,0,C.sortObjects),y.finish(),C.sortObjects===!0&&y.sort(xt,yt),Tt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Tt&&Qt.addToRenderList(y,R),this.info.render.frame++,ft===!0&&wt.beginShadows();const ot=x.state.shadowsArray;Zt.render(ot,R,Z),ft===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=y.opaque,Q=y.transmissive;if(x.setupLights(),Z.isArrayCamera){const bt=Z.cameras;if(Q.length>0)for(let It=0,Ft=bt.length;It<Ft;It++){const Dt=bt[It];vs(lt,Q,R,Dt)}Tt&&Qt.render(R);for(let It=0,Ft=bt.length;It<Ft;It++){const Dt=bt[It];Nl(y,R,Dt,Dt.viewport)}}else Q.length>0&&vs(lt,Q,R,Z),Tt&&Qt.render(R),Nl(y,R,Z);V!==null&&L===0&&(ue.updateMultisampleRenderTarget(V),ue.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(C,R,Z),zt.resetDefaultState(),D=-1,w=null,P.pop(),P.length>0?(x=P[P.length-1],ft===!0&&wt.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,N.pop(),N.length>0?y=N[N.length-1]:y=null};function xo(R,Z,ot,lt){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||B.intersectsSprite(R)){lt&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);const It=et.update(R),Ft=R.material;Ft.visible&&y.push(R,It,Ft,ot,Lt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||B.intersectsObject(R))){const It=et.update(R),Ft=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Lt.copy(It.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(Ft)){const Dt=It.groups;for(let qt=0,ne=Dt.length;qt<ne;qt++){const te=Dt[qt],Se=Ft[te.materialIndex];Se&&Se.visible&&y.push(R,It,Se,ot,Lt.z,te)}}else Ft.visible&&y.push(R,It,Ft,ot,Lt.z,null)}}const bt=R.children;for(let It=0,Ft=bt.length;It<Ft;It++)xo(bt[It],Z,ot,lt)}function Nl(R,Z,ot,lt){const Q=R.opaque,bt=R.transmissive,It=R.transparent;x.setupLightsView(ot),ft===!0&&wt.setGlobalState(C.clippingPlanes,ot),lt&&Ot.viewport(k.copy(lt)),Q.length>0&&aa(Q,Z,ot),bt.length>0&&aa(bt,Z,ot),It.length>0&&aa(It,Z,ot),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function vs(R,Z,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[lt.id]===void 0&&(x.state.transmissionRenderTarget[lt.id]=new Fi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?wa:Na,minFilter:$s,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const bt=x.state.transmissionRenderTarget[lt.id],It=lt.viewport||k;bt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);const Ft=C.getRenderTarget(),Dt=C.getActiveCubeFace(),qt=C.getActiveMipmapLevel();C.setRenderTarget(bt),C.getClearColor(gt),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),Tt&&Qt.render(ot);const ne=C.toneMapping;C.toneMapping=gs;const te=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),x.setupLightsView(lt),ft===!0&&wt.setGlobalState(C.clippingPlanes,lt),aa(R,ot,lt),ue.updateMultisampleRenderTarget(bt),ue.updateRenderTargetMipmap(bt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Be=0,$e=Z.length;Be<$e;Be++){const Pe=Z[Be],Ue=Pe.object,ee=Pe.geometry,ze=Pe.material,_e=Pe.group;if(ze.side===Aa&&Ue.layers.test(lt.layers)){const xn=ze.side;ze.side=ei,ze.needsUpdate=!0,xs(Ue,ot,lt,ee,ze,_e),ze.side=xn,ze.needsUpdate=!0,Se=!0}}Se===!0&&(ue.updateMultisampleRenderTarget(bt),ue.updateRenderTargetMipmap(bt))}C.setRenderTarget(Ft,Dt,qt),C.setClearColor(gt,ut),te!==void 0&&(lt.viewport=te),C.toneMapping=ne}function aa(R,Z,ot){const lt=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,bt=R.length;Q<bt;Q++){const It=R[Q],Ft=It.object,Dt=It.geometry,qt=It.group;let ne=It.material;ne.allowOverride===!0&&lt!==null&&(ne=lt),Ft.layers.test(ot.layers)&&xs(Ft,Z,ot,Dt,ne,qt)}}function xs(R,Z,ot,lt,Q,bt){R.onBeforeRender(C,Z,ot,lt,Q,bt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(C,Z,ot,lt,R,bt),Q.transparent===!0&&Q.side===Aa&&Q.forceSinglePass===!1?(Q.side=ei,Q.needsUpdate=!0,C.renderBufferDirect(ot,Z,lt,Q,R,bt),Q.side=_s,Q.needsUpdate=!0,C.renderBufferDirect(ot,Z,lt,Q,R,bt),Q.side=Aa):C.renderBufferDirect(ot,Z,lt,Q,R,bt),R.onAfterRender(C,Z,ot,lt,Q,bt)}function pi(R,Z,ot){Z.isScene!==!0&&(Z=Ct);const lt=Ht.get(R),Q=x.state.lights,bt=x.state.shadowsArray,It=Q.state.version,Ft=pt.getParameters(R,Q.state,bt,Z,ot),Dt=pt.getProgramCacheKey(Ft);let qt=lt.programs;lt.environment=R.isMeshStandardMaterial?Z.environment:null,lt.fog=Z.fog,lt.envMap=(R.isMeshStandardMaterial?Ze:We).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",vt),qt=new Map,lt.programs=qt);let ne=qt.get(Dt);if(ne!==void 0){if(lt.currentProgram===ne&&lt.lightsStateVersion===It)return Oa(R,Ft),ne}else Ft.uniforms=pt.getUniforms(R),R.onBeforeCompile(Ft,C),ne=pt.acquireProgram(Ft,Dt),qt.set(Dt,ne),lt.uniforms=Ft.uniforms;const te=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(te.clippingPlanes=wt.uniform),Oa(R,Ft),lt.needsLights=Ol(R),lt.lightsStateVersion=It,lt.needsLights&&(te.ambientLightColor.value=Q.state.ambient,te.lightProbe.value=Q.state.probe,te.directionalLights.value=Q.state.directional,te.directionalLightShadows.value=Q.state.directionalShadow,te.spotLights.value=Q.state.spot,te.spotLightShadows.value=Q.state.spotShadow,te.rectAreaLights.value=Q.state.rectArea,te.ltc_1.value=Q.state.rectAreaLTC1,te.ltc_2.value=Q.state.rectAreaLTC2,te.pointLights.value=Q.state.point,te.pointLightShadows.value=Q.state.pointShadow,te.hemisphereLights.value=Q.state.hemi,te.directionalShadowMap.value=Q.state.directionalShadowMap,te.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,te.spotShadowMap.value=Q.state.spotShadowMap,te.spotLightMatrix.value=Q.state.spotLightMatrix,te.spotLightMap.value=Q.state.spotLightMap,te.pointShadowMap.value=Q.state.pointShadowMap,te.pointShadowMatrix.value=Q.state.pointShadowMatrix),lt.currentProgram=ne,lt.uniformsList=null,ne}function Ss(R){if(R.uniformsList===null){const Z=R.currentProgram.getUniforms();R.uniformsList=Oc.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Oa(R,Z){const ot=Ht.get(R);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function Ll(R,Z,ot,lt,Q){Z.isScene!==!0&&(Z=Ct),ue.resetTextureUnits();const bt=Z.fog,It=lt.isMeshStandardMaterial?Z.environment:null,Ft=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ho,Dt=(lt.isMeshStandardMaterial?Ze:We).get(lt.envMap||It),qt=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ne=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),te=!!ot.morphAttributes.position,Se=!!ot.morphAttributes.normal,Be=!!ot.morphAttributes.color;let $e=gs;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&($e=C.toneMapping);const Pe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ue=Pe!==void 0?Pe.length:0,ee=Ht.get(lt),ze=x.state.lights;if(ft===!0&&($===!0||R!==w)){const an=R===w&&lt.id===D;wt.setState(lt,R,an)}let _e=!1;lt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==ze.state.version||ee.outputColorSpace!==Ft||Q.isBatchedMesh&&ee.batching===!1||!Q.isBatchedMesh&&ee.batching===!0||Q.isBatchedMesh&&ee.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&ee.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&ee.instancing===!1||!Q.isInstancedMesh&&ee.instancing===!0||Q.isSkinnedMesh&&ee.skinning===!1||!Q.isSkinnedMesh&&ee.skinning===!0||Q.isInstancedMesh&&ee.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ee.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ee.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ee.instancingMorph===!1&&Q.morphTexture!==null||ee.envMap!==Dt||lt.fog===!0&&ee.fog!==bt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==wt.numPlanes||ee.numIntersection!==wt.numIntersection)||ee.vertexAlphas!==qt||ee.vertexTangents!==ne||ee.morphTargets!==te||ee.morphNormals!==Se||ee.morphColors!==Be||ee.toneMapping!==$e||ee.morphTargetsCount!==Ue)&&(_e=!0):(_e=!0,ee.__version=lt.version);let xn=ee.currentProgram;_e===!0&&(xn=pi(lt,Z,Q));let ii=!1,Ne=!1,Pa=!1;const Ke=xn.getUniforms(),Hn=ee.uniforms;if(Ot.useProgram(xn.program)&&(ii=!0,Ne=!0,Pa=!0),lt.id!==D&&(D=lt.id,Ne=!0),ii||w!==R){Ot.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ke.setValue(z,"projectionMatrix",R.projectionMatrix),Ke.setValue(z,"viewMatrix",R.matrixWorldInverse);const Pn=Ke.map.cameraPosition;Pn!==void 0&&Pn.setValue(z,Et.setFromMatrixPosition(R.matrixWorld)),Jt.logarithmicDepthBuffer&&Ke.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ke.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Ne=!0,Pa=!0)}if(Q.isSkinnedMesh){Ke.setOptional(z,Q,"bindMatrix"),Ke.setOptional(z,Q,"bindMatrixInverse");const an=Q.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ke.setValue(z,"boneTexture",an.boneTexture,ue))}Q.isBatchedMesh&&(Ke.setOptional(z,Q,"batchingTexture"),Ke.setValue(z,"batchingTexture",Q._matricesTexture,ue),Ke.setOptional(z,Q,"batchingIdTexture"),Ke.setValue(z,"batchingIdTexture",Q._indirectTexture,ue),Ke.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ke.setValue(z,"batchingColorTexture",Q._colorsTexture,ue));const cn=ot.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&At.update(Q,ot,xn),(Ne||ee.receiveShadow!==Q.receiveShadow)&&(ee.receiveShadow=Q.receiveShadow,Ke.setValue(z,"receiveShadow",Q.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Hn.envMap.value=Dt,Hn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Z.environment!==null&&(Hn.envMapIntensity.value=Z.environmentIntensity),Ne&&(Ke.setValue(z,"toneMappingExposure",C.toneMappingExposure),ee.needsLights&&kc(Hn,Pa),bt&&lt.fog===!0&&St.refreshFogUniforms(Hn,bt),St.refreshMaterialUniforms(Hn,lt,K,st,x.state.transmissionRenderTarget[R.id]),Oc.upload(z,Ss(ee),Hn,ue)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Oc.upload(z,Ss(ee),Hn,ue),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ke.setValue(z,"center",Q.center),Ke.setValue(z,"modelViewMatrix",Q.modelViewMatrix),Ke.setValue(z,"normalMatrix",Q.normalMatrix),Ke.setValue(z,"modelMatrix",Q.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const an=lt.uniformsGroups;for(let Pn=0,ir=an.length;Pn<ir;Pn++){const Gi=an[Pn];he.update(Gi,xn),he.bind(Gi,xn)}}return xn}function kc(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Ol(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,Z,ot){const lt=Ht.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=Z,Ht.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){const ot=Ht.get(R);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0};const So=z.createFramebuffer();this.setRenderTarget=function(R,Z=0,ot=0){V=R,F=Z,L=ot;let lt=!0,Q=null,bt=!1,It=!1;if(R){const Dt=Ht.get(R);if(Dt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(z.FRAMEBUFFER,null),lt=!1;else if(Dt.__webglFramebuffer===void 0)ue.setupRenderTarget(R);else if(Dt.__hasExternalTextures)ue.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const te=R.depthTexture;if(Dt.__boundDepthTexture!==te){if(te!==null&&Ht.has(te)&&(R.width!==te.image.width||R.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(R)}}const qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);const ne=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[Z])?Q=ne[Z][ot]:Q=ne[Z],bt=!0):R.samples>0&&ue.useMultisampledRTT(R)===!1?Q=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?Q=ne[ot]:Q=ne,k.copy(R.viewport),at.copy(R.scissor),ct=R.scissorTest}else k.copy(Vt).multiplyScalar(K).floor(),at.copy(le).multiplyScalar(K).floor(),ct=Re;if(ot!==0&&(Q=So),Ot.bindFramebuffer(z.FRAMEBUFFER,Q)&&lt&&Ot.drawBuffers(R,Q),Ot.viewport(k),Ot.scissor(at),Ot.setScissorTest(ct),bt){const Dt=Ht.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Dt.__webglTexture,ot)}else if(It){const Dt=Z;for(let qt=0;qt<R.textures.length;qt++){const ne=Ht.get(R.textures[qt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+qt,ne.__webglTexture,ot,Dt)}}else if(R!==null&&ot!==0){const Dt=Ht.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,ot)}D=-1},this.readRenderTargetPixels=function(R,Z,ot,lt,Q,bt,It,Ft=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt){Ot.bindFramebuffer(z.FRAMEBUFFER,Dt);try{const qt=R.textures[Ft],ne=qt.format,te=qt.type;if(!Jt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-lt&&ot>=0&&ot<=R.height-Q&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ft),z.readPixels(Z,ot,lt,Q,Kt.convert(ne),Kt.convert(te),bt))}finally{const qt=V!==null?Ht.get(V).__webglFramebuffer:null;Ot.bindFramebuffer(z.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,Z,ot,lt,Q,bt,It,Ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt)if(Z>=0&&Z<=R.width-lt&&ot>=0&&ot<=R.height-Q){Ot.bindFramebuffer(z.FRAMEBUFFER,Dt);const qt=R.textures[Ft],ne=qt.format,te=qt.type;if(!Jt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.bufferData(z.PIXEL_PACK_BUFFER,bt.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ft),z.readPixels(Z,ot,lt,Q,Kt.convert(ne),Kt.convert(te),0);const Be=V!==null?Ht.get(V).__webglFramebuffer:null;Ot.bindFramebuffer(z.FRAMEBUFFER,Be);const $e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ET(z,$e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,bt),z.deleteBuffer(Se),z.deleteSync($e),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,ot=0){const lt=Math.pow(2,-ot),Q=Math.floor(R.image.width*lt),bt=Math.floor(R.image.height*lt),It=Z!==null?Z.x:0,Ft=Z!==null?Z.y:0;ue.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,ot,0,0,It,Ft,Q,bt),Ot.unbindTexture()};const ys=z.createFramebuffer(),Xc=z.createFramebuffer();this.copyTextureToTexture=function(R,Z,ot=null,lt=null,Q=0,bt=null){bt===null&&(Q!==0?(Tl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=Q,Q=0):bt=0);let It,Ft,Dt,qt,ne,te,Se,Be,$e;const Pe=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(ot!==null)It=ot.max.x-ot.min.x,Ft=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,qt=ot.min.x,ne=ot.min.y,te=ot.isBox3?ot.min.z:0;else{const cn=Math.pow(2,-Q);It=Math.floor(Pe.width*cn),Ft=Math.floor(Pe.height*cn),R.isDataArrayTexture?Dt=Pe.depth:R.isData3DTexture?Dt=Math.floor(Pe.depth*cn):Dt=1,qt=0,ne=0,te=0}lt!==null?(Se=lt.x,Be=lt.y,$e=lt.z):(Se=0,Be=0,$e=0);const Ue=Kt.convert(Z.format),ee=Kt.convert(Z.type);let ze;Z.isData3DTexture?(ue.setTexture3D(Z,0),ze=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ue.setTexture2DArray(Z,0),ze=z.TEXTURE_2D_ARRAY):(ue.setTexture2D(Z,0),ze=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);const _e=z.getParameter(z.UNPACK_ROW_LENGTH),xn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ii=z.getParameter(z.UNPACK_SKIP_PIXELS),Ne=z.getParameter(z.UNPACK_SKIP_ROWS),Pa=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qt),z.pixelStorei(z.UNPACK_SKIP_ROWS,ne),z.pixelStorei(z.UNPACK_SKIP_IMAGES,te);const Ke=R.isDataArrayTexture||R.isData3DTexture,Hn=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){const cn=Ht.get(R),an=Ht.get(Z),Pn=Ht.get(cn.__renderTarget),ir=Ht.get(an.__renderTarget);Ot.bindFramebuffer(z.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let Gi=0;Gi<Dt;Gi++)Ke&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,Q,te+Gi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(Z).__webglTexture,bt,$e+Gi)),z.blitFramebuffer(qt,ne,It,Ft,Se,Be,It,Ft,z.DEPTH_BUFFER_BIT,z.NEAREST);Ot.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Ht.has(R)){const cn=Ht.get(R),an=Ht.get(Z);Ot.bindFramebuffer(z.READ_FRAMEBUFFER,ys),Ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xc);for(let Pn=0;Pn<Dt;Pn++)Ke?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,Q,te+Pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,Q),Hn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,an.__webglTexture,bt,$e+Pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,an.__webglTexture,bt),Q!==0?z.blitFramebuffer(qt,ne,It,Ft,Se,Be,It,Ft,z.COLOR_BUFFER_BIT,z.NEAREST):Hn?z.copyTexSubImage3D(ze,bt,Se,Be,$e+Pn,qt,ne,It,Ft):z.copyTexSubImage2D(ze,bt,Se,Be,qt,ne,It,Ft);Ot.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Hn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(ze,bt,Se,Be,$e,It,Ft,Dt,Ue,ee,Pe.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(ze,bt,Se,Be,$e,It,Ft,Dt,Ue,Pe.data):z.texSubImage3D(ze,bt,Se,Be,$e,It,Ft,Dt,Ue,ee,Pe):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,bt,Se,Be,It,Ft,Ue,ee,Pe.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,bt,Se,Be,Pe.width,Pe.height,Ue,Pe.data):z.texSubImage2D(z.TEXTURE_2D,bt,Se,Be,It,Ft,Ue,ee,Pe);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ii),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ne),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pa),bt===0&&Z.generateMipmaps&&z.generateMipmap(ze),Ot.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&ue.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ue.setTextureCube(R,0):R.isData3DTexture?ue.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ue.setTexture2DArray(R,0):ue.setTexture2D(R,0),Ot.unbindTexture()},this.resetState=function(){F=0,L=0,V=null,Ot.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=De._getDrawingBufferColorSpace(e),i.unpackColorSpace=De._getUnpackColorSpace()}}const Pc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const XC=new em(-1,1,1,-1,0,1);class qC extends na{constructor(){super(),this.setAttribute("position",new Ua([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ua([0,2,0,0,2,0],2))}}const YC=new qC;class im{constructor(e){this._mesh=new on(YC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,XC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class cS extends vo{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof jn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bl.clone(e.uniforms),this.material=new jn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new im(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ex extends vo{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),u=e.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),u.buffers.stencil.setClear(d),u.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class WC extends vo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jC{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new xe);this._width=s.width,this._height=s.height,i=new Fi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wa}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cS(Pc),this.copyPass.material.blending=Ca,this.clock=new rb}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,u=this.passes.length;l<u;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),h.needsSwap){if(s){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}Ex!==void 0&&(h instanceof Ex?s=!0:h instanceof WC&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Cc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ZC extends vo{constructor(){super(),this.uniforms=bl.clone(Cc.uniforms),this.material=new JT({name:Cc.name,uniforms:this.uniforms,vertexShader:Cc.vertexShader,fragmentShader:Cc.fragmentShader}),this._fsQuad=new im(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},De.getTransfer(this._outputColorSpace)===ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cx?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wx?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dx?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ux?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lx?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ox?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nx&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class KC extends vo{constructor(e,i,s=null,l=null,u=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new we}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let u,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(u=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),e.autoClear=l}}const QC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class mo extends vo{constructor(e,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new we(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new Fi(u,h,{type:wa}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let _=0;_<this.nMips;_++){const g=new Fi(u,h,{type:wa});g.texture.name="UnrealBloomPass.h"+_,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const S=new Fi(u,h,{type:wa});S.texture.name="UnrealBloomPass.v"+_,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),u=Math.round(u/2),h=Math.round(h/2)}const d=QC;this.highPassUniforms=bl.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jn({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[3,5,7,9,11];u=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let _=0;_<this.nMips;_++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[_])),this.separableBlurMaterials[_].uniforms.invSize.value=new xe(1/u,1/h),u=Math.round(u/2),h=Math.round(h/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new rt(1,1,1),new rt(1,1,1),new rt(1,1,1),new rt(1,1,1),new rt(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bl.clone(Pc.uniforms),this.blendMaterial=new jn({uniforms:this.copyUniforms,vertexShader:Pc.vertexShader,fragmentShader:Pc.fragmentShader,blending:ba,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new we,this._oldClearAlpha=1,this._basic=new Ai,this._fsQuad=new im(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(s,l),this.renderTargetsVertical[u].setSize(s,l),this.separableBlurMaterials[u].uniforms.invSize.value=new xe(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,u){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const h=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),u&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=mo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=mo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this._fsQuad.render(e),d=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=h}_getSeparableBlurMaterial(e){const i=[];for(let s=0;s<e;s++)i.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new jn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new jn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}mo.BlurDirectionX=new xe(1,0);mo.BlurDirectionY=new xe(0,1);const JC={uniforms:{tDiffuse:{value:null},time:{value:0},aspect:{value:1.6}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float time; uniform float aspect; varying vec2 vUv;
    float rand(vec2 c){ return fract(sin(dot(c, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = (vUv - 0.5) * vec2(aspect, 1.0);
      float v = smoothstep(1.15, 0.35, length(d));
      c.rgb *= mix(0.62, 1.0, v);
      c.rgb = mix(c.rgb, c.rgb * vec3(1.06, 0.98, 0.9), 0.5);
      c.rgb += (rand(vUv * 900.0 + time) - 0.5) * 0.025;
      gl_FragColor = c;
    }`};function wc(o,e=128){const i=document.createElement("canvas");i.width=i.height=e;const s=i.getContext("2d"),l=s.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);for(const[h,d]of o)l.addColorStop(h,d);s.fillStyle=l,s.fillRect(0,0,e,e);const u=new ro(i);return u.colorSpace=gn,u}function $C(){const o=document.createElement("canvas");o.width=64,o.height=256;const e=o.getContext("2d"),i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(255,226,160,0.9)"),i.addColorStop(.7,"rgba(255,200,120,0.35)"),i.addColorStop(1,"rgba(255,190,110,0)"),e.fillStyle=i,e.fillRect(0,0,64,256),e.globalCompositeOperation="destination-in";const s=e.createLinearGradient(0,0,64,0);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.5,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,0,64,256);const l=new ro(o);return l.colorSpace=gn,l}const bi=new Ul(1,1);class t2{constructor(e,i){this.canvas=e,this.engine=i,this.renderer=new kC({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=gn,this.scene.background=new we("#140d0a"),this.camera=new em(0,1,0,-1,-10,10),this.bgMesh=new on(bi,new Ai({color:16777215,depthTest:!1,depthWrite:!1})),this.bgMesh.renderOrder=0,this.scene.add(this.bgMesh);const s=140,l=new Float32Array(s*3);this.dustSeed=new Float32Array(s*3);for(let h=0;h<s;h++)this.dustSeed[h*3]=Math.random(),this.dustSeed[h*3+1]=Math.random(),this.dustSeed[h*3+2]=Math.random();const u=new na;u.setAttribute("position",new Hi(l,3)),this.dust=new QT(u,new nS({size:3,map:this.softTex,color:"#ffe2a8",transparent:!0,opacity:.75,blending:ba,depthTest:!1,depthWrite:!1,sizeAttenuation:!1})),this.dust.renderOrder=5e3,this.scene.add(this.dust),this.composer=new jC(this.renderer),this.composer.addPass(new KC(this.scene,this.camera)),this.bloom=new mo(new xe(512,512),.55,.55,.78),this.composer.addPass(this.bloom),this.grade=new cS(JC),this.composer.addPass(this.grade),this.composer.addPass(new ZC)}canvas;engine;renderer;scene=new WT;camera;composer;bloom;grade;bgTex=null;bgMesh;layoutKey="";chars=new Map;screens=new Map;lights=[];rays=[];dust;dustSeed;board=null;particles=[];glowTex=wc([[0,"rgba(255,210,130,1)"],[.25,"rgba(255,170,80,0.45)"],[1,"rgba(255,150,60,0)"]]);softTex=wc([[0,"rgba(255,255,255,1)"],[.5,"rgba(255,255,255,0.35)"],[1,"rgba(255,255,255,0)"]],64);shadowTex=wc([[0,"rgba(20,10,8,0.55)"],[.6,"rgba(20,10,8,0.25)"],[1,"rgba(20,10,8,0)"]],64);ringTex=wc([[0,"rgba(255,255,255,0)"],[.62,"rgba(255,255,255,0)"],[.78,"rgba(255,255,255,0.9)"],[1,"rgba(255,255,255,0)"]],128);rayTex=$C();bodyTextures=new Map;hovered=null;picked=null;width=1672;height=940;resize(e,i){if(e<2||i<2)return;const s=Math.min(window.devicePixelRatio,2);this.renderer.setPixelRatio(s),this.renderer.setSize(e,i,!1),this.composer.setPixelRatio(s),this.composer.setSize(e,i),this.grade.uniforms.aspect.value=e/i}setLayout(e){const i=JSON.stringify(e);if(i===this.layoutKey)return;const s=!this.layoutKey||JSON.parse(this.layoutKey).background!==e.background;this.layoutKey=i,this.width=e.width,this.height=e.height,Object.assign(this.camera,{left:0,right:e.width,top:0,bottom:-e.height}),this.camera.updateProjectionMatrix(),this.bgMesh.scale.set(e.width,e.height,1),this.bgMesh.position.set(e.width/2,-e.height/2,0),s&&new ab().load(e.background,l=>{l.colorSpace=gn,l.anisotropy=4,this.bgTex=l,this.bgMesh.material.map=l,this.bgMesh.material.needsUpdate=!0;for(const u of this.chars.values())this.attachChairTexture(u)});for(const l of this.lights)this.scene.remove(l.mesh);this.lights=(e.lights??[]).map((l,u)=>{const h=e.height*.36,d=new on(bi,new Ai({map:this.glowTex,transparent:!0,blending:ba,depthTest:!1,depthWrite:!1,opacity:.55}));return d.scale.set(h,h,1),d.position.set(l.x,-l.y,0),d.renderOrder=4e3,this.scene.add(d),{mesh:d,phase:u*1.7}});for(const l of this.rays)this.scene.remove(l.mesh);this.rays=[0,1,2,3].map(l=>{const u=new on(bi,new Ai({map:this.rayTex,transparent:!0,blending:ba,depthTest:!1,depthWrite:!1,opacity:.18})),h=e.height*.78;return u.scale.set(e.width*(.05+l*.012),h,1),u.rotation.z=.78+l*.05,u.position.set(e.width*(.12+l*.045),-e.height*(.42+l*.03),0),u.renderOrder=4100,this.scene.add(u),{mesh:u,phase:l*2.1}});for(const l of this.screens.values())this.scene.remove(l.mesh,l.glow);if(this.screens.clear(),this.board&&this.scene.remove(this.board.mesh),this.board=null,e.board){const l=document.createElement("canvas");l.width=640,l.height=Math.round(640*e.board.h/e.board.w);const u=new ro(l);u.colorSpace=gn;const h=new on(bi,new Ai({map:u,transparent:!0,depthTest:!1,depthWrite:!1}));h.scale.set(e.board.w,e.board.h,1),h.position.set(e.board.x+e.board.w/2,-(e.board.y+e.board.h/2),0),h.renderOrder=1,this.scene.add(h),this.board={canvas:l,tex:u,mesh:h,text:"\0"}}}attachChairTexture(e){if(!this.bgTex)return;e.chairTex?.dispose();const i=this.bgTex.clone();i.needsUpdate=!0,e.chairTex=i,e.chair.material.map=i,e.chair.material.needsUpdate=!0}bodyTexture(e){let i=this.bodyTextures.get(e.key);if(!i){if(i=new ro(e.canvas),i.magFilter=Wn,i.minFilter=Wn,i.generateMipmaps=!1,i.colorSpace=gn,this.bodyTextures.size>600){for(const s of this.bodyTextures.values())s.dispose();this.bodyTextures.clear()}this.bodyTextures.set(e.key,i)}return i}view(e){let i=this.chars.get(e.id);if(i)return i;const s=new _l,l=m=>new Ai({transparent:!0,depthTest:!1,depthWrite:!1,...m}),u=new on(bi,l({map:this.shadowTex})),h=new on(bi,l({map:this.ringTex,blending:ba,opacity:0})),d=new on(bi,l({alphaTest:.5})),p=new on(bi,l({}));return s.add(u,h,d,p),this.scene.add(s),i={group:s,body:d,shadow:u,ring:h,chair:p,chairTex:null,pose:""},this.attachChairTexture(i),this.chars.set(e.id,i),i}screenFor(e,i){const s=String(e);let l=this.screens.get(s);if(l)return l;const u=document.createElement("canvas");u.width=96,u.height=52;const h=new ro(u);h.magFilter=Wn,h.colorSpace=gn;const d=new on(bi,new Ai({map:h,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0})),p=new on(bi,new Ai({map:this.softTex,color:"#7fb4ff",transparent:!0,blending:ba,depthTest:!1,depthWrite:!1,opacity:0})),m=this.engine.scaleAt(i.y),_=this.engine.seatOf(i.agent),g=25*m,S=13*m;return d.scale.set(g,S,1),d.position.set(_.x,-(_.y-38*m+S/2),0),p.scale.set(g*2.6,S*3.4,1),p.position.copy(d.position),d.renderOrder=2,p.renderOrder=3,this.scene.add(d,p),l={canvas:u,tex:h,mesh:d,glow:p,level:0,line:0},this.screens.set(s,l),l}paintScreen(e,i){const s=e.canvas.getContext("2d"),l=e.canvas.width,u=e.canvas.height;s.fillStyle="#0a1020",s.fillRect(0,0,l,u);const h=["#7be08a","#5fc9e8","#f2c14e","#e86fa8","#c8c8d8","#9b7bf2"],d=5,p=i*22,m=Math.floor(p/d);for(let _=0;_<u/d+2;_++){const g=m+_,S=u-(p%d+_*d),M=Math.abs(Math.sin(g*91.7)*1e3)%1,T=Math.abs(g)%4*6;s.fillStyle=h[Math.abs(g)%h.length],s.fillRect(4+T,S,(l-12-T)*(.25+M*.7),3)}Math.floor(i*2)%2===0&&(s.fillStyle="#ffffff",s.fillRect(4,u-7,4,4)),e.tex.needsUpdate=!0}paintBoard(){const e=this.board;if(!e)return;const i=`${this.engine.boardTitle}${this.engine.boardText}`;if(i===e.text)return;e.text=i;const s=e.canvas.getContext("2d"),l=e.canvas.width,u=e.canvas.height;if(s.clearRect(0,0,l,u),!this.engine.boardText){e.tex.needsUpdate=!0;return}s.fillStyle="#2f3b8f",s.font=`bold ${Math.round(u*.15)}px Silkscreen, monospace`,s.fillText(this.engine.boardTitle,l*.05,u*.2),s.fillStyle="#e0564d",s.fillRect(l*.05,u*.25,l*.18,3);const h=Math.round(u*.13);s.fillStyle="#1f1a2b",s.font=`${h}px "Pixelify Sans", monospace`;const d=[];let p="";for(const _ of this.engine.boardText.split(/\s+/)){const g=p?`${p} ${_}`:_;s.measureText(g).width>l*.9?(d.push(p),p=_):p=g}p&&d.push(p);const m=Math.floor(u*.66/(h*1.25));d.slice(0,m).forEach((_,g)=>{const S=g===m-1&&d.length>m?`${_.slice(0,-2)}…`:_;s.fillText(S,l*.05,u*.42+g*h*1.25)}),e.tex.needsUpdate=!0}spawn(e){const i=(s,l,u=!0)=>{const h=new on(bi,new Ai({map:this.softTex,color:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:u?ba:er}));return h.scale.set(l,l,1),h.renderOrder=6e3,this.scene.add(h),h};if(e.kind==="sparkle")for(let s=0;s<26;s++){const l=s/26*Math.PI*2,u=60+Math.random()*120,h=i(s%3===0?"#fff3c4":e.color,6+Math.random()*8);h.position.set(e.x,-e.y,0),this.particles.push({mesh:h,vx:Math.cos(l)*u,vy:Math.sin(l)*u+80,life:0,max:.9+Math.random()*.5,spin:0})}else if(e.kind==="paper"&&e.tx!==void 0&&e.ty!==void 0){const s=document.createElement("canvas");s.width=10,s.height=12;const l=s.getContext("2d");l.fillStyle="#1a1320",l.fillRect(0,0,10,12),l.fillStyle="#fffaf0",l.fillRect(1,1,8,10),l.fillStyle="#9b93ad";for(let d=3;d<10;d+=2)l.fillRect(2,d,6,1);const u=new ro(s);u.magFilter=Wn,u.colorSpace=gn;const h=new on(bi,new Ai({map:u,transparent:!0,depthTest:!1,depthWrite:!1}));h.scale.set(30,36,1),h.renderOrder=6001,h.position.set(e.x,-e.y,0),this.scene.add(h),this.particles.push({mesh:h,vx:0,vy:0,life:0,max:.75,spin:6,sx:e.x,sy:e.y,tx:e.tx,ty:e.ty})}}render(e){const i=this.engine;if(!i.layout)return;this.setLayout(i.layout);const s=i.now;for(const h of i.effects.splice(0))this.spawn(h);const l=new Set;for(const h of i.chars.values()){l.add(h.id);const d=this.view(h),p=i.spriteRect(h),m=100+h.y,_=this.bodyTexture(p.frame);p.frame.key!==d.pose&&(d.body.material.map=_,d.body.material.needsUpdate=!0,d.pose=p.frame.key);const g=this.hovered===h.id||this.picked===h.id;d.body.material.color.setScalar(g?1.18:1),d.body.scale.set(p.frame.flip?-p.w:p.w,p.h,1),d.body.position.set(p.x+p.w/2,-(p.y+p.h/2),0),d.body.renderOrder=m+.2;const S=p.s*(h.seated?22:13);d.shadow.scale.set(S,S*.32,1),d.shadow.position.set(h.x,-(h.seated?h.y+9*p.s:h.y),0),d.shadow.renderOrder=m,d.shadow.visible=!h.seated;const M=p.s*(h.seated?26:16);d.ring.scale.set(M,M*.34,1),d.ring.position.set(h.x,-(h.seated?h.y+10*p.s:h.y),0),d.ring.renderOrder=m+.1,d.ring.material.color.set(h.agent.appearance.shirt);const T=this.picked===h.id?.95:this.hovered===h.id?.5:h.working?.35+.2*Math.sin(s*5):0;if(d.ring.material.opacity+=(T-d.ring.material.opacity)*Math.min(1,e*10),d.chair.visible=h.seated&&!!d.chairTex,d.chair.visible&&d.chairTex){const A=h.x-12*p.s,y=h.y-12.4*p.s,x=24*p.s,N=17.5*p.s;d.chairTex.repeat.set(x/this.width,N/this.height),d.chairTex.offset.set(A/this.width,1-(y+N)/this.height),d.chair.scale.set(x,N,1),d.chair.position.set(A+x/2,-(y+N/2),0),d.chair.renderOrder=m+.3}if(h.seated){const A=this.screenFor(h.agent.seat,h),y=h.working?1:0;A.level+=(y-A.level)*Math.min(1,e*4),A.mesh.material.opacity=A.level*.95,A.glow.material.opacity=A.level*(.35+.08*Math.sin(s*9)),A.level>.02&&this.paintScreen(A,s)}}for(const[h,d]of this.chars)l.has(h)||(this.scene.remove(d.group),d.chairTex?.dispose(),this.chars.delete(h));for(const[h,d]of this.screens)[...i.chars.values()].some(m=>m.seated&&String(m.agent.seat)===h&&m.working)||(d.level+=(0-d.level)*Math.min(1,e*4),d.mesh.material.opacity=d.level*.95,d.glow.material.opacity=d.level*.35);for(const h of this.lights){const d=.82+.12*Math.sin(s*2.6+h.phase)+(Math.sin(s*23+h.phase*5)>.985?-.35:0);h.mesh.material.opacity=.55*d}for(const h of this.rays)h.mesh.material.opacity=.13+.06*Math.sin(s*.7+h.phase);const u=this.dust.geometry.attributes.position;for(let h=0;h<u.count;h++){const d=this.dustSeed[h*3],p=this.dustSeed[h*3+1],m=this.dustSeed[h*3+2],g=(d+s*.01*(.5+m))%1*this.height*.85,S=this.width*.04+g*.62+p*this.width*.22+Math.sin(s*.6+d*20)*10,M=this.height*.08+g+Math.cos(s*.5+p*30)*8;u.setXYZ(h,S,-M,0)}u.needsUpdate=!0,this.dust.material.size=Math.max(2,this.renderer.domElement.width/this.width*3.2);for(let h=this.particles.length-1;h>=0;h--){const d=this.particles[h];d.life+=e;const p=d.life/d.max;if(d.tx!==void 0&&d.ty!==void 0&&d.sx!==void 0&&d.sy!==void 0){const m=1-Math.pow(1-Math.min(1,p),3),_=d.sx+(d.tx-d.sx)*m,g=d.sy+(d.ty-d.sy)*m-Math.sin(Math.min(1,p)*Math.PI)*70;d.mesh.position.set(_,-g,0),d.mesh.rotation.z=Math.sin(p*d.spin)*.4,d.mesh.material.opacity=p>.85?(1-p)/.15:1}else d.vy-=260*e,d.mesh.position.x+=d.vx*e,d.mesh.position.y+=d.vy*e,d.mesh.material.opacity=Math.max(0,1-p);p>=1&&(this.scene.remove(d.mesh),d.mesh.material.map?.dispose(),d.mesh.material.dispose(),this.particles.splice(h,1))}this.paintBoard(),this.grade.uniforms.time.value=s,this.composer.render(e)}dispose(){for(const e of this.bodyTextures.values())e.dispose();this.composer.dispose(),this.renderer.dispose()}}function e2({engine:o,office:e,target:i,onPick:s,editLayout:l,onLayout:u}){const h=oe.useRef(null),d=oe.useRef(null),[p,m]=oe.useState([]),[_,g]=oe.useState(e.layout.seats),S=oe.useRef(null),M=e.layout;oe.useEffect(()=>g(e.layout.seats),[e.layout.seats]);const T=oe.useRef(null);oe.useEffect(()=>{const x=new t2(h.current,o);T.current=x;const N=new ResizeObserver(([L])=>x.resize(L.contentRect.width,L.contentRect.height));N.observe(d.current);let P=0,C=performance.now(),I=0;const F=L=>{const V=Math.min(.05,(L-C)/1e3);C=L,o.update(V),x.render(V),I+=V,I>1/30&&(I=0,m(o.snapshots())),P=requestAnimationFrame(F)};return P=requestAnimationFrame(F),()=>{cancelAnimationFrame(P),N.disconnect(),x.dispose(),T.current=null}},[o]),oe.useEffect(()=>{T.current&&(T.current.picked=i)},[i]);const A=x=>{const N=d.current.getBoundingClientRect();return{x:(x.clientX-N.left)/N.width*M.width,y:(x.clientY-N.top)/N.height*M.height}},y=(x,N)=>({left:`${x/M.width*100}%`,top:`${N/M.height*100}%`});return X.jsxs("div",{ref:d,className:`office ${l?"editing":""}`,style:{aspectRatio:`${M.width} / ${M.height}`},onPointerMove:x=>{if(S.current===null)return;const N=A(x);g(P=>P.map((C,I)=>I===S.current?{x:Math.round(N.x),y:Math.round(N.y)}:C))},onPointerUp:()=>{S.current!==null&&(S.current=null,u({...M,seats:_}))},children:[X.jsx("canvas",{ref:h,onPointerMove:x=>{if(l||!T.current)return;const N=A(x);T.current.hovered=o.hit(N.x,N.y)},onPointerLeave:()=>{T.current&&(T.current.hovered=null)},onClick:x=>{if(l)return;const N=A(x);s(o.hit(N.x,N.y))}}),X.jsxs("div",{className:"overlay",children:[!l&&p.map(x=>X.jsxs("div",{className:`tag ${i===x.id?"picked":""} ${x.working?"busy":""}`,style:{...y(x.x,x.top),"--c":x.color},onClick:()=>s(i===x.id?null:x.id),children:[x.bubble&&X.jsx("div",{className:"bubble",children:x.bubble}),!x.bubble&&x.thinking&&X.jsxs("div",{className:"bubble think",children:["pensando",X.jsx("span",{className:"dots"})]}),!x.bubble&&!x.thinking&&x.working&&X.jsxs("div",{className:"bubble typing",children:["escribiendo",X.jsx("span",{className:"dots"})]}),X.jsxs("div",{className:"plate",children:[X.jsxs("b",{children:[x.lead&&"★ ",x.name]}),X.jsx("span",{children:x.role})]})]},x.id)),l&&_.map((x,N)=>X.jsx("div",{className:"seat-handle",style:y(x.x,x.y),onPointerDown:P=>{P.preventDefault(),S.current=N},onDoubleClick:()=>{if(_.length<=1)return;const P=_.filter((C,I)=>I!==N);g(P),u({...M,seats:P})},children:N+1},N)),l&&X.jsxs("div",{className:"layout-help",children:["Arrastrá los números al centro de cada silla · doble click borra ·"," ",X.jsx("button",{onClick:()=>{const x=[..._,{x:Math.round(M.width/2),y:Math.round(M.height*.85)}];g(x),u({...M,seats:x})},children:"+ escritorio"})]})]})]})}function n2(){const o=oe.useMemo(()=>new FE,[]),[e,i]=oe.useState(null),[s,l]=oe.useState([]),[u,h]=oe.useState(null),[d,p]=oe.useState("office"),[m,_]=oe.useState(!1),[g,S]=oe.useState([]),[M,T]=oe.useState({}),A=oe.useCallback(C=>{o.handle(C),C.type==="office"&&(i(C.office),h(I=>I&&C.office.agents.some(F=>F.id===I)?I:null)),C.type==="permission_request"&&S(I=>[...I.filter(F=>F.callId!==C.callId),C]),C.type==="permission_resolved"&&S(I=>I.filter(F=>F.callId!==C.callId)),C.type==="look_progress"&&T(I=>({...I,[C.agentId]:{status:C.status,error:C.error}})),l(I=>fE(I,C))},[o]),y=lE(A),x=s.reduce((C,I)=>C+I.entries.reduce((F,L)=>F+L.tokens,0),0),N=s.some(C=>!C.done),P=new Set(s.filter(C=>!C.done).flatMap(C=>C.entries.filter(I=>I.status==="working").map(I=>I.agentId)));return e?X.jsxs("div",{className:"app",children:[X.jsxs("header",{className:"top",children:[X.jsxs("div",{className:"brand",children:[X.jsx("div",{className:"logo",children:"▦"}),X.jsxs("div",{children:[X.jsx("b",{children:e.name}),X.jsx("small",{children:"הצוות הדיגיטלי של עמית מיטרני"})]}),X.jsxs("span",{className:`live ${y?"":"off"}`,children:["● ",y?"מחובר":"מנותק"]})]}),X.jsxs("nav",{children:[X.jsx("button",{className:d==="office"?"on":"",onClick:()=>p("office"),children:"🏢 המשרד"}),X.jsxs("button",{className:d==="team"?"on":"",onClick:()=>p("team"),children:["👥 הצוות ",X.jsx("em",{children:e.agents.length})]}),X.jsx("button",{className:d==="models"?"on":"",onClick:()=>p("models"),children:"🔌 חיבור AI"})]}),X.jsxs("div",{className:"stats",children:[X.jsxs("span",{children:["משימות ",X.jsx("b",{children:s.length})]}),X.jsxs("span",{children:["טוקנים ",X.jsx("b",{children:x.toLocaleString("he-IL")})]}),X.jsxs("span",{children:["עובדים ",X.jsx("b",{children:P.size})]})]})]}),X.jsxs("aside",{className:"connection-note",role:"status",children:["המשרד הפרטי שלך. השיחות מוגנות בחשבון המנהל. הצוות מופעל בשליחת משימה; פרסום לרשתות ומשימות ברקע עדיין אינם פעילים. ",X.jsx("a",{href:"https://amitgic.co.il/",target:"_blank",rel:"noreferrer",children:"האתר שלך"})," · ",X.jsx("a",{href:"https://www.instagram.com/amitmiterani_magic/",target:"_blank",rel:"noreferrer",children:"אינסטגרם"})," · ",X.jsx("a",{href:"https://www.facebook.com/amitgic/",target:"_blank",rel:"noreferrer",children:"פייסבוק"})," · ",X.jsx("a",{href:"https://www.tiktok.com/@amitmagic",target:"_blank",rel:"noreferrer",children:"טיקטוק"})," · ",X.jsx("a",{href:"https://www.youtube.com/@amitmagician6",target:"_blank",rel:"noreferrer",children:"יוטיוב"})]}),d==="office"&&X.jsxs("main",{className:"main",children:[X.jsxs("section",{className:"panel stage",children:[X.jsxs("header",{className:"panel-head",children:[X.jsxs("span",{children:[X.jsx("i",{className:`dot ${N?"on":""}`})," המשרד"]}),X.jsxs("div",{className:"stage-actions",children:[u&&X.jsxs("button",{className:"ghost",onClick:()=>h(null),children:["בשיחה עם ",e.agents.find(C=>C.id===u)?.name," ✕"]}),X.jsx("button",{className:`ghost ${m?"on":""}`,onClick:()=>_(C=>!C),children:m?"✓ סיום":"✥ שולחנות"})]})]}),X.jsx(e2,{engine:o,office:e,target:u,onPick:h,editLayout:m,onLayout:C=>{ms.saveLayout(C)}}),X.jsxs("footer",{className:"stage-foot",children:[X.jsxs("span",{children:["● ",e.agents.length-P.size,"/",e.agents.length," פנויים"]}),X.jsx("span",{children:"לחצו על דמות כדי לפנות אליה ישירות"})]})]}),X.jsx(pE,{office:e,runs:s,target:u,setTarget:h,busy:N,onSend:async C=>{await ms.send(C,u)}})]}),d==="team"&&X.jsx(PE,{office:e,looks:M}),d==="models"&&X.jsx(xE,{office:e}),g.length>0&&X.jsx(vE,{office:e,request:g[0],queued:g.length-1,onDecide:async C=>{const I=g[0];S(F=>F.filter(L=>L.callId!==I.callId));try{await ms.permission(I.callId,C)}catch{return}}})]}):X.jsx("div",{className:"boot",children:X.jsxs("div",{className:"boot-box",children:[X.jsx("b",{children:"המשרד של עמית"}),X.jsx("span",{children:"מתחבר למשרד המאובטח…"})]})})}function i2(){const[o,e]=oe.useState(null),[i,s]=oe.useState(!0),[l,u]=oe.useState("");return oe.useEffect(()=>{let d=()=>{},p=!0;return Fc().then(({auth:m,sdk:_})=>{p&&(d=_.onAuthStateChanged(m,g=>{p&&(e(g),s(!1))}),_.getRedirectResult(m).catch(()=>{}))}).catch(()=>{p&&(u("לא הצלחנו להתחבר לשירות הכניסה. נסו לפתוח ב-Safari או ב-Chrome."),s(!1))}),()=>{p=!1,d()}},[]),o?.email?.toLowerCase()==="amitmagician6@gmail.com"&&o.emailVerified?X.jsxs(X.Fragment,{children:[X.jsx("button",{className:"private-signout",onClick:()=>{yv()},children:"יציאה"}),X.jsx(n2,{})]}):X.jsx("main",{className:"private-gate",dir:"rtl",children:X.jsxs("section",{children:[X.jsx("div",{className:"gate-emblem",children:"✦"}),X.jsx("p",{className:"gate-kicker",children:"MAGIC OFFICE"}),X.jsx("h1",{children:"המשרד הפרטי של עמית"}),X.jsx("p",{children:"מקום אחד לצוות, לרעיונות ולמשימות שלך."}),X.jsx("p",{className:"gate-hint",children:i?"בודק את ההתחברות…":o?"החשבון הזה אינו מורשה. יש להיכנס בחשבון המנהל.":"הכניסה מוגבלת לבעל האתר. מידע המשרד נטען רק לאחר אימות בשרת."}),!i&&X.jsx("button",{onClick:()=>{u(""),(o?yv():Promise.resolve()).then(oE).catch(()=>u("ההתחברות לא הושלמה. נסו שוב, או פתחו את הקישור בדפדפן Safari או Chrome."))},children:"כניסה מאובטחת עם Google"}),l&&X.jsx("p",{role:"alert",children:l}),X.jsx("a",{href:"/",children:"חזרה לאתר"})]})})}eE.createRoot(document.getElementById("root")).render(X.jsx(oe.StrictMode,{children:X.jsx(i2,{})}));
