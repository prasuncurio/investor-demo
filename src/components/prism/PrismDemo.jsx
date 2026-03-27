import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '@/components/NavigationBar';
import PatientChart from './PatientChart';
import AnalysisAnimation from './AnalysisAnimation';
import HerTrajectory from './HerTrajectory';
import PatientsLikeHer from './PatientsLikeHer';
import ThePlan from './ThePlan';

export default function PrismDemo() {
  const navigate = useNavigate();
  const [currentScreen, setCurrentScreen] = useState(1);

  const pushScreenState = useCallback((screen) => {
    window.history.pushState({ screen }, '', undefined);
  }, []);

  const handleNextScreen = () => {
    setCurrentScreen((prev) => {
      const next = Math.min(prev + 1, 5);
      pushScreenState(next);
      return next;
    });
  };

  const handleGoToScreen = (screen) => {
    const clamped = Math.max(1, Math.min(screen, 5));
    setCurrentScreen(clamped);
    pushScreenState(clamped);
  };

  useEffect(() => {
    // Replace initial history entry with screen 1 state
    window.history.replaceState({ screen: 1 }, '', undefined);

    const onPopState = (e) => {
      if (e.state && typeof e.state.screen === 'number') {
        setCurrentScreen(e.state.screen);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
  }, [currentScreen]);

  const handleBack = () => {
    if (currentScreen > 1) {
      setCurrentScreen((prev) => prev - 1);
    } else {
      navigate('/');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 1:
        return <PatientChart onNextScreen={handleNextScreen} />;
      case 2:
        return <AnalysisAnimation onNextScreen={handleNextScreen} />;
      case 3:
        return <HerTrajectory onGoToScreen={handleGoToScreen} />;
      case 4:
        return <PatientsLikeHer onGoToScreen={handleGoToScreen} />;
      case 5:
        return <ThePlan onGoToScreen={handleGoToScreen} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar
        demoTitle="Nari AI™ Cardiovascular Risk"
        showBackButton={true}
        onBack={handleBack}
      />
      {renderScreen()}
    </div>
  );
}
