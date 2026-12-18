import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import { PhotoLead } from '../components/ui/Photography';
import {
  Passage,
  ContactLink,
  RouteNote,
  FieldNotes,
  Photo,
  source,
} from '../components/ui/primitives';

// Record sheets C to F of the MOBA ESG Specialty instructor guide v2.0, unchanged.
// Shore first: the shore survey is open to every student.
const recordSheets = [
  ['D', ['d-moba-shoreline-record']],
  ['C', ['c-moba-underwater-record']],
  ['E', ['e-dad-underwater-record']],
  ['F', ['f1-moba-code-table', 'f2-moba-code-table']],
];

// The two programmes students submit to, each with its UN Ocean Conference
// voluntary commitment page on the UN DESA registry.
const programs = [
  {
    key: 'dad',
    photo: 'collection',
    href: 'https://www.padi.com/us/en/conservation/dive-against-debris',
    commitment: [
      '#OceanAction41202',
      'https://sdgs.un.org/partnerships/addressing-global-marine-debris-crisis-underwater-perspective-citizen-science-and',
    ],
  },
  {
    key: 'oc',
    photo: 'shorework',
    href: 'https://oceanconservancy.org/work/plastics/cleanups-icc/',
    commitment: [
      '#OceanAction41350',
      'https://sdgs.un.org/partnerships/mitigating-threat-marine-litter-through-beach-and-waterway-cleanup-all-seven',
    ],
  },
];

const credentials = [
  ['ow', 'https://store.padi.com/en-us/courses/open-water-diver/p/60462-1B2C/'],
  ['efr', 'https://www.padi.com/us/en/education/emergency-first-response'],
  ['esg', '/education'],
  ['dad', 'https://www.padi.com/us/en/conservation/dive-against-debris'],
];

const commonApp =
  'https://www.commonapp.org/static/f45949473bb80a91c80aface729d83df/Approaching-Activities.pdf';

const routeTargets = ['#programs', '#records', '#certificate', '#application'];

function Route() {
  const { youth } = useCopy();
  const r = youth.story.route;
  return (
    <nav className="route frame" aria-label={r.label}>
      <ol>
        {r.steps.map(([step, text], i) => (
          <li key={step}>
            <a href={routeTargets[i]}>
              <strong>{step}</strong>
              <span>{text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Commitment({ text, id, href }) {
  const [before, after] = text.split('{id}');
  return (
    <>
      {before}
      <a className="text-link" href={href}>
        {id}
      </a>
      {after}
    </>
  );
}

function Programs() {
  const { youth } = useCopy();
  const p = youth.story.programs;
  return (
    <section id="programs" className="programs frame">
      <h2>{p.title}</h2>
      <p className="programs-intro">{p.intro}</p>
      <div className="program-pair">
        {programs.map(({ key, photo, href, commitment: [id, unHref] }) => {
          const item = p[key];
          return (
            <article key={key} className="program">
              <Photo
                name={photo}
                sizes="(max-width: 700px) 100vw, (max-width: 1440px) 42vw, 600px"
              />
              <h3>{item.name}</h3>
              <p className="program-org">{item.org}</p>
              <p>{item.text}</p>
              {item.open && <p>{item.open}</p>}
              <dl className="field-notes">
                <div>
                  <dt>{p.labels.sends}</dt>
                  <dd>
                    {item.sends.map(([code, label]) => (
                      <span key={code} className="survey-code">
                        <b>{code}</b> {label}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>{p.labels.submit}</dt>
                  <dd>{item.submit}</dd>
                </div>
                <div>
                  <dt>{p.labels.un}</dt>
                  <dd>
                    <Commitment text={item.un} id={id} href={unHref} />
                  </dd>
                </div>
              </dl>
              <a className="under" href={href}>
                {item.link}
              </a>
            </article>
          );
        })}
      </div>
      <RouteNote />
      <p className="credit-source">{p.source}</p>
    </section>
  );
}

function RecordSheets() {
  const { youth: y, language } = useCopy();
  const r = y.records;
  // The guide exists in Korean and English; ja and zh readers get the English sheets.
  const lang = language === 'ko' ? 'ko' : 'en';
  return (
    <div className="record-sheets">
      <p>{r.intro}</p>
      {r.note && <p>{r.note}</p>}
      <ul>
        {recordSheets.map(([code, pages]) => {
          const [name, text] = r.sheets[code];
          const files = pages.map(page => `/records/${page}-${lang}.png`);
          return (
            <li key={code}>
              <a
                className="sheet-thumb"
                href={files[0]}
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={source(`records/${pages[0]}-${lang}`)}
                  width="480"
                  height="679"
                  alt=""
                  loading="lazy"
                />
              </a>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
                <p className="sheet-links">
                  {files.map((href, i) => (
                    <a key={href} className="under" href={href}>
                      {files.length === 1 ? r.open : r.pages[i]}
                    </a>
                  ))}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CertificateBand() {
  const { youth: y } = useCopy();
  const c = y.certificate;
  return (
    <section id="certificate" className="certificate-band">
      <div className="frame">
        <div>
          <h2>{y.story.certificate.title}</h2>
          <p>{c.text}</p>
        </div>
        <figure>
          <img
            src={source('certificate')}
            width="1195"
            height="1570"
            alt={c.alt}
            loading="lazy"
          />
          <figcaption>{c.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Credentials() {
  const { youth } = useCopy();
  const c = youth.story.credentials;
  return (
    <>
      <p>{c.intro}</p>
      <dl className="credentials">
        {credentials.map(([key, href]) => {
          const item = c.items[key];
          return (
            <div key={key}>
              <dt>{item.name}</dt>
              <dd>
                <p className="issuer">
                  {c.issuedBy} {item.issuer}
                </p>
                <p>{item.text}</p>
                {href.startsWith('/') ? (
                  <Link className="under" to={href}>
                    {item.link}
                  </Link>
                ) : (
                  <a className="under" href={href}>
                    {item.link}
                  </a>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </>
  );
}

export default function Youth() {
  const { youth: y, members } = useCopy();
  const s = y.story;
  return (
    <>
      <PhotoLead title={s.title} intro={s.intro} photo="children">
        <div className="youth-actions">
          <a href="#certificate" className="under">
            {s.certificateLink}
          </a>
          <ContactLink type="students" />
        </div>
      </PhotoLead>
      <Route />
      <Programs />
      <Passage id="records" title={y.title}>
        <p>{y.intro}</p>
        <p>{y.tasks}</p>
        <RecordSheets />
      </Passage>
      <Passage id="volunteer" title={s.volunteer.title}>
        <p>{members.students.benefit}</p>
        <div className="journal">
          <h3>{y.example}</h3>
          <FieldNotes rows={y.log} />
        </div>
        <p>{y.service}</p>
        <p>{y.volunteer}</p>
      </Passage>
      <CertificateBand />
      <Passage id="application" title={s.application.title}>
        <p>{s.application.text}</p>
        <p>{s.application.log}</p>
        <div className="journal application-sample">
          <h3>{s.application.example}</h3>
          <FieldNotes rows={s.application.rows} />
        </div>
        <p>{y.evidence}</p>
        <p className="credit-source">
          <a className="under" href={commonApp}>
            {s.application.source}
          </a>
        </p>
      </Passage>
      <div className="wash">
        <Passage id="credentials" title={s.credentials.title}>
          <Credentials />
        </Passage>
      </div>
      <Passage id="guardians" title={y.safety}>
        <div className="credit" id="college-credit">
          {y.credit.intro.map(text => (
            <p key={text}>{text}</p>
          ))}
          <div className="regions">
            {y.credit.regions.map(({ name, text, links }, i) => (
              <details key={name} className="routing" open={i === 0}>
                <summary>{name}</summary>
                <p>{text}</p>
                {links.length > 0 && (
                  <p className="credit-links">
                    {links.map(([label, href]) => (
                      <a key={href} className="under" href={href}>
                        {label}
                      </a>
                    ))}
                  </p>
                )}
              </details>
            ))}
          </div>
          <p className="credit-source">
            {y.credit.source}{' '}
            <a className="under" href={y.credit.sourceHref}>
              {y.credit.sourceLink}
            </a>
          </p>
        </div>
      </Passage>
      <section className="join frame">
        <h2>{s.join.title}</h2>
        <p>{s.join.text}</p>
        <ContactLink type="students" />
      </section>
    </>
  );
}
