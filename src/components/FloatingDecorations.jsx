export default function FloatingDecorations({ variant = 'default' }) {
  const hearts = variant === 'dense'
    ? [
        { left: '10%', top: '15%' },
        { left: '85%', top: '25%' },
        { left: '5%', top: '60%' },
        { left: '90%', top: '70%' },
        { left: '50%', top: '10%' },
        { left: '30%', top: '85%' },
        { left: '70%', top: '45%' },
      ]
    : [
        { left: '10%', top: '20%' },
        { left: '88%', top: '30%' },
        { left: '5%', top: '75%' },
        { left: '92%', top: '65%' },
      ];

  const stars = variant === 'dense'
    ? [
        { left: '25%', top: '10%' },
        { left: '75%', top: '80%' },
        { left: '60%', top: '15%' },
        { left: '15%', top: '50%' },
      ]
    : [
        { left: '20%', top: '12%' },
        { left: '80%', top: '78%' },
      ];

  return (
    <>
      {hearts.map((pos, i) => (
        <span key={`h${i}`} className="floating-heart" style={pos}>&#9829;</span>
      ))}
      {stars.map((pos, i) => (
        <span key={`s${i}`} className="floating-star" style={pos}>&#10022;</span>
      ))}
      {variant === 'dense' && (
        <>
          <span className="floating-bracket" style={{ left: '3%', top: '30%' }}>&lt;/&gt;</span>
          <span className="floating-bracket" style={{ right: '5%', bottom: '20%' }}>{'{ }'}</span>
        </>
      )}
    </>
  );
}
