import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Celebration from './components/Celebration';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Gallery />
      <Celebration />
      <Footer />
    </div>
  );
}

export default App;