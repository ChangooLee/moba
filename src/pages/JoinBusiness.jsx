import { useCopy } from '../i18n';
import { Passage } from '../components/ui/primitives';

export default function BusinessPlan() {
  const { members, home } = useCopy();
  const plan = home.stats.items[0];
  return (
    <div className="wash">
      <Passage title={members.business.plan}>
        <div className="support-total">
          <span>{plan.label}</span>
          <strong>{plan.value}</strong>
          <span>{plan.unit}</span>
        </div>
        <p>{plan.sub}</p>
        <p>{members.business.certification}</p>
      </Passage>
    </div>
  );
}
