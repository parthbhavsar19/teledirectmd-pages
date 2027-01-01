// "Who we work with" row on the homepage, under "As featured in". Same white marks,
// label and link style as the press row (.hp-featured-strip in lib/homepage-styles.js).
import { COMPANIES } from '../../lib/companies';

export default function CompanyStrip() {
  return (
    <div className="hp-featured-strip hp-company-strip hp-animate hp-fade-up">
      <span>Who we work with</span>
      <div className="hp-company-row">
        {COMPANIES.map(c => (
          <a key={c.name} href="/partners/">
            <img src={c.mark} alt={c.name} style={{ '--h': `${c.h}px` }} loading="lazy" />
          </a>
        ))}
      </div>
      <a className="hp-featured-more" href="/partners/">Work with us &rarr;</a>
      <p>Not an endorsement or in-network coverage. Health care sharing is not insurance.</p>
    </div>
  );
}
