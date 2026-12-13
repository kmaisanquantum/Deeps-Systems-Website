import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollUpButton from './components/ScrollUpButton';
import ScrollToTop from './components/ScrollToTop';
import DemoSeo from './components/DemoSeo';
import DeepsGuardTour from './components/DeepsGuardTour';
import DeepsGuardDemoTheme from './components/DeepsGuardDemoTheme';
import Home from './pages/Home';
import SolutionsPage from './pages/SolutionsPage';
import IotLandingPage from './pages/IotLandingPage';
import IotServiceDetailPage from './pages/IotServiceDetailPage';
import DeepsGuardPage from './pages/DeepsGuardPage';
import DeepsGuardDemoPage from './pages/DeepsGuardDemoPage';
import AgriTracePage from './pages/AgriTracePage';
import AgriTraceDemoPage from './pages/AgriTraceDemoPage';
import DeepsFlowPage from './pages/DeepsFlowPage';
import DeepsFlowDemoPage from './pages/DeepsFlowDemoPage';
import DeepsCarePage from './pages/DeepsCarePage';
import DeepsCareDemoPage from './pages/DeepsCareDemoPage';
import DeepsLogisticsPage from './pages/DeepsLogisticsPage';
import DeepsLogisticsDemoPage from './pages/DeepsLogisticsDemoPage';
import DeepsComplyPage from './pages/DeepsComplyPage';
import DeepsComplyDemoPage from './pages/DeepsComplyDemoPage';
import DeepsFinPage from './pages/DeepsFinPage';
import DeepsFinDemoPage from './pages/DeepsFinDemoPage';
import DeepsAdvisoryPage from './pages/DeepsAdvisoryPage';
import DeepsAdvisoryDemoPage from './pages/DeepsAdvisoryDemoPage';
import AdvantagePage from './pages/AdvantagePage';
import StartTrialPage from './pages/StartTrialPage';
import TrialVerifyPage from './pages/TrialVerifyPage';
import TrialHubPage from './pages/TrialHubPage';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';
import { HelmetProvider } from 'react-helmet-async';

const LegacyIotServiceRedirect: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/connected-solutions/${slug}` : '/connected-solutions'} replace />;
};

const App: React.FC = () => {
  React.useEffect(() => {
    document.querySelectorAll('[data-static-seo]').forEach((element) => element.remove());
  }, []);

  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <DemoSeo />
        <div className="min-h-screen selection:bg-emerald-500/30">
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-emerald-600 focus:text-white focus:font-bold focus:rounded-xl focus:shadow-2xl">Skip to main content</a>
          <Navbar />
          <main id="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/connected-solutions" element={<IotLandingPage />} />
              <Route path="/connected-solutions/:slug" element={<IotServiceDetailPage />} />
              <Route path="/iot" element={<Navigate to="/connected-solutions" replace />} />
              <Route path="/iot/deepsconnect" element={<Navigate to="/connected-solutions/wasman" replace />} />
              <Route path="/iot/:slug" element={<LegacyIotServiceRedirect />} />
              <Route path="/deepsguard" element={<DeepsGuardPage />} />
              <Route path="/deepsguard/demo" element={<DeepsGuardDemoPage />} />
              <Route path="/agritrace" element={<AgriTracePage />} />
              <Route path="/agritrace/demo" element={<AgriTraceDemoPage />} />
              <Route path="/deepsflow" element={<DeepsFlowPage />} />
              <Route path="/deepsflow/demo" element={<DeepsFlowDemoPage />} />
              <Route path="/deepscare" element={<DeepsCarePage />} />
              <Route path="/deepscare/demo" element={<DeepsCareDemoPage />} />
              <Route path="/deepslogistics" element={<DeepsLogisticsPage />} />
              <Route path="/deepslogistics/demo" element={<DeepsLogisticsDemoPage />} />
              <Route path="/deepscomply" element={<DeepsComplyPage />} />
              <Route path="/deepscomply/demo" element={<DeepsComplyDemoPage />} />
              <Route path="/deepsfin" element={<DeepsFinPage />} />
              <Route path="/deepsfin/demo" element={<DeepsFinDemoPage />} />
              <Route path="/deepsadvisory" element={<DeepsAdvisoryPage />} />
              <Route path="/deepsadvisory/demo" element={<DeepsAdvisoryDemoPage />} />
              <Route path="/deepsguard360" element={<Navigate to="/deepsguard" replace />} />
              <Route path="/deepsguard360/demo" element={<Navigate to="/deepsguard/demo" replace />} />
              <Route path="/deepscare360" element={<Navigate to="/deepscare" replace />} />
              <Route path="/deepscare360/demo" element={<Navigate to="/deepscare/demo" replace />} />
              <Route path="/deepsfleet360" element={<Navigate to="/deepslogistics" replace />} />
              <Route path="/deepsfleet360/demo" element={<Navigate to="/deepslogistics/demo" replace />} />
              <Route path="/deepscomply360" element={<Navigate to="/deepscomply" replace />} />
              <Route path="/deepscomply360/demo" element={<Navigate to="/deepscomply/demo" replace />} />
              <Route path="/deepsfin360" element={<Navigate to="/deepsfin" replace />} />
              <Route path="/deepsfin360/demo" element={<Navigate to="/deepsfin/demo" replace />} />
              <Route path="/deepsadvisory360" element={<Navigate to="/deepsadvisory" replace />} />
              <Route path="/deepsadvisory360/demo" element={<Navigate to="/deepsadvisory/demo" replace />} />
              <Route path="/advantage" element={<AdvantagePage />} />
              <Route path="/start-trial" element={<StartTrialPage />} />
              <Route path="/trial/verify" element={<TrialVerifyPage />} />
              <Route path="/trial" element={<TrialHubPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <DeepsGuardTour />
          <DeepsGuardDemoTheme />
          <Footer />
          <ScrollUpButton />
        </div>
      </Router>
    </HelmetProvider>
  );
};

export default App;
