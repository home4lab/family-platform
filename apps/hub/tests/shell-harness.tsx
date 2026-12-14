// Isolated test component; never imported by app routes.
import {useEffect,useState} from 'react';
import {HubController,type State} from '../consumer';
import {Shell} from '../app/shell';
import {mockConsumer} from './mock-consumer';
export function SyntheticShellHarness(){
 if(process.env.NODE_ENV==='production')throw new Error('Test fixture disabled');
 const [state,setState]=useState<State>({phase:'idle',principal:null,families:[],selected:null,members:[]});
 const [controller,setController]=useState<HubController|null>(null);
 useEffect(()=>{const c=new HubController(mockConsumer(Date.now),setState);setController(c);void c.start();return()=>c.reset()},[]);
 return <><p>Development-only synthetic fixture</p><Shell state={state} onSelect={id=>{void controller?.select(id)}} onRetry={()=>{void controller?.start()}}/></>
}
