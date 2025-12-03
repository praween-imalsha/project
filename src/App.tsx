import { useState } from 'react';
import Layout from './components/Layout';
import About from './components/About';
import Service from './components/Service';
import Blog from './components/Blog';
import Contact from './components/Contact';
import HomePage from "./components/Home.tsx";

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'services' | 'blog' | 'contact'>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <About />;
      case 'services':
        return <Service />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      default:
        return <HomePage />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;
