// One line under a state list or picker: which states are on a temporary hold, each
// linked to its notice page (app/[slug]/PausedStatePage.js). Renders nothing when no
// state is paused. `only` narrows it to some states; `linked={false}` gives plain text.
import { pausedStates, pausedSentence } from '../../lib/paused-states';

export default function PausedStatesNote({ only, linked = true, className = 'tdmd-paused-note', style }) {
  const list = pausedStates(only);
  if (!list.length) return null;
  const last = list.length - 1;
  return (
    <p className={className} style={style}>
      {linked ? (
        <>
          Visits are temporarily paused in{' '}
          {list.map((s, i) => (
            <span key={s.slug}>
              {i > 0 && (list.length === 2 ? ' and ' : i === last ? ', and ' : ', ')}
              <a href={`/${s.slug}/`} style={{ color: 'inherit', textDecoration: 'underline' }}>{s.name}</a>
            </span>
          ))}
          .
        </>
      ) : pausedSentence(only)}
    </p>
  );
}
