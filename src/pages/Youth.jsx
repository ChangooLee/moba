import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import { PhotoLead } from '../components/ui/Photography';
import {
  Passage,
  ContactLink,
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

// The copy marks an inline link as [label](key). The addresses live here because
// they are the same in every language.
const links = {
  coas: 'https://sdgs.un.org/topics/oceans-and-seas/coas',
  padi: 'https://www.padi.com/us/en/about/padi',
  padiAware: 'https://www.padi.com/aware',
  marineDebris: 'https://www.padi.com/aware/marinedebris',
  dadCommitment:
    'https://sdgs.un.org/partnerships/addressing-global-marine-debris-crisis-underwater-perspective-citizen-science-and',
  oceanConservancy: 'https://oceanconservancy.org/story/',
  cleanupCommitment:
    'https://sdgs.un.org/partnerships/mitigating-threat-marine-litter-through-beach-and-waterway-cleanup-all-seven',
  dadReview:
    'https://www.padi.com/us/en/pros-blog/how-to-take-action-with-dive-against-debris',
  cleanSwell:
    'https://oceanconservancy.org/work/plastics/cleanups-icc/clean-swell-app/',
  dovol: 'https://www.youth.go.kr/youth/youth/contents/srvcActIntroForm.yt',
  commonApp:
    'https://www.commonapp.org/static/f45949473bb80a91c80aface729d83df/Approaching-Activities.pdf',
  ubc: 'https://you.ubc.ca/applying-ubc/how-to-apply/personal-profile/',
  schoolRecord:
    'https://star.moe.go.kr/web/contents/m30103.do?id=110256&schM=view',
  recordGuide: 'https://star.moe.go.kr/web/contents/m21100.do',
  recordPlanner:
    'https://star.moe.go.kr/web/contents/m30103.do?id=114688&schM=view',
  freediver:
    'https://www.padi.com/us/en/blog/what-is-freediving-and-other-frequently-asked-questions',
  advancedMermaid:
    'https://store.padi.com/en-us/ns/courses/advanced-mermaid/p/advanced-mermaid/',
  aceTable:
    'https://www.padi.com/sites/default/files/documents/2025-01/10313_ACE_College_Transcript_Form_v302.pdf#page=2',
};

function Linked({ text }) {
  // split() with two groups yields text, label, key, text, label, key, text.
  const parts = text.split(/\[(.+?)\]\((\w+)\)/);
  return parts.map((part, i) => {
    if (i % 3 === 2) return null;
    return i % 3 === 0 ? (
      part
    ) : (
      <a key={i} className="text-link" href={links[parts[i + 1]]}>
        {part}
      </a>
    );
  });
}

// The two programmes students submit to.
const programs = [
  [
    'dad',
    'collection',
    'https://www.padi.com/us/en/conservation/dive-against-debris',
  ],
  [
    'oc',
    'shorework',
    'https://oceanconservancy.org/work/plastics/cleanups-icc/',
  ],
];

const credentials = [
  ['ow', 'https://store.padi.com/en-us/courses/open-water-diver/p/60462-1B2C/'],
  ['efr', 'https://www.padi.com/us/en/education/emergency-first-response'],
  ['esg', '/education'],
  ['dad', 'https://www.padi.com/us/en/conservation/dive-against-debris'],
];

const routeTargets = [
  '#programs',
  '#volunteer',
  '#certificate',
  '#application',
];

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

function Cleanup() {
  const { youth, ui } = useCopy();
  const c = youth.story.cleanup;
  return (
    <Passage id="cleanup" title={c.title}>
      <p>{c.intro}</p>
      <dl className="credentials">
        {c.kinds.map(([name, text, records]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>
              <p>{text}</p>
              <p className="issuer">{c.label}</p>
              <p>{records}</p>
            </dd>
          </div>
        ))}
      </dl>
      <p>{c.ways}</p>
      <div className="journal">
        <h3>{c.pohang[0]}</h3>
        <p>{c.pohang[1]}</p>
        <Photo name="bags" caption={c.photo} />
        <Link className="under" to="/impact">
          {ui.log}
        </Link>
        <h3>{c.survey[0]}</h3>
        <p>{c.survey[1]}</p>
      </div>
    </Passage>
  );
}

function Programs() {
  const { youth } = useCopy();
  const p = youth.story.programs;
  return (
    <section id="programs" className="programs frame">
      <h2>{p.title}</h2>
      <p className="programs-intro">
        <Linked text={p.intro} />
      </p>
      <div className="program-pair">
        {programs.map(([key, photo, href]) => {
          const item = p[key];
          return (
            <article key={key} className="program">
              <Photo
                name={photo}
                caption={item.photo || true}
                sizes="(max-width: 700px) 100vw, (max-width: 1440px) 42vw, 600px"
              />
              <h3>{item.name}</h3>
              <p className="program-org">
                <Linked text={item.org} />
              </p>
              <p>
                <Linked text={item.text} />
              </p>
              <dl className="field-notes">
                <div>
                  <dt>{p.labels.sends}</dt>
                  <dd>{item.sends}</dd>
                </div>
                <div>
                  <dt>{p.labels.submit}</dt>
                  <dd>{item.submit}</dd>
                </div>
                <div>
                  <dt>{p.labels.un}</dt>
                  <dd>
                    <Linked text={item.un} />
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

function KeptRecords() {
  const { youth } = useCopy();
  const { head, items } = youth.story.kept;
  return (
    <table className="kept">
      <thead>
        <tr>
          {head.map(label => (
            <th key={label} scope="col">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Object.values(items).map(([record, how]) => (
          <tr key={record}>
            <th scope="row">{record}</th>
            <td>
              <Linked text={how} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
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
          <p>{y.story.certificate.use}</p>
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
    <div className="journal">
      <p>
        <Linked text={c.intro} />
      </p>
      <h3>{c.learn}</h3>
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
      <p>
        <Linked text={c.course} />
      </p>
    </div>
  );
}

export default function Youth() {
  const { youth: y, nav } = useCopy();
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
      <div className="wash">
        <section id="moba" className="frame notebook">
          <div>
            <h2>{s.moba.title}</h2>
            <Photo name="letters" caption={s.moba.photo} />
          </div>
          <div className="journal">
            {s.moba.text.map(text => (
              <p key={text}>{text}</p>
            ))}
            <Link className="under" to="/about">
              {nav.about}
            </Link>
          </div>
        </section>
      </div>
      <Cleanup />
      <Passage id="youth" title={s.who.title}>
        {s.who.text.map(text => (
          <p key={text}>{text}</p>
        ))}
        <p>{s.status}</p>
      </Passage>
      <Route />
      <Programs />
      <div className="wash">
        <Passage id="credentials" title={s.credentials.title}>
          <Credentials />
        </Passage>
      </div>
      <Passage id="volunteer" title={s.kept.title}>
        <p>{s.kept.intro}</p>
        <KeptRecords />
        <div className="journal">
          <h3>{y.example}</h3>
          <FieldNotes rows={y.log} />
        </div>
      </Passage>
      <CertificateBand />
      <Passage id="records" title={y.title}>
        <p>{y.intro}</p>
        <p>{y.tasks}</p>
        <RecordSheets />
      </Passage>
      <Passage id="application" title={s.application.title}>
        <p>{y.application}</p>
        <p>
          <Linked text={s.application.text} />
        </p>
        <div className="journal application-sample">
          <h3>{s.application.example}</h3>
          <FieldNotes rows={s.application.rows} />
        </div>
        <p>{s.application.details}</p>
        <p>
          <Linked text={s.application.ubc} />
        </p>
      </Passage>
      <Passage id="guardians" title={y.safety}>
        <div className="credit" id="college-credit">
          {y.credit.intro.map(text => (
            <p key={text}>{text}</p>
          ))}
          <div className="regions">
            {y.credit.regions.map(({ name, text, links: contacts }, i) => (
              <details key={name} className="routing" open={i === 0}>
                <summary>{name}</summary>
                <p>
                  <Linked text={text} />
                </p>
                {contacts.length > 0 && (
                  <p className="credit-links">
                    {contacts.map(([label, href]) => (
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
      <Passage id="school" title={s.school.title}>
        <p>
          <Linked text={s.school.text} />
        </p>
      </Passage>
      <Passage id="join" title={s.join.title}>
        {s.join.text.map(text => (
          <p key={text}>
            <Linked text={text} />
          </p>
        ))}
        <p>{s.status}</p>
        <ContactLink type="students" />
      </Passage>
    </>
  );
}
