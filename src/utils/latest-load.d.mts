export function createLatestLoad<T>(load:()=>Promise<T>,commit:(value:T)=>void,options?:{timeoutMs?:number}):{run:()=>Promise<T>;invalidate:()=>void};
