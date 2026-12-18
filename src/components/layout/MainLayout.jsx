import { Header } from './Header.jsx';
import { Footer } from './Footer.jsx';
import { SaathiWidget } from '../assistant/SaathiWidget.jsx';

export function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="app-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <SaathiWidget />
    </div>
  );
}
