import { FieldGallery } from '../components/ui/Photography';
import { Link } from 'react-router-dom';
import { useCopy } from '../i18n';
import { Lead, Passage, Press } from '../components/ui/primitives';

export default function Impact() {
  const { event, home, impact, ui } = useCopy();
  const { labels } = impact;
  return (
    <>
      <Lead title={impact.title} intro={event.date} photo="bags">
        <p>{home.credit}</p>
        <Press />
      </Lead>
      <Passage title={impact.table}>
        <dl className="results">
          <div>
            <dt>{labels[0]}</dt>
            <dd>{impact.people}</dd>
          </div>
          <div>
            <dt>{labels[1]}</dt>
            <dd>{event.results.totalVolume}</dd>
          </div>
        </dl>
        <table className="ledger">
          <thead>
            <tr>
              <th>{labels[2]}</th>
              <th>{labels[3]}</th>
            </tr>
          </thead>
          <tbody>
            {event.results.categories.map(row => (
              <tr key={row.name}>
                <th scope="row">
                  {row.name}
                  <span>{row.details}</span>
                </th>
                <td>{row.percentage}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{impact.scope}</p>
        <Link to="/activity" className="under">
          {ui.method}
        </Link>
      </Passage>
      <FieldGallery />
    </>
  );
}
