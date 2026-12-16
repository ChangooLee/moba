import SurveyBasis from '../components/ui/SurveyBasis';
import { PhotoPair } from '../components/ui/Photography';
import { useState } from 'react';
import { useCopy } from '../i18n';
import {
  ContactLink,
  Icon,
  Mark,
  RouteNote,
} from '../components/ui/primitives';
import ocean from '../assets/ocean.svg';

const standards = [
  'GRI 306: Waste 2020',
  'GRI 101: Biodiversity 2024',
  'GRI 413: Local Communities 2016 (413-1)',
  'GRI 404: Training and Education 2016',
  'GRI 2: General Disclosures 2021',
];
const underwaterQuarter = 2;
const quarterPhotos = [
  ['buddy', 'training'],
  ['coast', 'sheet'],
  ['reef', 'turtle'],
  ['notes', 'coral'],
];

function ReportArtwork({ copy, quarter: q }) {
  return (
    <figure className="studio" aria-hidden="true">
      <div className="spread">
        <div className="sheet">
          <div className="sheet-top">
            <span>MOBA</span>
            {copy.labels[q]}
          </div>
          <strong>{copy.tabs[q]}</strong>
          <div className="sheet-table">
            <div>
              {copy.headings.map(h => (
                <b key={h}>{h}</b>
              ))}
            </div>
            {copy.rows[q].slice(0, 4).map(([name, measure, proof]) => (
              <div key={name}>
                <b>{name}</b>
                <span>{measure}</span>
                <span>{proof}</span>
              </div>
            ))}
          </div>
          <b className="log-title">{copy.observations}</b>
          <div className="write-lines" />
          <div className="paper-foot">
            {copy.recorder}
            <span>{copy.reviewer}</span>
          </div>
        </div>
        <div className="cover">
          <div className="book-head">
            <Mark />
            <span>{copy.sample}</span>
          </div>
          <strong>{copy.cover}</strong>
          <div className="quarter">
            <b>{copy.labels[q]}</b>
            <span>{copy.tabs[q]}</span>
          </div>
          <img className="sea-print" src={ocean} alt="" />
          <div className="print-foot">Make Ocean Blue Again</div>
        </div>
      </div>
    </figure>
  );
}

function Worksheet({ copy, quarter }) {
  const c = copy.columns;
  const yearEnd = quarter === copy.labels.length - 1;
  const columns = [
    'company',
    'year',
    'quarter',
    'site',
    'activity',
    'date',
    'kind',
    'status',
    'evidence',
    'target',
    'actual',
    ...(yearEnd ? ['annualTarget', 'annualActual'] : []),
    'numeratorUnit',
    'denominatorUnit',
    'multiplier',
    'formula',
    'numerator',
    'denominator',
    'reason',
    'observation',
    'action',
    'recorder',
    'reviewer',
  ];
  const labels = {
    ...c,
    annualTarget: copy.annual[0],
    annualActual: copy.annual[1],
    recorder: copy.recorder,
    reviewer: copy.reviewer,
  };
  const rows = [
    [...copy.headings, ...columns.map(key => labels[key])],
    ...copy.rows[quarter].map(
      ([
        indicator,
        unit,
        source,
        numeratorUnit,
        denominatorUnit,
        multiplier,
      ]) => {
        const defaults = {
          quarter: copy.labels[quarter],
          numeratorUnit,
          denominatorUnit,
          multiplier,
          formula: multiplier ? copy.recalculateRule : '',
        };
        return [
          indicator,
          unit,
          source,
          ...columns.map(key => defaults[key] ?? ''),
        ];
      }
    ),
  ];
  // Only the fixed labels from the selected language and quarter enter this template.
  const csv = rows
    .map(row =>
      row.map(value => '"' + value.replaceAll('"', '""') + '"').join(',')
    )
    .join('\r\n');
  const href =
    'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + csv);
  return (
    <a
      className="under"
      href={href}
      download={'MOBA-ESG-Q' + (quarter + 1) + '.csv'}
    >
      {copy.worksheet}
    </a>
  );
}

export default function Report() {
  const { esg: e } = useCopy();
  const [quarter, select] = useState(underwaterQuarter);
  return (
    <div className="report-page">
      <section className="intro">
        <div className="frame hero">
          <div className="pitch">
            <h1>{e.title}</h1>
            <p>{e.intro}</p>
            <a className="cta" href="#report">
              <Icon name="book" />
              {e.view}
            </a>
          </div>
          <ReportArtwork copy={e} quarter={quarter} />
        </div>
      </section>
      <section className="frame records" id="report">
        <div className="records-head">
          <h2>{e.heading}</h2>
          <p>{e.note}</p>
        </div>
        <div className="tabs" role="group" aria-label={e.heading}>
          {e.labels.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={quarter === i}
              aria-controls="sample"
              onClick={() => select(i)}
            >
              {label}
              <span>{e.tabs[i]}</span>
            </button>
          ))}
        </div>
        <article className="sample" id="sample" aria-live="polite">
          <div>
            <h3>{e.titles[quarter]}</h3>
            <p>{e.details[quarter]}</p>
            <p>{e.delivery}</p>
            <Worksheet copy={e} quarter={quarter} />
          </div>
          <table aria-label={e.titles[quarter]}>
            <thead>
              <tr>
                {e.headings.map(h => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {e.rows[quarter].map(([item, value, source]) => (
                <tr key={item}>
                  <th scope="row">{item}</th>
                  <td>{value}</td>
                  <td>{source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
        <div className="report-image">
          <PhotoPair names={quarterPhotos[quarter]} reverse={quarter === 3} />
        </div>
      </section>
      <SurveyBasis />
      <section className="frame report-notes">
        <div className="guidance">
          <details className="routing" open>
            <summary>{e.standards}</summary>
            <p>{e.mapping}</p>
            <dl className="standards">
              {standards.map((name, i) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{e.fields[i]}</dd>
                </div>
              ))}
            </dl>
            <p>{e.community}</p>
            <p>{e.supplemental}</p>
            <p>{e.checks}</p>
          </details>
          <RouteNote />
        </div>
        <ContactLink type="business" />
      </section>
    </div>
  );
}
