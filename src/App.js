import { useState } from 'react'
import './App.css'

import CharacterPreview from './components/CharacterPreview'
import CategorySection from './components/CategorySection'

import { categories } from './data/config'

function App() {
  const [selections, setSelections] =
    useState({
      body: 1,
      eyes: 1,
      hair: 1,
      mouth: 1,
      eyebrows: 1,
      facialHair: 1,
      glasses: 1,
      clothes1: 1,
      clothes2: 1,
      clothes3: 1,
    })

  const handleSelect = (key, value) => {
    setSelections((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const randomize = () => {
    const next = {}

    categories.forEach((cat) => {
      next[cat.key] =
        Math.floor(Math.random() * cat.total) + 1
    })

    setSelections(next)
  }

  return (
    <div className='app'>
      <header>
        <h1>CHARACTER CUSTOMIZATION</h1>
      </header>

      <div className='layout'>
        <div className='left-panel'>
          <CharacterPreview
            selections={selections}
          />

          <button
            className='random-btn'
            onClick={randomize}
          >
            RANDOMIZE!
          </button>
        </div>

        <div className='right-panel'>
          {categories.map((cat) => (
            <CategorySection
              key={cat.key}
              title={cat.title}
              folder={cat.folder}
              total={cat.total}
              selected={selections[cat.key]}
              onSelect={(value) =>
                handleSelect(cat.key, value)
              }
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App