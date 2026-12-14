// Hub-only provisional read port; no authority is conferred by UI state.
export type Principal={userId:string;sessionId:string;expiresAt:string};
export type Family={id:string;name:string;createdAt:string};
export type Membership={familyId:string;userId:string;role:'owner'|'admin'|'member';status:'active'|'revoked';createdAt:string};
export type Reply<T>={data:T;meta?:unknown};
export interface Consumer { me():Promise<Reply<Principal>>; families():Promise<Reply<Family[]>>; members(id:string):Promise<Reply<Membership[]>> }
export class ApiError extends Error { constructor(public readonly status:number,public readonly code:string){super(code)} }
export type State={phase:'idle'|'loading'|'ready'|'error'|'expired';principal:Principal|null;families:Family[];selected:string|null;members:Membership[]};
const blank=():State=>({phase:'idle',principal:null,families:[],selected:null,members:[]});
export class HubController {
 state:State=blank();
 private revision=0;
 private timer:ReturnType<typeof setTimeout>|undefined;
 constructor(private readonly port:Consumer,private readonly publish:(state:State)=>void,private readonly now=Date.now){}
 private set(s:State){this.state=s;this.publish(s)}
 private clearTimer(){if(this.timer!==undefined)clearTimeout(this.timer);this.timer=undefined}
 reset(){++this.revision;this.clearTimer();this.set(blank())}
 expire(){++this.revision;this.clearTimer();this.set({...blank(),phase:'expired'})}
 private valid(p:Principal){return Number.isFinite(Date.parse(p.expiresAt))&&Date.parse(p.expiresAt)>this.now()}
 private fail(e:unknown){if(e instanceof ApiError&&e.status===401){this.expire();return}this.set({...this.state,phase:'error',members:[],selected:null})}
 async start(){this.reset();const rev=this.revision;this.set({...blank(),phase:'loading'});try{
 const p=(await this.port.me()).data;if(rev!==this.revision)return;
 if(!this.valid(p)){this.expire();return}
 this.timer=setTimeout(()=>this.expire(),Math.min(2147483647,Date.parse(p.expiresAt)-this.now()));
 const f=(await this.port.families()).data;if(rev!==this.revision)return;
 if(!this.valid(p)){this.expire();return}
 this.set({...blank(),phase:'ready',principal:p,families:f});
 }catch(e){if(rev===this.revision)this.fail(e)}}
 async select(id:string){const p=this.state.principal;if(!p||!this.valid(p)){this.expire();return}
 const rev=++this.revision;this.set({...this.state,phase:'loading',selected:null,members:[]});
 if(!this.state.families.some(f=>f.id===id)){this.fail(new ApiError(404,'not_found'));return}
 try{const rows=(await this.port.members(id)).data;if(rev!==this.revision)return;
 if(!this.valid(p)){this.expire();return}
 if(rows.some(m=>m.familyId!==id)||!rows.some(m=>m.userId===p.userId&&m.status==='active')){this.fail(new ApiError(404,'not_found'));return}
 this.set({...this.state,phase:'ready',selected:id,members:rows.filter(m=>m.status==='active')});
 }catch(e){if(rev===this.revision)this.fail(e)}}
}
