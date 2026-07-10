import { useCallback, useEffect, useState } from "react";
import type { ThermostatTags } from "../types/tags";
import {
  SETPOINT_MAX,
  SETPOINT_MIN,
  SETPOINT_STEP,
} from "../types/tags";

const INITIAL_STATE: ThermostatTags = {
  actualTemp: -18.2,
  setpoint: -18.0,
  enabled: true,
  shutdown: false,
  compressorRunning: true,
  alarmHigh: false,
  alarmLow: false,
};

export function useThermostatState() {
  const [tags, setTags] = useState<ThermostatTags>(INITIAL_STATE);

  useEffect(() => {
    if (tags.shutdown || !tags.enabled) return;

    const interval = setInterval(() => {
      setTags((prev) => {
        if (prev.shutdown || !prev.enabled) return prev;

        const diff = prev.setpoint - prev.actualTemp;
        const drift = Math.sign(diff) * Math.min(Math.abs(diff), 0.08);
        const actualTemp = Math.round((prev.actualTemp + drift) * 10) / 10;
        const compressorRunning = Math.abs(diff) > 0.3;

        return {
          ...prev,
          actualTemp,
          compressorRunning,
          alarmHigh: actualTemp > prev.setpoint + 3,
          alarmLow: actualTemp < prev.setpoint - 5,
        };
      });
    }, 500);

    return () => clearInterval(interval);
  }, [tags.shutdown, tags.enabled]);

  const increaseSetpoint = useCallback(() => {
    setTags((prev) => {
      if (prev.shutdown) return prev;
      const next = Math.min(
        SETPOINT_MAX,
        Math.round((prev.setpoint + SETPOINT_STEP) * 10) / 10
      );
      return { ...prev, setpoint: next };
    });
  }, []);

  const decreaseSetpoint = useCallback(() => {
    setTags((prev) => {
      if (prev.shutdown) return prev;
      const next = Math.max(
        SETPOINT_MIN,
        Math.round((prev.setpoint - SETPOINT_STEP) * 10) / 10
      );
      return { ...prev, setpoint: next };
    });
  }, []);

  const toggleEnabled = useCallback(() => {
    setTags((prev) => {
      if (prev.shutdown) return prev;
      return {
        ...prev,
        enabled: !prev.enabled,
        compressorRunning: !prev.enabled ? false : prev.compressorRunning,
      };
    });
  }, []);

  const shutdown = useCallback(() => {
    setTags((prev) => ({
      ...prev,
      shutdown: true,
      enabled: false,
      compressorRunning: false,
    }));
  }, []);

  const resetSystem = useCallback(() => {
    setTags(INITIAL_STATE);
  }, []);

  return {
    tags,
    increaseSetpoint,
    decreaseSetpoint,
    toggleEnabled,
    shutdown,
    resetSystem,
  };
}
