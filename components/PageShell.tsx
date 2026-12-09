import Nav from './Nav';
import ScrollFX from './ScrollFX';
import Modals from './Modals';
import Footer from './Footer';
import SiteFX from './v3/SiteFX';
import type { ReactNode } from 'react';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <main id="top">
      <ScrollFX />
      <SiteFX />
      <Modals />
      <Nav />
      {children}
      <Footer />
    </main>
  );
}
