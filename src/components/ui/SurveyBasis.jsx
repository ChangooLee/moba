import { useCopy } from '../../i18n';
import { Passage } from './primitives';

export default function SurveyBasis() {
  const { activity: a } = useCopy();
  return (
    <>
      <section className="survey-scale frame">
        <div>
          <h2>{a.basis}</h2>
          <p>{a.effort}</p>
        </div>
        <dl>
          {['100 m', '100 m²'].map((unit, i) => (
            <div key={unit}>
              <dt>{unit}</dt>
              <dd>{a.units[i]}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Passage title={a.coast}>
        <p>{a.coastText}</p>
      </Passage>
    </>
  );
}
