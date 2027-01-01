import { useLayoutEffect, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Programs from './components/Programs';
import Contact from './components/Contact';
import Involved from './components/Involved';
import Gallery from './components/Gallery';
import { PageHeader } from './components/ui';
import { pages } from './pages';
import { PageLink, savedScroll, useRoute } from './router';

function NotFound() {
  return (
    <>
      <PageHeader title="Page not found">The page may have moved, or the link may be mistyped.</PageHeader>
      <div className="wrap pb-32"><PageLink to="home" className="btn btn-pink">Go to the home page</PageLink></div>
    </>
  );
}

const views = {
  home: Home,
  about: About,
  programs: Programs,
  contact: Contact,
  involved: Involved,
  gallery: Gallery,
  'not-found': NotFound,
};

export default function App() {
  const route = useRoute();
  const main = useRef<HTMLElement>(null);
  const shown = useRef(route);
  const View = views[route];

  // Runs before the new page paints, so the old scroll position never shows.
  useLayoutEffect(() => {
    document.title = route === 'not-found' ? 'Page not found | Visionary Norman Foundation' : pages[route].title;
    window.scrollTo({ top: savedScroll(), behavior: 'instant' });
    if (shown.current !== route) main.current?.focus({ preventScroll: true });
    shown.current = route;
  }, [route]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="btn btn-pink fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Navbar route={route} />
      <main id="main" ref={main} tabIndex={-1} key={route} className="page-in min-h-screen pt-18 outline-none">
        <View />
      </main>
      <Footer />
    </MotionConfig>
  );
}
