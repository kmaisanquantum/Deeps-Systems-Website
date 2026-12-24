import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollUpButton from './components/ScrollUpButton';
import ScrollToTop from './components/ScrollToTop';
import DemoSeo from './components/DemoSeo';
import Home from './pages/Home';
import SolutionsPage from './pages/SolutionsPage';
import IotServiceDetailPage from './pages/IotServiceDetailPage';
import IntroducingUnifiedSecurityPage from './pages/articles/IntroducingUnifiedSecurityPage';
import FragmentedSecuritySystemsPage from './pages/articles/FragmentedSecuritySystemsPage';
import UnifiedSecurityOperationsPage from './pages/articles/UnifiedSecurityOperationsPage';
import GpsFleetVehicleTrackingPage from './pages/articles/GpsFleetVehicleTrackingPage';
import BoatVesselMaritimeTrackingPage from './pages/articles/BoatVesselMaritimeTrackingPage';
import CoastalSeaSurveillancePage from './pages/articles/CoastalSeaSurveillancePage';
import CctvIpCameraIntegrationPage from './pages/articles/CctvIpCameraIntegrationPage';
import SmartSensorsAlarmsAccessControlPage from './pages/articles/SmartSensorsAlarmsAccessControlPage';
import DroneSurveillanceAerialMonitoringPage from './pages/articles/DroneSurveillanceAerialMonitoringPage';
import RealTimeAlertsIncidentManagementPage from './pages/articles/RealTimeAlertsIncidentManagementPage';
import UnifiedSecuritySurveillancePlatformPage from './pages/articles/UnifiedSecuritySurveillancePlatformPage';
import Part2ArticlePage from './pages/articles/Part2ArticlePage';
import { part2Articles } from './data/part2';
import InsightsPage from './pages/InsightsPage';
import InsightArticlePage from './pages/insights/InsightArticlePage';
import WasManArticlesPage from './pages/insights/WasManArticlesPage';
import UrbanDevelopmentArticlePage from './pages/insights/UrbanDevelopmentArticlePage';
import AiCybersecurityArticlePage from './pages/insights/AiCybersecurityArticlePage';
import SolutionSectorPage from './pages/SolutionSectorPage';
import { sectorBySlug } from './components/solutions/sectorData';
import AdvantagePage from './pages/AdvantagePage';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';
import { HelmetProvider } from 'react-helmet-async';

const LegacyIotServiceRedirect: React.FC = () => <NotFound />;

const ConnectedSolutionRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  if (slug && slug !== 'wasman') {
    return <NotFound />;
  }
  return <IotServiceDetailPage />;
};

const AppShell: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-emerald-500/30">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-emerald-600 focus:text-white focus:font-bold focus:rounded-xl focus:shadow-2xl">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/connected-solutions" element={<Navigate to="/connected-solutions/wasman" replace />} />
              <Route path="/connected-solutions/deepscommand" element={<Navigate to="/connected-solutions/wasman" replace />} />
              <Route path="/connected-solutions/:slug" element={<ConnectedSolutionRoute />} />
              <Route path="/articles/introducing-unified-security-surveillance-platform" element={<IntroducingUnifiedSecurityPage />} />
              <Route path="/articles/the-problem-of-fragmented-security-systems" element={<FragmentedSecuritySystemsPage />} />
              <Route path="/articles/unified-security-operations" element={<UnifiedSecurityOperationsPage />} />
              <Route path="/articles/gps-fleet-vehicle-tracking" element={<GpsFleetVehicleTrackingPage />} />
              <Route path="/articles/boat-vessel-maritime-tracking" element={<BoatVesselMaritimeTrackingPage />} />
              <Route path="/articles/coastal-sea-surveillance" element={<CoastalSeaSurveillancePage />} />
              <Route path="/articles/cctv-ip-camera-integration" element={<CctvIpCameraIntegrationPage />} />
              <Route path="/articles/smart-sensors-alarms-access-control" element={<SmartSensorsAlarmsAccessControlPage />} />
              <Route path="/articles/drone-surveillance-aerial-monitoring" element={<DroneSurveillanceAerialMonitoringPage />} />
              <Route path="/articles/real-time-alerts-incident-management" element={<RealTimeAlertsIncidentManagementPage />} />
              <Route path="/articles/unified-security-surveillance-platform-connecting-technologies" element={<UnifiedSecuritySurveillancePlatformPage />} />
              {part2Articles.map((article) =>
                React.createElement(Route, {
                  key: article.slug,
                  path: `/articles/${article.slug}`,
                  element: <Part2ArticlePage article={article} />,
                }),
              )}
              <Route path="/articles" element={<Navigate to="/connected-solutions/wasman" replace />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/insights/wasman-platform-articles" element={<WasManArticlesPage />} />
              <Route
                path="/insights/modernising-port-moresby-bus-stops-and-public-amenities"
                element={<UrbanDevelopmentArticlePage />}
              />
              <Route path="/insights/ai-cybersecurity-guardrails" element={<AiCybersecurityArticlePage />} />
              <Route path="/insights/:slug" element={<InsightArticlePage />} />
              <Route path="/iot" element={<Navigate to="/connected-solutions/wasman" replace />} />
              <Route path="/iot/deepsconnect" element={<Navigate to="/connected-solutions/wasman" replace />} />
              <Route path="/iot/deepscommand" element={<Navigate to="/connected-solutions/wasman" replace />} />
              <Route path="/iot/:slug" element={<LegacyIotServiceRedirect />} />
              <Route path="/managed-it-support" element={<SolutionSectorPage sector={sectorBySlug('managed-it-support')!} />} />
              <Route path="/digital-compliance" element={<SolutionSectorPage sector={sectorBySlug('digital-compliance')!} />} />
              <Route path="/cloud-automation" element={<SolutionSectorPage sector={sectorBySlug('cloud-automation')!} />} />
              <Route path="/ict-advisory" element={<SolutionSectorPage sector={sectorBySlug('ict-advisory')!} />} />
              <Route path="/financial-institutions" element={<SolutionSectorPage sector={sectorBySlug('financial-institutions')!} />} />
              <Route path="/energy-logistics" element={<SolutionSectorPage sector={sectorBySlug('energy-logistics')!} />} />
              <Route path="/agribusiness" element={<SolutionSectorPage sector={sectorBySlug('agribusiness')!} />} />
              <Route path="/security-solutions" element={<SolutionSectorPage sector={sectorBySlug('security-solutions')!} />} />
              <Route path="/deepsguard" element={<Navigate to="/security-solutions" replace />} />
              <Route path="/deepsguard/demo" element={<Navigate to="/security-solutions" replace />} />
              <Route path="/deepsguard360" element={<Navigate to="/security-solutions" replace />} />
              <Route path="/deepsguard360/demo" element={<Navigate to="/security-solutions" replace />} />
              <Route path="/deepscare" element={<Navigate to="/managed-it-support" replace />} />
              <Route path="/deepscare/demo" element={<Navigate to="/managed-it-support" replace />} />
              <Route path="/deepscare360" element={<Navigate to="/managed-it-support" replace />} />
              <Route path="/deepscare360/demo" element={<Navigate to="/managed-it-support" replace />} />
              <Route path="/deepscomply" element={<Navigate to="/digital-compliance" replace />} />
              <Route path="/deepscomply/demo" element={<Navigate to="/digital-compliance" replace />} />
              <Route path="/deepscomply360" element={<Navigate to="/digital-compliance" replace />} />
              <Route path="/deepscomply360/demo" element={<Navigate to="/digital-compliance" replace />} />
              <Route path="/deepsflow" element={<Navigate to="/cloud-automation" replace />} />
              <Route path="/deepsflow/demo" element={<Navigate to="/cloud-automation" replace />} />
              <Route path="/deepsadvisory" element={<Navigate to="/ict-advisory" replace />} />
              <Route path="/deepsadvisory/demo" element={<Navigate to="/ict-advisory" replace />} />
              <Route path="/deepsadvisory360" element={<Navigate to="/ict-advisory" replace />} />
              <Route path="/deepsadvisory360/demo" element={<Navigate to="/ict-advisory" replace />} />
              <Route path="/deepsfin" element={<Navigate to="/financial-institutions" replace />} />
              <Route path="/deepsfin/demo" element={<Navigate to="/financial-institutions" replace />} />
              <Route path="/deepsfin360" element={<Navigate to="/financial-institutions" replace />} />
              <Route path="/deepsfin360/demo" element={<Navigate to="/financial-institutions" replace />} />
              <Route path="/deepslogistics" element={<Navigate to="/energy-logistics" replace />} />
              <Route path="/deepslogistics/demo" element={<Navigate to="/energy-logistics" replace />} />
              <Route path="/deepsfleet360" element={<Navigate to="/energy-logistics" replace />} />
              <Route path="/deepsfleet360/demo" element={<Navigate to="/energy-logistics" replace />} />
              <Route path="/agritrace" element={<Navigate to="/agribusiness" replace />} />
              <Route path="/agritrace/demo" element={<Navigate to="/agribusiness" replace />} />
              <Route path="/advantage" element={<AdvantagePage />} />
              <Route path="/start-trial" element={<Navigate to="/contact" replace />} />
              <Route path="/trial/verify" element={<Navigate to="/contact" replace />} />
              <Route path="/trial" element={<Navigate to="/contact" replace />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
      </main>
      <Footer />
      <ScrollUpButton />
    </div>
  );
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
        <AppShell />
      </Router>
    </HelmetProvider>
  );
};

export default App;
