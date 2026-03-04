import { useState } from "react";
import { motion } from "framer-motion";
import { Search, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface VehicleData {
  make?: string;
  model?: string;
  year?: string;
  bodyType?: string;
  engineDisplacement?: string;
  transmissionType?: string;
  trimLevel?: string;
  productionDateRange?: string;
}

type NTHCANotApplicable = "Not Applicable"
type VINShort = string
interface NTHSAResult {
  "ABS": string,
  "ActiveSafetySysNote": string,
  "AdaptiveCruiseControl": string,
  "AdaptiveDrivingBeam": string,
  "AdaptiveHeadlights": string,
  "AdditionalErrorText": string,
  "AirBagLocCurtain": string,
  "AirBagLocFront": string,
  "AirBagLocKnee": string,
  "AirBagLocSeatCushion": string,
  "AirBagLocSide": string,
  "AutoReverseSystem": string,
  "AutomaticPedestrianAlertingSound": string,
  "AxleConfiguration": string,
  "Axles": string,
  "BasePrice": string,
  "BatteryA": string,
  "BatteryA_to": string,
  "BatteryCells": string,
  "BatteryInfo": string,
  "BatteryKWh": string,
  "BatteryKWh_to": string,
  "BatteryModules": string,
  "BatteryPacks": string,
  "BatteryType": string,
  "BatteryV": string,
  "BatteryV_to": string,
  "BedLengthIN": string,
  "BedType": string | NTHCANotApplicable,
  "BlindSpotIntervention": string,
  "BlindSpotMon": string,
  "BodyCabType": string | NTHCANotApplicable,
  "BodyClass": string,
  "BrakeSystemDesc": string,
  "BrakeSystemType": string,
  "BusFloorConfigType": string | NTHCANotApplicable,
  "BusLength": string,
  "BusType": string | NTHCANotApplicable,
  "CAN_AACN": string,
  "CIB": string,
  "CashForClunkers": string,
  "ChargerLevel": string,
  "ChargerPowerKW": string,
  "CombinedBrakingSystem": string,
  "CoolingType": string,
  "CurbWeightLB": string,
  "CustomMotorcycleType": string,
  "DaytimeRunningLight": string,
  "DestinationMarket": string,
  "DisplacementCC": string,
  "DisplacementCI": string,
  "DisplacementL": string,
  "Doors": string,
  "DriveType": string,
  "DriverAssist": string,
  "DynamicBrakeSupport": string,
  "EDR": string,
  "ESC": string,
  "EVDriveUnit": string,
  "ElectrificationLevel": string,
  "EngineConfiguration": string,
  "EngineCycles": string,
  "EngineCylinders": string,
  "EngineHP": string,
  "EngineHP_to": string,
  "EngineKW": string,
  "EngineManufacturer": string,
  "EngineModel": string,
  "EntertainmentSystem": string,
  "ErrorCode": string,
  "ErrorText": string,
  "ForwardCollisionWarning": string,
  "FuelInjectionType": string,
  "FuelTankMaterial": string,
  "FuelTankType": string,
  "FuelTypePrimary": string,
  "FuelTypeSecondary": string,
  "GCWR": string,
  "GCWR_to": string,
  "GVWR": string,
  "GVWR_to": string,
  "KeylessIgnition": string,
  "LaneCenteringAssistance": string,
  "LaneDepartureWarning": string,
  "LaneKeepSystem": string,
  "LowerBeamHeadlampLightSource": string,
  "Make": string,
  "MakeID": string,
  "Manufacturer": string,
  "ManufacturerId": string,
  "Model": string,
  "ModelID": string,
  "ModelYear": string,
  "MotorcycleChassisType": string | NTHCANotApplicable,
  "MotorcycleSuspensionType": string | NTHCANotApplicable,
  "NCSABodyType": string,
  "NCSAMake": string,
  "NCSAMapExcApprovedBy": string,
  "NCSAMapExcApprovedOn": string,
  "NCSAMappingException": string,
  "NCSAModel": string,
  "NCSANote": string,
  "NonLandUse": string,
  "Note": string,
  "OtherBusInfo": string,
  "OtherEngineInfo": string,
  "OtherMotorcycleInfo": string,
  "OtherRestraintSystemInfo": string,
  "OtherTrailerInfo": string,
  "ParkAssist": string,
  "PedestrianAutomaticEmergencyBraking": string,
  "PlantCity": string,
  "PlantCompanyName": string,
  "PlantCountry": string,
  "PlantState": string,
  "PossibleValues": string,
  "Pretensioner": string,
  "RearAutomaticEmergencyBraking": string,
  "RearCrossTrafficAlert": string,
  "RearVisibilitySystem": string,
  "SAEAutomationLevel": string,
  "SAEAutomationLevel_to": string,
  "SeatBeltsAll": string,
  "SeatRows": string,
  "Seats": string,
  "SemiautomaticHeadlampBeamSwitching": string,
  "Series": string,
  "Series2": string,
  "SteeringLocation": string,
  "SuggestedVIN": string,
  "TPMS": string,
  "TopSpeedMPH": string,
  "TrackWidth": string,
  "TractionControl": string,
  "TrailerBodyType": string | NTHCANotApplicable,
  "TrailerLength": string,
  "TrailerType": string | NTHCANotApplicable,
  "TransmissionSpeeds": string,
  "TransmissionStyle": string,
  "Trim": string,
  "Trim2": string,
  "Turbo": string,
  "VIN": VINShort,
  "ValveTrainDesign": string,
  "VehicleDescriptor": VINShort,
  "VehicleType": string,
  "WheelBaseLong": string,
  "WheelBaseShort": string,
  "WheelBaseType": string,
  "WheelSizeFront": string,
  "WheelSizeRear": string,
  "WheelieMitigation": string,
  "Wheels": string,
  "Windows": string
}

const transformData = (data: { Results?: NTHSAResult[] } = { Results: null }): VehicleData => {
  if (!data.Results) throw 'Wrong data'
  const {
    Results: [{
      Make: make,
      Model: model,
      ModelYear: year,
      BodyCabType: bodyType,
      EngineCylinders: engineCylinders,
      EngineConfiguration: engineConfiguration,
      TransmissionSpeeds: transmissionSpeeds,
      TransmissionStyle: transmissionStyle,
      ElectrificationLevel: trimLevel,
    }]
  } = data;

  const engineDisplacement = `${engineConfiguration}${engineCylinders ? ` ${engineCylinders}-Cylinder` : ''}`

  return ({
    make,
    model,
    year,
    bodyType: bodyType === 'Not Applicable' ? null : bodyType,
    engineDisplacement,
    transmissionType: transmissionSpeeds && `${transmissionSpeeds}-Speed ${transmissionStyle}`,
    trimLevel,
    // productionDateRange: year && `${year}-*`,
  });
}

const VinLookup = () => {
  const [vin, setVin] = useState(""); // 1HGBH41JXMN109186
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
    const data = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${vin.slice(0, 8)}*${vin.slice(-2)}?format=json`).then(r => r.ok && r.json())
    setResult(transformData(data));
    setLoading(false);
  };

  const goAway = (make, model, year) => {
    document.location.href = `https://lvt.mstarproject.com/rubricator/c/${[make,model].filter(Boolean).join('_')}`
  }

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
      ].filter(e => !!e.value)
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
          <div className="grid grid-cols-2 gap-4">
            {specs.map((spec) => (
              <div key={spec.label} className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {spec.label}
                </p>
                <p className="text-foreground font-semibold">{spec.value}</p>
              </div>
            ))}
          </div>
          <button onClick={() => goAway(result.make, result.model, result.year)} className="mt-6 w-full py-3 bg-gradient-fire text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all shadow-fire">
            Browse Parts for Your {result.make} {result.model} →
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
