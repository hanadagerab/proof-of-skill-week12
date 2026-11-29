import type {Metadata} from 'next';
import {Week15LanguageProvider} from './week15/language';
import SiteChrome from './site-chrome';
import './globals.css';
export const metadata:Metadata={title:'Proof-of-Skill | Your experience, your evidence',description:'Describe your existing work honestly, review your own evidence, or try an optional finance exercise. Candidate-reported, not employer verified.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es" suppressHydrationWarning><body><Week15LanguageProvider><SiteChrome>{children}</SiteChrome></Week15LanguageProvider></body></html>;}
