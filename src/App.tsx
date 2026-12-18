import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage, ServicesPage } from './pages/ServicesPage';
import { DesignPage, HardscapingPage, LawnPlansPage } from './pages/SpecialtyPages';
import { CaseStudyPage, ProjectsPage } from './pages/ProjectsPage';
import { QuotePage } from './pages/QuotePage';
import { ToolsPage } from './pages/ToolsPage';
import { BlogPage, BlogPostPage, FaqPage, PlantGuidePage } from './pages/ResourcesPages';
import {
  AboutPage,
  CareersPage,
  CommercialPage,
  ContactPage,
  LegalPage,
  NotFoundPage,
  ReviewsPage,
  ServiceAreasPage,
} from './pages/CompanyPages';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/plans" element={<LawnPlansPage />} />
          <Route path="/design" element={<DesignPage />} />
          <Route path="/hardscaping" element={<HardscapingPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/commercial" element={<CommercialPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/service-areas" element={<ServiceAreasPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/plants" element={<PlantGuidePage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
