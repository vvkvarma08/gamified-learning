import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'PlayNexa — Learn. Play. Grow.', description: 'PlayNexa: the plant-themed educational gaming platform. Learn through interactive games, grow your skills, and bloom your knowledge garden.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
