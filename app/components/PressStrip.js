/**
 * PressStrip — compact "As Featured In" component
 *
 * Reusable scrolling marquee of publication logos. Used across the site:
 *   - SiteFooter (compact, site-wide)
 *   - Condition pages (trust signal above CTA)
 *   - About page (replaces text-only logo list)
 *
 * All logos link to /media-mentions for the full coverage page.
 *
 * Variant prop:
 *   - 'full'     : with label + marquee animation (default — for condition pages, about)
 *   - 'footer'   : minimal, no label, slower scroll (for SiteFooter)
 */

// Logos are the transparent white marks in public/logos/media/, the same files the
// homepage uses. The tiles here are white in both themes, so CSS paints them black.
// width/height are the files' own sizes; `show` is the height on screen.
// SHEfinds is left out until there is a real logo file: public/logos/shefinds.png
// is a byte-for-byte copy of the Woman's World logo (the homepage strip drops it too).
const PRESS_OUTLETS = [
  { name: 'TIME', logo: '/logos/media/time.png', w: 280, h: 86, show: 28 },
  { name: 'Newsweek', logo: '/logos/media/newsweek.png', w: 388, h: 62, show: 20 },
  { name: 'USA TODAY', logo: '/logos/media/usatoday.svg', w: 78, h: 28, show: 27 },
  { name: 'HuffPost', logo: '/logos/media/huffpost.png', w: 408, h: 59, show: 19 },
  { name: 'U.S. News', logo: '/logos/media/usnews.png', w: 330, h: 73, show: 23 },
  { name: 'British GQ', logo: '/logos/media/gq.png', w: 219, h: 110, show: 35 },
  { name: 'Atlanta Journal-Constitution', logo: '/logos/media/ajc.svg', w: 400, h: 82, show: 22 },
  { name: 'New York Post', logo: '/logos/media/nypost.png', w: 109, h: 115, show: 37 },
  { name: 'Fox News', logo: '/logos/media/fox.png', w: 116, h: 115, show: 37 },
  { name: 'Daily Mail', logo: '/logos/media/dailymail.png', w: 333, h: 72, show: 23 },
  { name: 'Healthline', logo: '/logos/media/healthline.png', w: 383, h: 63, show: 20 },
  { name: 'Yahoo Health', logo: '/logos/media/yahoo.png', w: 239, h: 101, show: 32 },
  { name: "Woman's World", logo: '/logos/media/womansworld.png', w: 406, h: 59, show: 19 },
  { name: 'EatingWell', logo: '/logos/media/eatingwell.png', w: 279, h: 86, show: 28 },
  { name: 'Everyday Health', logo: '/logos/media/everydayhealth.png', w: 260, h: 93, show: 30 },
  { name: 'Parade', logo: '/logos/media/parade.png', w: 324, h: 74, show: 24 },
  { name: "Men's Journal", logo: '/logos/media/mensjournal.png', w: 337, h: 71, show: 23 },
];

export default function PressStrip({ variant = 'full' }) {
  const isFooter = variant === 'footer';
  const wrapClass = isFooter ? 'tdmd-press-strip tdmd-press-strip--footer' : 'tdmd-press-strip';

  return (
    <section className={wrapClass} aria-label="As featured in">
      <div className="tdmd-press-strip__inner">
        {!isFooter && (
          <div className="tdmd-press-strip__label">As Featured In</div>
        )}
        <div className="tdmd-press-strip__wrap">
          <div className="tdmd-press-strip__track">
            {[...PRESS_OUTLETS, ...PRESS_OUTLETS].map((item, i) => {
              // The second copy only exists so the marquee loops seamlessly;
              // hide it from screen readers and keyboard focus.
              const dup = i >= PRESS_OUTLETS.length;
              return (
                <a
                  key={`${item.name}-${i}`}
                  href="/media-mentions/"
                  aria-label={dup ? undefined : `Read TeleDirectMD coverage in ${item.name}`}
                  aria-hidden={dup ? 'true' : undefined}
                  tabIndex={dup ? -1 : undefined}
                  className="tdmd-press-strip__link"
                >
                  <img
                    src={item.logo}
                    alt={dup ? '' : item.name}
                    data-outlet={item.name}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    decoding="async"
                    style={{ height: isFooter ? Math.round(item.show * 0.6) : item.show }}
                  />
                </a>
              );
            })}
          </div>
        </div>
        {!isFooter && (
          <div className="tdmd-press-strip__cta">
            <a href="/media-mentions/">See all 31 media mentions →</a>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .tdmd-press-strip {
          padding: 56px 0;
          background: #FAF8F5;
          border-top: 1px solid #E8E8E8;
          border-bottom: 1px solid #E8E8E8;
        }
        .tdmd-press-strip--footer {
          padding: 28px 0 24px;
          background: transparent;
          border: 0;
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .tdmd-press-strip__inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 24px;
          text-align: center;
        }
        .tdmd-press-strip__label {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #666;
          margin-bottom: 22px;
        }
        .tdmd-press-strip__wrap {
          overflow: hidden;
          mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
        }
        .tdmd-press-strip__track {
          display: flex;
          align-items: center;
          gap: 36px;
          width: max-content;
          animation: tdmd-press-marquee 70s linear infinite;
        }
        .tdmd-press-strip--footer .tdmd-press-strip__track {
          gap: 28px;
          animation-duration: 85s;
        }
        .tdmd-press-strip__wrap:hover .tdmd-press-strip__track {
          animation-play-state: paused;
        }
        .tdmd-press-strip__link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          line-height: 0;
          flex-shrink: 0;
          background: #ffffff;
          padding: 10px 22px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
          height: 56px;
          box-sizing: border-box;
        }
        .tdmd-press-strip__track img {
          height: 36px;
          width: auto;
          object-fit: contain;
          filter: brightness(0);
          opacity: 0.78;
          transition: opacity 0.2s ease;
        }
        .tdmd-press-strip--footer .tdmd-press-strip__link {
          background: #fff;
          padding: 6px 14px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 38px;
          box-sizing: border-box;
        }
        .tdmd-press-strip__link:hover img {
          opacity: 1;
        }
        .tdmd-press-strip__cta {
          margin-top: 22px;
        }
        .tdmd-press-strip__cta a {
          font-size: 0.85rem;
          font-weight: 500;
          color: #006B73;
          text-decoration: none;
          letter-spacing: 0.02em;
          transition: color 0.2s ease;
        }
        .tdmd-press-strip__cta a:hover {
          color: #003E52;
          text-decoration: underline;
        }
        @keyframes tdmd-press-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (max-width: 768px) {
          .tdmd-press-strip { padding: 40px 0; }
          .tdmd-press-strip__track { gap: 28px; }
          .tdmd-press-strip__track img { height: 28px; }
          }
      ` }} />
    </section>
  );
}
