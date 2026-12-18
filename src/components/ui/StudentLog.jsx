import { useCopy } from '../../i18n';
import { FieldNotes } from './primitives';

export default function StudentLog() {
  const { youth, members } = useCopy();
  return (
    <div className="journal">
      <p>{members.students.benefit}</p>
      <h3>{youth.example}</h3>
      <FieldNotes rows={youth.log} />
      <p>{youth.story.kept.items.log[1]}</p>
      <h3>{youth.story.application.title}</h3>
      <p>{youth.application}</p>
      <p>{youth.certificate.text}</p>
    </div>
  );
}
