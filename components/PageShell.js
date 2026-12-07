import Nav from './Nav';
import ScrollFX from './ScrollFX';
import Modals from './Modals';
import Footer from './Footer';

export default function PageShell({ children }) {
  return (
    <main id="top">
      <ScrollFX />
      <Modals />
      <Nav />
      {children}
      <Footer />
    </main>
  );
}
