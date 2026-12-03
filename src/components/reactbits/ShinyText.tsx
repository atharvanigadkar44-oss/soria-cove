import { CSSProperties } from 'react';
import './ShinyText.css';

export interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  color?: string;
  shineColor?: string;
  className?: string;
}

const ShinyText = ({
  text,
  disabled = false,
  speed = 4.5,
  color = '#C5A477',
  shineColor = '#FFF8EC',
  className = ''
}: ShinyTextProps) => {
  return (
    <span
      data-testid="reactbits-shiny-text"
      className={`shiny-text ${disabled ? 'disabled' : ''} ${className}`.trim()}
      style={
        {
          '--shine-duration': `${speed}s`,
          backgroundImage: `linear-gradient(120deg, ${color} 0%, ${color} 40%, ${shineColor} 50%, ${color} 60%, ${color} 100%)`
        } as CSSProperties
      }
    >
      {text}
    </span>
  );
};

export default ShinyText;
