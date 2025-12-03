import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
  currentPage: 'home' | 'about' | 'services' | 'blog' | 'contact';
  onNavigate: (page: 'home' | 'about' | 'services' | 'blog' | 'contact') => void;
}

function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header currentPage={currentPage} onNavigate={onNavigate} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
