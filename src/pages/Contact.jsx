import { useSearchParams } from 'react-router-dom';
import { useCopy } from '../i18n';
import { memberTypes, Photo } from '../components/ui/primitives';

export default function Contact() {
  const { contact: c, members } = useCopy();
  const { email, phone } = c.contactMethods;
  const [params] = useSearchParams();
  const type = params.get('member');
  const compose = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = 'MOBA / ' + (members[data.get('member')]?.name || c.other);
    const body = [
      data.get('message'),
      '',
      data.get('name'),
      data.get('email'),
    ].join('\r\n');
    window.location.href =
      'mailto:' +
      email.value +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body);
  };
  return (
    <section className="frame write">
      <div>
        <h1>{c.title}</h1>
        <p>{c.intro}</p>
        <address>
          <a href={'mailto:' + email.value}>{email.value}</a>
          <a href={'tel:' + phone.international}>{phone.value}</a>
        </address>
        <div className="contact-photo">
          <Photo name="pier" eager />
        </div>
      </div>
      <form onSubmit={compose}>
        <label>
          {c.type}
          <select
            name="member"
            defaultValue={memberTypes.includes(type) ? type : ''}
          >
            <option value="">{c.other}</option>
            {memberTypes.map(key => (
              <option key={key} value={key}>
                {members[key].name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {c.name}
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          {c.email}
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          {c.message}
          <textarea name="message" rows={5} required maxLength={1500} />
        </label>
        <button className="cta" type="submit">
          {c.submit}
        </button>
        <p className="fine">
          {c.alternative} <a href={'mailto:' + email.value}>{email.value}</a>
        </p>
      </form>
    </section>
  );
}
