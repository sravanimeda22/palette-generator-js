import React from 'react'
export default function Swatch({ hex }) {
  return (
    <div className='swatch'>
      <div style={{ background: '#'+hex }} className='swatch-color' />
      <div className='swatch-info'>
        <span className='swatch-hex'>#{hex}</span>
        <button className='copy-btn' onClick={()=> navigator.clipboard.writeText('#'+hex)}>Copy</button>
      </div>
    </div>
  )
}
