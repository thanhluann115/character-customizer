export default function CharacterPreview({
  selections,
}) {
  const layers = [
    `/assets/character/body/${selections.body}.png`,

    `/assets/character/clothes/layer_1/${selections.clothes1}.png`,

    `/assets/character/clothes/layer_2/${selections.clothes2}.png`,

    `/assets/character/clothes/layer_3/${selections.clothes3}.png`,

    `/assets/character/eyes/${selections.eyes}.png`,

    `/assets/character/eyebrows/${selections.eyebrows}.png`,

    `/assets/character/mouths/${selections.mouth}.png`,

    `/assets/character/facial_hair/${selections.facialHair}.png`,

    `/assets/character/hair/${selections.hair}.png`,

    `/assets/character/accessories/glasses/${selections.glasses}.png`,
  ]

  return (
    <div className='preview-wrapper'>
      <div className='preview-box'>
        {layers.map((layer, index) => (
          <img
            key={index}
            src={layer}
            alt=''
            className='character-layer'
          />
        ))}
      </div>
    </div>
  )
}