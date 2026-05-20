export default function OptionCard({
  image,
  active,
  onClick,
}) {
  return (
    <button
      className={`option-card ${active ? 'active' : ''}`}
      onClick={onClick}
    >
      <img src={image} alt='' />
    </button>
  )
}