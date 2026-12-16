import { useLocation, useNavigate } from 'react-router-dom';
import i18n, { languages, useCopy } from '../../i18n';
import { Icon } from '../ui/primitives';

export default function LanguageSelector() {
  const { language, ui } = useCopy();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const change = event => {
    const value = event.target.value;
    const params = new URLSearchParams(search);
    params.set('lang', value);
    i18n.changeLanguage(value);
    navigate({ pathname, search: params.toString(), hash }, { replace: true });
  };
  return (
    <label className="language">
      <Icon name="globe" />
      {languages[language]}
      <select aria-label={ui.language} value={language} onChange={change}>
        {Object.entries(languages).map(([code, label]) => (
          <option lang={code} key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
