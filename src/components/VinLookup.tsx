import { useState } from "react";
import { motion } from "framer-motion";
import { Search, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface VehicleData {
  make: string;
  model: string;
  year: string;
  bodyType: string;
  engineDisplacement: string;
  transmissionType: string;
  trimLevel: string;
  productionDateRange: string;
}

const mockDecode = (vin: string): VehicleData => ({
  make: "Toyota",
  model: "Camry",
  year: "2021",
  bodyType: "Sedan",
  engineDisplacement: "2.5L 4-Cylinder",
  transmissionType: "8-Speed Automatic",
  trimLevel: "SE",
  productionDateRange: "2020–2021",
});

const VinLookup = () => {
  const [vin, setVin] = useState("");
  const [result, setResult] = useState<VehicleData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    if (vin.length !== 17) {
      setError("Please enter a valid 17-character VIN");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1500));
    setResult(mockDecode(vin));
    setLoading(false);
  };

  const specs = result
    ? [
        { label: "Make", value: result.make },
        { label: "Model", value: result.model },
        { label: "Year", value: result.year },
        { label: "Body Type", value: result.bodyType },
        { label: "Engine", value: result.engineDisplacement },
        { label: "Transmission", value: result.transmissionType },
        { label: "Trim", value: result.trimLevel },
        { label: "Production", value: result.productionDateRange },
      ]
    : [];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* VIN Input */}
      <div className="relative">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={vin}
              onChange={(e) => {
                setVin(e.target.value.toUpperCase().slice(0, 17));
                setError("");
              }}
              placeholder="Enter your 17-character VIN..."
              className="w-full px-5 py-4 bg-secondary text-foreground rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 text-lg font-mono tracking-widest placeholder:tracking-normal placeholder:font-sans placeholder:text-muted-foreground transition-all"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-sans">
              {vin.length}/17
            </span>
          </div>
          <button
            onClick={handleLookup}
            disabled={loading}
            className="px-8 py-4 bg-gradient-fire text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2 shadow-fire animate-pulse-glow"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Search className="w-5 h-5" />
            )}
            {loading ? "Decoding..." : "Decode VIN"}
          </button>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mt-3 text-destructive text-sm"
          >
            <AlertCircle className="w-4 h-4" />
            {error}
          </motion.p>
        )}
      </div>

      {/* Results */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8 p-6 bg-gradient-card rounded-xl border border-border shadow-card"
        >
          <div className="flex items-center gap-2 mb-5">
            <CheckCircle className="w-5 h-5 text-primary" />
            <h3 className="font-display text-2xl text-foreground">
              Vehicle Identified
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {specs.map((spec) => (
              <div key={spec.label} className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {spec.label}
                </p>
                <p className="text-foreground font-semibold">{spec.value}</p>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-3 bg-gradient-fire text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all shadow-fire">
            Browse Parts for Your {result.year} {result.make} {result.model} →
          </button>
        </motion.div>
      )}

      <p className="text-center mt-4 text-muted-foreground text-sm">
        <a href="#faq" className="text-primary hover:underline">
          Don't know your VIN? Find it here →
        </a>
      </p>
    </div>
  );
};

export default VinLookup;
