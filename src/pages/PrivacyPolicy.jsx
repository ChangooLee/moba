import { PhotoLead } from '../components/ui/Photography';
import { useCopy } from '../i18n';

export default function PrivacyPolicy() {
  const { privacy } = useCopy();
  return (
    <article>
      <PhotoLead photo="silver" title={privacy.title} />
      <div className="frame policy">
        <p>{privacy.intro}</p>
        {privacy.text.map((line, i) => (
          <section key={privacy.sections[i]}>
            <h2>{privacy.sections[i]}</h2>
            <p>{line}</p>
          </section>
        ))}
        <section>
          <h2>{privacy.sections.at(-1)}</h2>
          <address>
            Chanssem<a href="mailto:lchangoo@gmail.com">lchangoo@gmail.com</a>
            <a href="https://instagram.com/chanssem">Instagram @chanssem</a>
          </address>
        </section>
      </div>
    </article>
  );
}
