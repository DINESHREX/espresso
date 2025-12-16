import { motion } from "framer-motion";

interface FloorPlanProps {
  selectedTable: number | null;
  onSelectTable: (id: number) => void;
}

const tables = [
  // Window Seats (Left)
  { id: 1, x: "20%", y: "20%", type: "square", seats: 2, label: "Window 1" },
  { id: 2, x: "20%", y: "50%", type: "square", seats: 2, label: "Window 2" },
  { id: 3, x: "20%", y: "80%", type: "square", seats: 2, label: "Window 3" },
  
  // Central Area (Center)
  { id: 4, x: "50%", y: "25%", type: "round", seats: 4, label: "Center 1" },
  { id: 5, x: "50%", y: "55%", type: "round", seats: 4, label: "Center 2" },

  // Private / Booths (Right)
  { id: 6, x: "80%", y: "20%", type: "booth", seats: 6, label: "Booth 1" },
  { id: 7, x: "80%", y: "50%", type: "booth", seats: 6, label: "Booth 2" },
  { id: 8, x: "80%", y: "80%", type: "booth", seats: 6, label: "Booth 3" },
];

const FloorPlan = ({ selectedTable, onSelectTable }: FloorPlanProps) => {
  return (
    <div className="w-full h-full relative min-h-[400px]">
      {/* Floor Texture/Grid */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px]" />
      
      {tables.map((table) => (
        <motion.button
          key={table.id}
          className={`absolute flex items-center justify-center border transition-colors duration-300 ${
            selectedTable === table.id
              ? "bg-primary border-primary text-primary-foreground shadow-[0_0_20px_rgba(212,163,115,0.3)]"
              : "bg-card/40 border-primary/20 text-muted-foreground hover:border-primary/50 hover:bg-primary/10"
          } ${
            table.type === "round" ? "rounded-full" : "rounded-2xl"
          } ${
            table.type === "booth" ? "w-20 md:w-32 lg:w-40" : "w-14 md:w-20 lg:w-24"
          } h-14 md:h-20 lg:h-24`}
          style={{
            left: table.x,
            top: table.y,
            transform: "translate(-50%, -50%)", // perfectly center based on coordinate
          }}
          onClick={() => onSelectTable(table.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: table.id * 0.05,
          }}
        >
          <div className="flex flex-col items-center gap-1">
            <span className="font-serif text-sm md:text-lg">{table.id}</span>
            <span className="text-[10px] uppercase tracking-wider opacity-70 hidden md:block">
              {table.seats} Seats
            </span>
          </div>

          {/* Chair Indicators */}
          {[...Array(table.seats)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-8 h-3 bg-current opacity-20 rounded-full ${
                // Positioning logic would go here for a real detailed view, 
                // for now just decorative dots/lines around
                "hidden" 
              }`}
            />
          ))}
        </motion.button>
      ))}
    </div>
  );
};

export default FloorPlan;
