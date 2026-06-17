import { Dialog, DialogContent, Stepper, Step, StepLabel, Typography } from '@mui/material';
import { useState, useRef, useEffect } from 'react';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';

export default function RegistrationModal({ open, onClose }: { open: boolean, onClose: () => void }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [allData, setAllData] = useState<any>({});
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (open) headingRef.current?.focus();
  }, [currentStep, open]);

  const handleFinalSubmit = async (step3Data: any) => {
    const finalData = { ...allData, ...step3Data };
    
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (finalData.email === "zajety@wp.pl") {
            reject({ status: 409 });
          } else {
            resolve(true);
          }
        }, 1500);
      });

      alert("Rejestracja zakończona sukcesem!");
      onClose();
    } catch (err: any) {
      if (err.status === 409) {
        alert("Ten e-mail jest już zajęty! Popraw go w kroku 1.");
        setCurrentStep(1);
      }
    }
  };

  // Dodano async, aby typ zgadzał się z oczekiwaniami Step3
  const handleStepComplete = async (stepData: any) => {
    const updatedData = { ...allData, ...stepData };
    setAllData(updatedData);
    
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    } else {
      await handleFinalSubmit(stepData);
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogContent>
        <Typography 
          variant="h5" 
          tabIndex={-1} 
          ref={headingRef} 
          sx={{ mb: 3, outline: 'none' }}
        >
          Rejestracja - Krok {currentStep}
        </Typography>

        <Stepper activeStep={currentStep - 1} sx={{ mb: 4 }}>
          <Step><StepLabel>Dane</StepLabel></Step>
          <Step><StepLabel>Preferencje</StepLabel></Step>
          <Step><StepLabel>Finał</StepLabel></Step>
        </Stepper>

        {currentStep === 1 && (
          <Step1 onComplete={handleStepComplete} defaultValues={allData} />
        )}

        {currentStep === 2 && (
          <Step2 onComplete={handleStepComplete} onBack={handleBack} defaultValues={allData} />
        )}

        {currentStep === 3 && (
          <Step3 onComplete={handleStepComplete} onBack={handleBack} data={allData} />
        )}
      </DialogContent>
    </Dialog>
  );
}