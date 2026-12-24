import {withRequestDeadline} from './request-deadline.mjs';

export function createLatestLoad(load,commit,{timeoutMs=60000}={}){
 let generation=0,latest=null;
 const superseded=()=>{if(latest)return latest;throw Error('انتهت جلسة المزامنة. أعد تسجيل الدخول.');};
 return {
  run(){const current=++generation;
   const request=withRequestDeadline(load,{timeoutMs}).then(value=>{if(current!==generation)return superseded();commit(value);return value;},error=>{if(current!==generation)return superseded();throw error;});
   latest=request;return request;
  },
  invalidate(){generation++;latest=null;}
 };
}
