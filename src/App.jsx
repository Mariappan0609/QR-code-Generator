import React from 'react'
import { useState } from 'react'
import './App.css'

const App = () => {
  const [data, setData] = useState('')
  const [imgSize, setImgSize] = useState('')
  const[img, setimg] = useState('')
  const[loading, setloading] = useState(false)

  async function generateQRCode() {
    setloading(true);
    try{
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${imgSize}&data=${encodeURIComponent(data)}`;
    setimg(url);
    }
    catch(error){
      console.error("Failed loading image" ,error);
    }
    finally{
      setloading(false);
    }
  };

  function downloadQRCode () {
    fetch(img).then((response) => response.blob())
    .then((blob) => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "QR code.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link) ;
    }).catch((error) => {
      console.error("Downloading QR code was error" ,error);
    });

  }
  return (
    <div className='app'><div className="container">
      <h1>QR Code Generator</h1>
     {loading && <p>Please wait...</p>}
      {img && <img src={img} alt="QR Code Loading" />}
      <label htmlFor="data">Enter data for QR code:</label>
      <input type="text" id="data" placeholder="Enter text or URL" value={data} onChange={(e) => setData(e.target.value)} />
      <label htmlFor="img-size">Image Size:</label>
      <input type='number' id="img-size" placeholder="e.g., 150" value={imgSize} onChange={(e) => setImgSize(e.target.value)} />
      <div className="buttons">
        <button className='btn-1' onClick={generateQRCode}>Generate QR Code</button>
        <button className='btn-2' onClick={()=>{downloadQRCode()}}>Download QR Code</button>
      </div>
    </div></div>
  )
}

export default App