import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '@/components/NavigationBar';
import PatientChart from './PatientChart';
import BlindSpot from './BlindSpot';
import HerTrajectory from './HerTrajectory';
import PatientsLikeHer from './PatientsLikeHer';

export default function PrismDemo() {
  const navigate = useNavigate();
  const [currentScreen, setCurrentScreen] = useState(1);

  const handleNextScreen = () => {
    setCurrentScreen((prev) => Math.min(prev + 1, 5));
  };

  const handleGoToScreen = (screen) => {
    setCurrentScreen(Math.max(1, Math.min(screen, 5)));
  };

  const handleNavigateHome = () => {
    navigate('/');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 1:
        return <PatientChart onNextScreen={handleNextScreen} />;
      case 2:
        return <BlindSpot onNextScreen={handleNextScreen} />;
      case 3:
        return <HerTrajectory onGoToScreen={handleGoToScreen} />;
      case 4:
        return <PatientsLikeHer onGoToScreen={handleGoToScreen} />;
      case 5:
        return (
          <div className="flex items-center justify-center min-h-[60vh] text-muted-foreground">
            Screen {currentScreen} — Coming Soon
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar
        demoTitle="PRISM Cardiovascular Risk"
        showBackButton={true}
        onBack={handleNavigateHome}
      />
      {renderScreen()}
    </div>
  );
}
