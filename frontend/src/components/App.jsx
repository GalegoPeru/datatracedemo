import React, { useState } from 'react'

export default function App() {
  const [file, setFile] = useState(null)
  const [analysis, setAnalysis] = useState('linaje')
  const [msg, setMsg] = useState('')

  const send = async () => {
    if (!file) { setMsg('Selecciona un archivo .sql'); return }
    const fd = new FormData()
    fd.append('file', file)
    fd.append('analysis_type', analysis)
    const res = await fetch('/api/upload-sql', { method: 'POST', body: fd })
    const data = await res.json()
    setMsg(JSON.stringify(data))
  }

  return (
    <div style={{padding: '2rem', fontFamily: 'sans-serif'}}>
      <h2>Datatrace - React + FastAPI</h2>
      <div style={{margin: '1rem 0'}}>
        <input type="file" accept=".sql" onChange={e => setFile(e.target.files[0])} />
      </div>
      <div style={{margin: '1rem 0'}}>
        <select value={analysis} onChange={e => setAnalysis(e.target.value)}>
          <option value="linaje">Linaje</option>
          <option value="validacion">Validación</option>
          <option value="mapping">Mapping</option>
          <option value="full">Full</option>
        </select>
      </div>
      <button onClick={send}>Enviar</button>
      <pre style={{marginTop:'1rem', background:'#f6f8fa', padding:'1rem'}}>{msg}</pre>
    </div>
  )
}
