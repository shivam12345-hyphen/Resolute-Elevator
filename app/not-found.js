import PageShell from '../components/PageShell';
import PageHero from '../components/PageHero';
import { Arrow } from '../components/Icons';

export const metadata = { title: 'Page not found | Resolute Elevator' };

export default function NotFound() {
  return (
    <PageShell>
      <PageHero title="This floor doesn't exist" kicker="Error 404" />
      <section className="sec pg-sec">
        <div className="wrap">
          <div className="pg">
            <p>The page you are looking for has moved or never existed. Head back to the lobby, or pick a floor below.</p>
            <div className="btn-row">
              <a className="btn dark" href="/">Back to home <Arrow /></a>
              <a className="btn ghost" href="/products">Our products <Arrow /></a>
              <a className="btn ghost" href="/contact-us">Contact us <Arrow /></a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
