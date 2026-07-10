# Cold Storage HMI — Thermostat Switch

Industrial HMI panel for Cold Storage Room **CS-01** with temperature increase/decrease controls and system shutdown.

## Features

- **Actual temperature** display (`CS01_TSTAT_PV`)
- **Setpoint** display and adjustment (`CS01_TSTAT_SP`)
- **Increase / Decrease** buttons — 0.5°C steps, range −25°C to +5°C
- **Thermostat ON/OFF** toggle (`CS01_TSTAT_EN`)
- **Shutdown** button with confirmation dialog (`CS01_TSTAT_SHUTDOWN`)
- Status indicators for system state and compressor
- Temperature alarm banners (high/low)
- Touch-friendly buttons (min 72px height) for panel displays

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## PLC tag mapping

| Tag | Type | Direction | Description |
|-----|------|-----------|-------------|
| `CS01_TSTAT_PV` | REAL | Read | Actual room temperature |
| `CS01_TSTAT_SP` | REAL | Read/Write | Temperature setpoint |
| `CS01_TSTAT_EN` | BOOL | Read/Write | Thermostat enable |
| `CS01_TSTAT_SP_UP` | BOOL | Write (pulse) | Increase setpoint |
| `CS01_TSTAT_SP_DOWN` | BOOL | Write (pulse) | Decrease setpoint |
| `CS01_TSTAT_SHUTDOWN` | BOOL | Write (pulse) | System shutdown |
| `CS01_COMP_RUN` | BOOL | Read | Compressor running |
| `CS01_ALARM_HI` | BOOL | Read | High temperature alarm |
| `CS01_ALARM_LO` | BOOL | Read | Low temperature alarm |

## Project structure

```
src/
├── components/ThermostatSwitch.tsx   # HMI thermostat widget
├── hooks/useThermostatState.ts       # State + simulated PLC logic
├── types/tags.ts                     # Tag definitions and limits
└── styles/hmi.css                    # Industrial panel styling
```

## Integrating with a real PLC

Replace the simulated state in `useThermostatState.ts` with reads/writes to your OPC-UA, Modbus, or MQTT backend. Wire `onIncrease` / `onDecrease` to momentary pulse writes on `CS01_TSTAT_SP_UP` and `CS01_TSTAT_SP_DOWN`.
