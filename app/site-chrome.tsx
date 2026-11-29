'use client';
import Link from 'next/link';
import {useWeek15Language,Week15LanguageSwitch} from './week15/language';
export default function SiteChrome({children}:{children:React.ReactNode}){
 const {lang}=useWeek15Language();const es=lang==='es';
 const links=[['/',es?'Inicio':'Home'],['/experience',es?'Mi experiencia':'My experience'],['/product',es?'Ejercicio financiero':'Finance exercise'],['/employer-pilot',es?'Empresas':'Employer pilot'],['/week15',es?'Semana 15 · Evidencia':'Week 15 · Evidence'],['/about',es?'Acerca de':'About']];
 return <><header className="bg-[#132a47] text-white"><div className="mx-auto max-w-6xl px-4 py-3 flex flex-wrap items-center justify-between gap-3"><Link href="/" className="font-black text-lg">◈ Proof-of-Skill</Link><Week15LanguageSwitch/><nav aria-label={es?'Navegación principal':'Main navigation'} className="flex w-full flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">{links.map(([href,label])=><Link key={href} href={href} className="py-2 hover:underline">{label}</Link>)}</nav></div></header>{children}<footer className="mx-auto max-w-6xl px-5 py-10 text-xs text-slate-500">Hana Dager Abascal · The Stack · {es?'Evidencia declarada, sin verificación independiente. Sin decisiones automatizadas de contratación.':'Candidate-reported evidence is not independently verified. No automated hiring decisions.'}</footer></>;
}
