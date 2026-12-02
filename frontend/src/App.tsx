import { Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Layout } from './components/Layout';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProcessPage from './pages/ProcessPage';
import PricingPage from './pages/PricingPage';
import PlanDetailPage from './pages/PlanDetailPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import LocationPage from './pages/LocationPage';
import LocationsIndexPage from './pages/LocationsIndexPage';
import PrivacyPage from './pages/PrivacyPage';
import AccessibilityPage from './pages/AccessibilityPage';
import FaqPage from './pages/FaqPage';

export default function App() {
  return (
      <>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="pricing/:planId" element={<PlanDetailPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />
            <Route path="webbyra" element={<LocationsIndexPage />} />
            <Route path="webbyra/:slug" element={<LocationPage />} />
            <Route path="marknadsforing" element={<LocationsIndexPage />} />
            <Route path="marknadsforing/:slug" element={<LocationPage />} />
            <Route path="work" element={<WorkPage />} />
            <Route path="work/:slug" element={<ProjectDetailPage />} />
            <Route path="process" element={<ProcessPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="integritet" element={<PrivacyPage />} />
            <Route path="tillganglighet" element={<AccessibilityPage />} />
            <Route path="faq" element={<FaqPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
        <Analytics />
      </>
  );
}
