const RAINBOW = ['#e40303', '#ff8c00', '#ffed00', '#008026', '#004dff', '#750787'];

interface RainbowTitleProps {
  text?: string;
  className?: string;
}

export function RainbowTitle({ text = 'Grupo do Bom Dia', className = '' }: RainbowTitleProps) {
  let colorIndex = 0;

  return (
    <h1 className={`rainbow-title ${className}`.trim()} aria-label={text}>
      {text.split('').map((char, index) => {
        if (char === ' ') {
          return <span key={index} className="rainbow-space">&nbsp;</span>;
        }
        const color = RAINBOW[colorIndex % RAINBOW.length];
        colorIndex += 1;
        return (
          <span key={index} style={{ color }}>
            {char}
          </span>
        );
      })}
    </h1>
  );
}
