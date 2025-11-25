import React, { useEffect, useState } from 'react'
import DeviceCard from './components/DeviceCard'
import devicesData from './data/devices.json'

export default function App() {
  const [devices, setDevices] = useState(() => {
    // load from localStorage or fallback to static data
    const saved = localStorage.getItem('vh_devices')
    return saved ? JSON.parse(saved) : devicesData
  })
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem('vh_devices', JSON.stringify(devices))
  }, [devices])

  const toggleDevice = (id) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, status: !d.status } : d))
  }

  const filtered = devices.filter(d => d.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="app">
      <header className="topbar">
        <h1>Smart Home Dashboard</h1>
        <p className="sub">Responsive demo • Built by Vaishnavi</p>
      </header>

      <section className="controls">
        <input
          aria-label="Search devices"
          placeholder="Search devices..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <main>
        <div className="grid">
          {filtered.map(device => (
            <DeviceCard key={device.id} device={device} onToggle={() => toggleDevice(device.id)} />
          ))}
          {filtered.length === 0 && <p className="empty">No devices found.</p>}
        </div>
      </main>

      <footer className="footer">
        <small>Demo • React • Local storage • Netlify</small>
      </footer>
    </div>
  )
}
