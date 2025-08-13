import React, { useMemo, useState } from 'react'
import { generatePalette, randomHex } from './utils/palette.js'
import Swatch from './components/Swatch'
export default function App(){
  const [seed, setSeed] = useState('6366F1')
  const colors = useMemo(()=> generatePalette(seed), [seed])
  return (
    <div className='app-container'>
      <h1 className='app-title'>Palette Generator</h1>
      <div className='seed-form'>
        <div className='seed-input-group'>
          <div className='seed-label'>Seed HEX</div>
          <div className="seed-input-container">
            <input value={seed} onChange={e=> setSeed(e.target.value.replace(/[^0-9a-fA-F]/g,'').slice(0,6))} className='seed-input'/>
            <input type="color" value={'#'+seed} onChange={e=> setSeed(e.target.value.slice(1))} className="color-picker" />
          </div>
        </div>
        <button className='btn' onClick={()=> setSeed(randomHex())}>Random</button>
      </div>
      <div className='palette'>
        {colors.map(c => <Swatch key={c.hex} hex={c.hex} />)}
      </div>
    </div>
  )
}
