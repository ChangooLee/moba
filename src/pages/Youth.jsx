import StudentLog from '../components/ui/StudentLog';
import { useCopy } from '../i18n';
import { PhotoLead, PhotoPair } from '../components/ui/Photography';
import {
  Passage,
  ContactLink,
  RouteNote,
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

function Certificate() {
  const { youth: y } = useCopy();
  const c = y.certificate;
  return (
    <div className="certificate" id="certificate">
      <h3>{c.title}</h3>
      <p>{c.text}</p>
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
  );
}

export default function Youth() {
  const { youth: y, members, nav } = useCopy();
  return (
    <>
      <PhotoLead
        title={nav.youth}
        intro={members.students.first}
        photo="children"
      >
        <div className="youth-actions">
          <a href="#guardians" className="under">
            {y.safety}
          </a>
          <ContactLink type="students" />
        </div>
      </PhotoLead>
      <Passage id="guardians" title={y.safety}>
        <div className="credit" id="college-credit">
          {y.credit.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <dl className="field-notes">
            {y.credit.regions.map(({ name, text, links }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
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
                </dd>
              </div>
            ))}
          </dl>
          <p className="credit-source">
            {y.credit.source}{' '}
            <a className="under" href={y.credit.sourceHref}>
              {y.credit.sourceLink}
            </a>
          </p>
        </div>
      </Passage>
      <Passage id="records" title={y.title}>
        <p>{y.intro}</p>
        <RecordSheets />
      </Passage>
      <Passage title={y.shore}>
        <p>{y.tasks}</p>
      </Passage>
      <PhotoPair names={['surface', 'studentreef']} reverse />
      <div className="wash">
        <Passage title={y.portfolio}>
          <StudentLog />
          <Certificate />
        </Passage>
        <Passage title={y.courseTitle}>
          <p>{y.course}</p>
          <p>{y.optional}</p>
          <RouteNote />
        </Passage>
      </div>
      <Passage title={y.school}>
        <p>{y.service}</p>
        <p>{y.volunteer}</p>
      </Passage>
    </>
  );
}
