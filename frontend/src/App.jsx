import React, { useState } from 'react'

function App() {
  const [analysis, setAnalysis] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    setSelectedFile(file)

    if (file) {
      // Create a local object URL for immediate preview
      const preview = URL.createObjectURL(file)
      setPreviewUrl(preview)
    } else {
      setPreviewUrl(null)
    }
  }

  // Simulate an "analyze" action – just sets dummy data
  const handleAnalyze = () => {
    setAnalysis({
      temperature: 78,
      humidity: 62,
      uv_index: 3
    })
  }

  return (
    <div className="app">
      <h1>NYC Climate Vision (Prototype)</h1>
      
      <div className="container">
        {/* Left Panel */}
        <div className="analysis-panel card">
          <h2>Image Analysis</h2>
          
          {/* File Upload */}
          <div className="file-upload">
            <label>Select an Image:</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>

          {/* Optional Preview */}
          {previewUrl && (
            <div className="preview">
              <p>Preview:</p>
              <img src={previewUrl} alt="Uploaded" />
            </div>
          )}

          {/* Analyze Button (dummy) */}
          <button onClick={handleAnalyze}>
            Analyze
          </button>
        </div>

        {/* Right Panel: Fake Results */}
        <div className="results-panel card">
          <h2>Analysis Results</h2>
          <div className="result-item">
            <span>Temperature:</span>
            <span>{analysis ? `${analysis.temperature}°F` : '--'}</span>
          </div>
          <div className="result-item">
            <span>UV Index:</span>
            <span>{analysis ? analysis.uv_index : '--'}</span>
          </div>
          <div className="result-item">
            <span>Humidity:</span>
            <span>{analysis ? `${analysis.humidity}%` : '--'}</span>
          </div>
        </div>

        {/* Learn More (spans both columns) */}
        <div className="learn-more card">
          <h2>Learn More</h2>
          <div className="learn-cards">
            <div className="subcard">Discussion Forum</div>
            <div className="subcard">Live Whiteboarding</div>
            <div className="subcard">Research Papers</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
