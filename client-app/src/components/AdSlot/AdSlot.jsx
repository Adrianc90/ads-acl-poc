import { useState } from 'react';
import './AdSlot.css';

/**
 * Renders a single ad placement.
 *
 * Props:
 *   placementKey  – backend placement identifier (e.g. "home_top_banner")
 *   label         – human-readable label shown in the demo badge
 *   ad            – resolved AdSlot object from the backend, or undefined
 *   status        – "loading" | "success" | "error"
 *   error         – Error object when status === "error"
 */
export default function AdSlot({ placementKey, label, ad, status, error }) {
  const [imgFailed, setImgFailed] = useState(false);

  function renderCreative() {
    const { creative, sizes } = ad;
    const [w, h] = sizes?.[0] ?? [300, 250];

    if (creative.type === 'html') {
      return (
        <a href={creative.clickUrl} className="ad-slot__link">
          <div
            className="ad-slot__html"
            dangerouslySetInnerHTML={{ __html: creative.html }}
          />
        </a>
      );
    }

    // image creative — show fallback placeholder when the image 404s
    if (!imgFailed) {
      return (
        <a href={creative.clickUrl} className="ad-slot__link">
          <img
            src={creative.imageUrl}
            alt={creative.title}
            className="ad-slot__img"
            onError={() => setImgFailed(true)}
          />
        </a>
      );
    }

    return (
      <a
        href={creative.clickUrl}
        className="ad-slot__link ad-slot__placeholder"
        style={{ aspectRatio: `${w} / ${h}` }}
        title={creative.title}
      >
        <span className="ad-slot__placeholder-title">{creative.title}</span>
        <span className="ad-slot__placeholder-size">Mock creative · {w}×{h}</span>
      </a>
    );
  }

  return (
    <div className="ad-slot" data-placement={placementKey}>
      <span className="ad-slot__badge">{label}</span>

      {status === 'loading' && (
        <div className="ad-slot__skeleton" role="status" aria-label="Loading ad" />
      )}

      {status === 'error' && (
        <div className="ad-slot__error">
          Ad unavailable — {error?.message ?? 'unknown error'}
        </div>
      )}

      {status === 'success' && !ad && (
        <div className="ad-slot__empty">No ad returned for "{placementKey}"</div>
      )}

      {status === 'success' && ad && (
        <div className="ad-slot__creative">{renderCreative()}</div>
      )}
    </div>
  );
}
