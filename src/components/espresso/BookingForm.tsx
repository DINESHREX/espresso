import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Users, Clock, Calendar as CalendarIcon, ChevronRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface BookingFormProps {
  selectedTable: number | null;
  onBack?: () => void;
}

const timeSlots = [
  "17:00", "17:30", "18:00", "18:30",
  "19:00", "19:30", "20:00", "20:30",
  "21:00", "21:30"
];

const BookingForm = ({ selectedTable, onBack }: BookingFormProps) => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBooking = () => {
    // Show success modal instead of just toast
    setIsSuccess(true);
    // Optional: Reset form or other logic if needed
  };
  
  const handleCloseSuccess = () => {
    setIsSuccess(false);
    window.location.href = "/"; // Return to home or reset
  };

  if (isSuccess) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center border border-border/10 rounded-3xl bg-card/5 backdrop-blur-sm relative overflow-hidden">
         <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ type: "spring", duration: 0.6 }}
           className="relative z-10 flex flex-col items-center"
         >
           <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6 text-primary">
             <motion.div
               initial={{ scale: 0, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               transition={{ delay: 0.2, type: "spring" }}
             >
               <CheckCircle2 className="w-10 h-10" />
             </motion.div>
           </div>
           
           <h3 className="font-serif text-3xl text-gradient mb-2">Confirmed!</h3>
           <p className="text-muted-foreground text-sm mb-8 max-w-[250px]">
             Your table for {guests} guests has been successfully reserved.
           </p>

           <Button onClick={handleCloseSuccess} className="btn-magnetic min-w-[150px]">
             Done
           </Button>
         </motion.div>
         
         {/* Confetti / Particle effect background could be added here */}
         <div className="absolute inset-0 pointer-events-none">
             <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/40 rounded-full animate-ping" />
             <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-primary/20 rounded-full animate-pulse" />
         </div>
      </div>
    );
  }

  if (!selectedTable) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center border border-border/10 rounded-3xl bg-card/5 backdrop-blur-sm">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
        </div>
        <h3 className="font-serif text-xl mb-2">Select a Table</h3>
        <p className="text-muted-foreground text-sm">
          Please choose a table from the floor plan to proceed with your reservation.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card/5 backdrop-blur-sm border border-border/10 rounded-3xl p-4 md:p-6 h-full flex flex-col">
      <div className="mb-4 md:mb-6 flex items-center gap-4">
        {onBack && (
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <div className="flex-1 flex items-center justify-between">
          <h3 className="font-serif text-2xl text-gradient">Reservation Details</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
            Table {selectedTable}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-6 custom-scrollbar pb-20 md:pb-0">
        {/* Contact Info */}
        <div className="space-y-4">
          <div className="space-y-2">
             <label className="text-xs text-muted-foreground ml-1">Full Name</label>
             <Input 
               placeholder="Enter your name" 
               value={name}
               onChange={(e) => setName(e.target.value)}
               className="bg-background/40 border-white/5 focus:border-primary/50"
             />
          </div>
          <div className="space-y-2">
             <label className="text-xs text-muted-foreground ml-1">Phone Number</label>
             <Input 
               placeholder="Enter phone number" 
               value={phone}
               onChange={(e) => setPhone(e.target.value)}
               className="bg-background/40 border-white/5 focus:border-primary/50"
             />
          </div>
        </div>

        {/* Date Selection */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarIcon className="w-4 h-4 text-primary" />
            <span>Select Date</span>
          </div>
          <div className="bg-background/40 p-3 rounded-xl border border-white/5">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border-none w-full flex justify-center"
              classNames={{
                head_cell: "text-muted-foreground font-normal text-[0.8rem]",
                cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-primary/20 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                day: "h-8 w-8 p-0 font-normal aria-selected:opacity-100 hover:bg-primary/20 rounded-md transition-colors",
                day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                day_today: "bg-accent text-accent-foreground",
              }}
            />
          </div>
        </div>

        {/* Guest Count */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4 text-primary" />
            <span>Guests</span>
          </div>
          <div className="flex items-center justify-between bg-background/40 p-4 rounded-xl border border-white/5">
            <button
              onClick={() => setGuests(Math.max(1, guests - 1))}
              className="w-8 h-8 rounded-lg bg-card hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10"
            >
              -
            </button>
            <span className="font-serif text-xl">{guests}</span>
            <button
              onClick={() => setGuests(Math.min(8, guests + 1))}
              className="w-8 h-8 rounded-lg bg-card hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10"
            >
              +
            </button>
          </div>
        </div>

        {/* Time Selection */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span>Select Time</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                onClick={() => setTime(slot)}
                className={`py-2 px-1 text-sm rounded-lg border transition-all duration-300 ${
                  time === slot
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background/40 border-white/5 hover:border-primary/50 text-muted-foreground"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="mt-6 pt-6 border-t border-white/5 space-y-4">
        {/* Live Summary */}
        <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
          <h4 className="font-serif text-sm text-primary mb-2">Summary</h4>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Table {selectedTable} • {guests} Guests</span>
            <span>{date?.toLocaleDateString()} • {time || "--:--"}</span>
          </div>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button 
              className="w-full btn-magnetic h-12 text-base"
              disabled={!date || !time || !name || !phone}
            >
              Confirm Reservation
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="bg-card border-border/20">
            <AlertDialogHeader>
              <AlertDialogTitle className="font-serif text-2xl">Confirm Booking</AlertDialogTitle>
              <AlertDialogDescription className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-background/50 p-3 rounded-lg">
                    <span className="block text-muted-foreground text-xs mb-1">Date</span>
                    <span className="font-medium text-foreground">{date?.toLocaleDateString()}</span>
                  </div>
                  <div className="bg-background/50 p-3 rounded-lg">
                    <span className="block text-muted-foreground text-xs mb-1">Time</span>
                    <span className="font-medium text-foreground">{time}</span>
                  </div>
                  <div className="bg-background/50 p-3 rounded-lg">
                    <span className="block text-muted-foreground text-xs mb-1">Table</span>
                    <span className="font-medium text-foreground">Table {selectedTable}</span>
                  </div>
                  <div className="bg-background/50 p-3 rounded-lg">
                    <span className="block text-muted-foreground text-xs mb-1">Guests</span>
                    <span className="font-medium text-foreground">{guests} People</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm pt-2">
                  Please confirm your reservation details above. A confirmation email will be sent to you.
                </p>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleBooking} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Confirm Reservation
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default BookingForm;
