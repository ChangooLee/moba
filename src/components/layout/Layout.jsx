import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useCopy } from '../../i18n';
import { metadata } from '../../metadata';
import Header from '../common/Header';
import Footer from '../common/Footer';

export default function Layout({ children }) {
  const { pathname, hash } = useLocation();
  const copy = useCopy();
  const { ui, language } = copy;
  const { title, canonical, tags } = metadata(copy, pathname);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = canonical;
    for (const [name, value] of Object.entries(tags)) {
      const attr = name.startsWith('og:') ? 'property' : 'name';
      document.querySelector('meta[' + attr + '="' + name + '"]').content =
        value;
    }
  }, [language, title, canonical, tags]);
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <div id="top">
      <a className="skip" href="#content">
        {ui.skip}
      </a>
      <Header key={pathname} overlay={pathname === '/'} />
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
