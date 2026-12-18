import { Navigate, Routes, Route } from 'react-router-dom';
import ScrollManager from './components/ScrollManager.jsx';
import RouteMeta from './components/RouteMeta.jsx';
import { MotionManager } from './components/Motion.jsx';
import { Curtain, Preloader, usePageTransition } from './components/PageTransition.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Corner from './pages/Corner.jsx';
import MedicareCaseStudy from './pages/MedicareCaseStudy.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Writing from './pages/Writing.jsx';

export default function App() {
  // `shown` lags the URL during a transition: the old page stays up until the curtain covers it.
  const { shown, stage, label } = usePageTransition();
  return (
    <>
      <ScrollManager location={shown} />
      <RouteMeta pathname={shown.pathname} />
      <MotionManager pathname={shown.pathname} />
      <div className="site">
        <Routes location={shown}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/corner" element={<Corner />} />
          <Route path="/work/medicare" element={<MedicareCaseStudy />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Curtain stage={stage} label={label} />
      <Preloader />
    </>
  );
}
