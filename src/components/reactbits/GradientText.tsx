import { CSSProperties, ReactNode } from 'react';
import './GradientText.css';

export interface GradientTextProps {
  children: ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
}

const GradientText = ({
  children,
  className = '',
  colors = ['#C5A477', '#F3EFE7', '#A4C3B2', '#C5A477'],
  animationSpeed = 8
}: GradientTextProps) => {
  const gradientStyle = {
    backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})`,
    '--gradient-speed': `${animationSpeed}s`
  } as CSSProperties;

  return (
    <span data-testid="reactbits-gradient-text" className={`animated-gradient-text ${className}`}>
      <span className="gradient-text-content" style={gradientStyle}>
        {children}
      </span>
    </span>
  );
};

export default GradientText;
