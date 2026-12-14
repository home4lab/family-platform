'use client';
import {useState} from 'react';
import type {State} from '../consumer';
const copy={
 en:{title:'Family Hub',nav:['Home','Services','Family','Settings'],notice:'Shared identity integration is not available yet.',services:['Finance','Activity','Education'],unavailable:'Unavailable until verified session integration',choose:'Choose a workspace',loading:'Loading workspace…',error:'Workspace unavailable. Try again.',expired:'Session expired. Sign in again.',members:'Family members',retry:'Retry',language:'Switch to Indonesian',navigation:'Main navigation'},
 id:{title:'Family Hub',nav:['Beranda','Layanan','Keluarga','Pengaturan'],notice:'Integrasi identitas bersama belum tersedia.',services:['Finance','Activity','Education'],unavailable:'Belum tersedia hingga integrasi sesi terverifikasi',choose:'Pilih ruang keluarga',loading:'Memuat ruang keluarga…',error:'Ruang keluarga tidak tersedia. Coba lagi.',expired:'Sesi berakhir. Masuk kembali.',members:'Anggota keluarga',retry:'Coba lagi',language:'Ganti ke bahasa Inggris',navigation:'Navigasi utama'}
};
export type ShellProps={state?:State;onSelect?:(id:string)=>void;onRetry?:()=>void};
export function Shell({state,onSelect,onRetry}:ShellProps){
 const [locale,setLocale]=useState<'en'|'id'>('en');
 const [tab,setTab]=useState(0);
 const t=copy[locale];
 const ready=state?.phase==='ready';
 const members=ready&&state.selected?state.members.filter(m=>m.familyId===state.selected&&m.status==='active'):[];
 return <main lang={locale} style={{maxWidth:'72rem',margin:'auto',padding:'var(--family-space-16, 16px)'}}>
 <header><h1>{t.title}</h1><button type="button" onClick={()=>setLocale(locale==='en'?'id':'en')} aria-label={t.language}>{locale.toUpperCase()}</button></header>
 <nav aria-label={t.navigation}>{t.nav.map((name,i)=><button key={i} type="button" aria-current={tab===i?'page':undefined} onClick={()=>setTab(i)} style={{minHeight:44,margin:4}}>{name}</button>)}</nav>
 <section aria-live="polite"><h2>{t.nav[tab]}</h2>
 {!state&&<p>{t.notice}</p>}
 {state?.phase==='loading'&&<p role="status">{t.loading}</p>}
 {state?.phase==='error'&&<><p role="alert">{t.error}</p>{onRetry&&<button type="button" onClick={onRetry}>{t.retry}</button>}</>}
 {state?.phase==='expired'&&<p role="alert">{t.expired}</p>}
 {(tab===0||tab===1)&&<ul>{t.services.map(s=><li key={s}>{s} — {t.unavailable}</li>)}</ul>}
 {tab===2&&state?.principal&&(ready||state.phase==='loading'||state.phase==='error')&&onSelect&&<label>{t.choose}<select value={state.selected??''} onChange={e=>{if(e.target.value)onSelect(e.target.value)}}><option value="" disabled>{t.choose}</option>{state.families.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select></label>}
 {tab===2&&ready&&state.selected&&<><h3>{t.members}</h3><ul>{members.map(m=><li key={m.userId}>{m.userId} — {m.role}</li>)}</ul></>}
 </section></main>
}
