import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/espresso/Navigation";
import FloorPlan from "@/components/espresso/FloorPlan";
import BookingForm from "@/components/espresso/BookingForm";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const Reservation = () => {
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [step, setStep] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleTableSelect = (id: number) => {
    setSelectedTable(id);
  };

  const handleContinue = () => {
    if (selectedTable) setStep(2);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grain-overlay" />
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-8 min-h-[calc(100vh-80px)] flex flex-col md:flex-row gap-6">
        {/* Mobile Step 1: Floor Plan ONLY */}
        {(!isMobile || step === 1) && (
          <motion.div 
            className="w-full max-w-md mx-auto rounded-3xl bg-card/5 border border-border/10 backdrop-blur-sm p-4 relative h-auto md:flex-1 md:h-auto"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none rounded-3xl" />
            
            <h2 className="font-serif text-3xl text-gradient mb-4 px-2">Select a Table</h2>
            
            {/* Floor Plan Container - Fixed height for relative positioning */}
            <div className="relative w-full h-[400px] md:h-[500px]">
              <FloorPlan selectedTable={selectedTable} onSelectTable={handleTableSelect} />
            </div>
            
            {/* Mobile Continue Button - Relative positioning below floor plan */}
            {isMobile && (
              <div className="mt-6 px-2 pb-2">
                <Button 
                  className="w-full btn-magnetic h-12 text-lg"
                  disabled={!selectedTable}
                  onClick={handleContinue}
                >
                  Continue to Booking
                </Button>
              </div>
            )}
          </motion.div>
        )}

        {/* Mobile Step 2: Booking Form ONLY */}
        {(!isMobile || step === 2) && (
          <motion.div 
            className="w-full max-w-md mx-auto md:max-w-none md:w-[400px] lg:w-[450px]"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <BookingForm 
              selectedTable={selectedTable} 
              onBack={isMobile ? () => setStep(1) : undefined}
            />
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Reservation;
