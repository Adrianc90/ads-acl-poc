import { useEffect, useState } from 'react';
import { resolveAds } from '../../services/adsService.js';
import AdSlot from '../AdSlot/AdSlot.jsx';
import './HomePage.css';

const PAGE_TYPE = 'home';
const SECTION = 'general';
const PLACEMENTS = ['home_top_banner', 'home_sidebar', 'home_bottom_banner'];

export default function HomePage() {
  const [status, setStatus] = useState('loading');
  const [adsByKey, setAdsByKey] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    resolveAds({ pageType: PAGE_TYPE, section: SECTION, placements: PLACEMENTS })
      .then((byKey) => {
        setAdsByKey(byKey);
        setStatus('success');
      })
      .catch((err) => {
        setError(err);
        setStatus('error');
      });
  }, []);

  return (
    <div className="home-page">

      {/* ── Site header ────────────────────────────────────────── */}
      <header className="site-header">
        <div className="site-header__logo">📰 Acme News</div>
        <span className="site-header__badge">Ads ACL PoC</span>
      </header>

      {/* ── Top banner placement ───────────────────────────────── */}
      <section className="placement-row">
        <AdSlot
          placementKey="home_top_banner"
          label="Top Banner"
          ad={adsByKey['home_top_banner']}
          status={status}
          error={error}
        />
      </section>

      {/* ── Content + sidebar ──────────────────────────────────── */}
      <div className="content-area">
        <main className="article-preview">
          <h1>Breaking: Ads Served Without GAM Coupling</h1>
          <p className="article-meta">Today · 3 min read</p>
          <p>
            Engineers at Acme successfully deployed an Anti-Corruption Layer
            between the frontend and the ad engine. The React application now
            speaks a clean, provider-agnostic contract. Whether ads come from
            a mock, GAM, or any future provider — the frontend code stays
            unchanged.
          </p>
          <p>
            The key insight: the frontend should not know about ad units,
            network codes, or targeting key-values. It only asks for a
            placement by name and renders whatever the ACL returns.
          </p>
          <hr />
          <p className="article-footer">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco.
          </p>
        </main>

        <aside className="sidebar">
          <AdSlot
            placementKey="home_sidebar"
            label="Sidebar"
            ad={adsByKey['home_sidebar']}
            status={status}
            error={error}
          />
        </aside>
      </div>

      {/* ── Bottom banner placement ────────────────────────────── */}
      <section className="placement-row">
        <AdSlot
          placementKey="home_bottom_banner"
          label="Bottom Banner"
          ad={adsByKey['home_bottom_banner']}
          status={status}
          error={error}
        />
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="site-footer">
        Ads resolved via&nbsp;
        <code>POST /api/ads/resolve</code> · provider: MockAdsProvider
      </footer>
    </div>
  );
}
