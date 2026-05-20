import OptionCard from './OptionCard'

export default function CategorySection({
  title,
  folder,
  total,
  selected,
  onSelect,
}) {
  const items = Array.from(
    { length: total },
    (_, i) => i + 1
  )

  return (
    <div className='category-section'>
      <h2>{title}</h2>

      <div className='options-grid'>
        {items.map((item) => {
          const image = `${folder}/${item}.png`

          return (
            <OptionCard
              key={item}
              image={image}
              active={selected === item}
              onClick={() => onSelect(item)}
            />
          )
        })}
      </div>
    </div>
  )
}