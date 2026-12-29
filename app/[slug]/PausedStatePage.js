// Short notice shown at /{state}/ while visits there are paused.
// The states come from data/states-paused.json (noticePage: true); the steps to
// reopen a state are in that file's _comment. Says only that visits are paused.

const CSS = `
.psp{max-width:680px;margin:0 auto;padding:3.5rem 1.25rem 5rem;font-family:'DM Sans',Inter,system-ui,sans-serif;color:#003e52;}
.psp h1{font-size:clamp(1.75rem,4vw,2.4rem);line-height:1.2;margin:.5rem 0 1rem;}
.psp h2{font-size:1.2rem;line-height:1.3;margin:2rem 0 .5rem;}
.psp p{font-size:17px;line-height:1.65;margin:0 0 .75rem;}
.psp a{color:#006b73;font-weight:600;}
.psp .psp-tag{font-size:14px;font-weight:600;color:#006b73;margin:0;}
.psp .psp-date{font-size:14px;opacity:.8;margin-top:2rem;}
html[data-theme="dark"] .psp{color:#e2edf0;}
html[data-theme="dark"] .psp a,html[data-theme="dark"] .psp .psp-tag{color:#2bc4cf;}
`;

function displayDate(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
}

export default function PausedStatePage({ state }) {
  return (
    <section className="psp">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <p className="psp-tag">{state.name}</p>
      <h1>Video visits in {state.name} are temporarily paused</h1>
      <p>
        We are not booking new visits for patients located in {state.name} right now. This page will
        change back when visits reopen.
      </p>

      <h2>If you are already a patient</h2>
      <p>
        For a copy of your records, a referral to local care, or a question about a visit you already
        booked, email <a href="mailto:contact@teledirectmd.com">contact@teledirectmd.com</a>. Please
        leave medical details out of the email.
      </p>

      <h2>If you need care now</h2>
      <p>
        Call 911 or go to the nearest emergency department for chest pain, trouble breathing, stroke
        symptoms, severe bleeding, or thoughts of self-harm. For anything else, a local primary care
        or urgent care clinic can see you in person.
      </p>

      <h2>Where visits are open</h2>
      <p>
        We can only see you if you are physically located in a state we serve for the whole visit. The
        current list is on <a href="/states-we-serve/">States We Serve</a>. Our{' '}
        <a href="/health-guides/">Health Guides</a> are free to read from anywhere.
      </p>

      <p className="psp-date">Paused since {displayDate(state.pausedOn)}.</p>
    </section>
  );
}
