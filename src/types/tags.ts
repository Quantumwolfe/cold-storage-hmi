export interface ThermostatTags {
  /** CS01_TSTAT_PV — actual room temperature */
  actualTemp: number;
  /** CS01_TSTAT_SP — temperature setpoint */
  setpoint: number;
  /** CS01_TSTAT_EN — thermostat enabled */
  enabled: boolean;
  /** CS01_TSTAT_SHUTDOWN — system shutdown active */
  shutdown: boolean;
  /** CS01_COMP_RUN — compressor running */
  compressorRunning: boolean;
  /** CS01_ALARM_HI — high temperature alarm */
  alarmHigh: boolean;
  /** CS01_ALARM_LO — low temperature alarm */
  alarmLow: boolean;
}

export const SETPOINT_MIN = -25;
export const SETPOINT_MAX = 5;
export const SETPOINT_STEP = 0.5;
