import React from 'react'

export default function DeviceCard({ device, onToggle }) {
  return (
    <div className={`card ${device.status ? 'on' : 'off'}`}>
      <div className="card-header">
        <h3>{device.name}</h3>
        <button className="toggle" onClick={onToggle} aria-pressed={device.status}>
          {device.status ? 'On' : 'Off'}
        </button>
      </div>
      <div className="card-body">
        {device.temp !== null ? <p>Temp: <strong>{device.temp}°F</strong></p> : <p>Live camera</p>}
        <p className="small">ID: {device.id}</p>
      </div>
    </div>
  )
}
