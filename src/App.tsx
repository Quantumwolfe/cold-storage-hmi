import { ThermostatSwitch } from "./components/ThermostatSwitch";
import { useThermostatState } from "./hooks/useThermostatState";
import "./styles/hmi.css";

export default function App() {
  const {
    tags,
    increaseSetpoint,
    decreaseSetpoint,
    toggleEnabled,
    shutdown,
    resetSystem,
  } = useThermostatState();

  return (
    <div className="hmi-screen">
      <div className="hmi-screen__frame">
        <ThermostatSwitch
          tags={tags}
          onIncrease={increaseSetpoint}
          onDecrease={decreaseSetpoint}
          onShutdown={shutdown}
          onToggleEnabled={toggleEnabled}
        />

        {tags.shutdown && (
          <div className="hmi-screen__reset-bar">
            <span>System is in shutdown state. All cooling operations are halted.</span>
            <button type="button" className="hmi-btn hmi-btn--secondary" onClick={resetSystem}>
              Reset System
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
