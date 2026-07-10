import { useState } from "react";
import type { ThermostatTags } from "../types/tags";
import { SETPOINT_MAX, SETPOINT_MIN } from "../types/tags";

interface ThermostatSwitchProps {
  tags: ThermostatTags;
  onIncrease: () => void;
  onDecrease: () => void;
  onShutdown: () => void;
  onToggleEnabled: () => void;
}

function formatTemp(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}°C`;
}

export function ThermostatSwitch({
  tags,
  onIncrease,
  onDecrease,
  onShutdown,
  onToggleEnabled,
}: ThermostatSwitchProps) {
  const [showShutdownConfirm, setShowShutdownConfirm] = useState(false);
  const disabled = tags.shutdown;
  const atMin = tags.setpoint <= SETPOINT_MIN;
  const atMax = tags.setpoint >= SETPOINT_MAX;

  const handleShutdownConfirm = () => {
    onShutdown();
    setShowShutdownConfirm(false);
  };

  return (
    <div className={`thermostat ${disabled ? "thermostat--shutdown" : ""}`}>
      <header className="thermostat__header">
        <div className="thermostat__title-group">
          <span className="thermostat__label">COLD STORAGE ROOM</span>
          <h1 className="thermostat__title">CS-01 Thermostat</h1>
        </div>
        <div className="thermostat__status-row">
          <StatusBadge
            label="System"
            value={tags.shutdown ? "SHUTDOWN" : tags.enabled ? "RUNNING" : "STANDBY"}
            variant={
              tags.shutdown ? "danger" : tags.enabled ? "ok" : "warn"
            }
          />
          <StatusBadge
            label="Compressor"
            value={tags.compressorRunning ? "ON" : "OFF"}
            variant={tags.compressorRunning ? "ok" : "neutral"}
          />
        </div>
      </header>

      <div className="thermostat__display">
        <div className="thermostat__reading">
          <span className="thermostat__reading-label">Actual Temperature</span>
          <span className="thermostat__reading-value thermostat__reading-value--actual">
            {formatTemp(tags.actualTemp)}
          </span>
          <span className="thermostat__tag">CS01_TSTAT_PV</span>
        </div>

        <div className="thermostat__divider" aria-hidden="true" />

        <div className="thermostat__reading">
          <span className="thermostat__reading-label">Setpoint</span>
          <span className="thermostat__reading-value thermostat__reading-value--setpoint">
            {formatTemp(tags.setpoint)}
          </span>
          <span className="thermostat__tag">CS01_TSTAT_SP</span>
        </div>
      </div>

      {(tags.alarmHigh || tags.alarmLow) && !tags.shutdown && (
        <div className="thermostat__alarm" role="alert">
          {tags.alarmHigh && <span>HIGH TEMP ALARM — CS01_ALARM_HI</span>}
          {tags.alarmLow && <span>LOW TEMP ALARM — CS01_ALARM_LO</span>}
        </div>
      )}

      <div className="thermostat__controls">
        <div className="thermostat__temp-controls">
          <button
            type="button"
            className="hmi-btn hmi-btn--temp"
            onClick={onDecrease}
            disabled={disabled || !tags.enabled || atMin}
            aria-label="Decrease setpoint"
          >
            <span className="hmi-btn__icon">−</span>
            <span className="hmi-btn__text">Decrease</span>
            <span className="hmi-btn__tag">CS01_TSTAT_SP_DOWN</span>
          </button>

          <button
            type="button"
            className="hmi-btn hmi-btn--temp"
            onClick={onIncrease}
            disabled={disabled || !tags.enabled || atMax}
            aria-label="Increase setpoint"
          >
            <span className="hmi-btn__icon">+</span>
            <span className="hmi-btn__text">Increase</span>
            <span className="hmi-btn__tag">CS01_TSTAT_SP_UP</span>
          </button>
        </div>

        <button
          type="button"
          className={`hmi-btn hmi-btn--toggle ${tags.enabled ? "hmi-btn--toggle-on" : ""}`}
          onClick={onToggleEnabled}
          disabled={disabled}
          aria-pressed={tags.enabled}
        >
          <span className="hmi-btn__indicator" />
          <span className="hmi-btn__text">
            {tags.enabled ? "Thermostat ON" : "Thermostat OFF"}
          </span>
          <span className="hmi-btn__tag">CS01_TSTAT_EN</span>
        </button>

        <button
          type="button"
          className="hmi-btn hmi-btn--shutdown"
          onClick={() => setShowShutdownConfirm(true)}
          disabled={disabled}
          aria-label="System shutdown"
        >
          <span className="hmi-btn__icon hmi-btn__icon--stop" />
          <span className="hmi-btn__text">Shutdown</span>
          <span className="hmi-btn__tag">CS01_TSTAT_SHUTDOWN</span>
        </button>
      </div>

      <footer className="thermostat__footer">
        <span>Setpoint range: {SETPOINT_MIN}°C to {SETPOINT_MAX}°C</span>
        <span>Step: 0.5°C</span>
      </footer>

      {showShutdownConfirm && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="shutdown-title">
          <div className="modal">
            <h2 id="shutdown-title" className="modal__title">Confirm System Shutdown</h2>
            <p className="modal__body">
              This will stop the compressor and disable temperature control for
              Cold Storage Room CS-01. Manual reset will be required.
            </p>
            <div className="modal__actions">
              <button
                type="button"
                className="hmi-btn hmi-btn--secondary"
                onClick={() => setShowShutdownConfirm(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="hmi-btn hmi-btn--shutdown"
                onClick={handleShutdownConfirm}
              >
                Confirm Shutdown
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({
  label,
  value,
  variant,
}: {
  label: string;
  value: string;
  variant: "ok" | "warn" | "danger" | "neutral";
}) {
  return (
    <div className={`status-badge status-badge--${variant}`}>
      <span className="status-badge__label">{label}</span>
      <span className="status-badge__value">{value}</span>
    </div>
  );
}
