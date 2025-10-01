// src/App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import { useEffect, useState } from 'react';
import { initShatterSystem } from './utils/textShatter';
import Header from "./components/Header";
import Footer from "./components/Footer";
import AuroraBackground from "./components/AuroraBackground";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import './App.css';
import { shatterText, restoreText } from './utils/textShatter';

function App() {
  const [isShattered, setIsShattered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [phase, setPhase] = useState('idle');

  useEffect(() => {
    const cleanup = initShatterSystem();
    return cleanup;
  }, []);

  useEffect(() => {
    let isMounted = true;

    const runAnimation = async () => {
      if (isShattered) {
        setIsAnimating(true);
        await shatterText({
          onExplodeComplete: () => {
            if (isMounted) {
              setPhase('floating');
            }
          },
          onFloatingStart: () => {
            if (isMounted) {
              setPhase('floating');
            }
          }
        });
        if (isMounted) {
          setIsAnimating(false);
        }
      } else {
        setIsAnimating(true);
        await restoreText({
          onMagnetizeStart: () => {
            if (isMounted) {
              setPhase('magnetizing');
            }
          },
          onReassembleStart: () => {
            if (isMounted) {
              setPhase('reassembling');
            }
          },
          onComplete: () => {
            if (isMounted) {
              setPhase('idle');
            }
          }
        });
        if (isMounted) {
          setIsAnimating(false);
        }
      }
    };

    runAnimation();

    return () => {
      isMounted = false;
    };
  }, [isShattered]);

  const handleToggleShatter = () => {
    if (isAnimating) {
      return;
    }
    if (!isShattered) {
      setPhase('exploding');
      setIsShattered(true);
    } else {
      setPhase('magnetizing');
      setIsShattered(false);
    }
  };

  return (
    <Router>
      <div className={`app ${isShattered ? 'shattered-mode' : ''} ${isAnimating ? 'animating-mode' : ''} ${phase ? `phase-${phase}` : ''}`}>
  <AuroraBackground />
        <Header 
          isShattered={isShattered}
          onToggleShatter={handleToggleShatter}
          isAnimating={isAnimating}
          phase={phase}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
