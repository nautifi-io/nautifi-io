import { Text, TextProps } from '@chakra-ui/react';
import { useEffect, useState } from 'react';

interface AnimatedNumberProps extends TextProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export default function AnimatedNumber({ 
  value, 
  duration = 1000, 
  prefix = '', 
  suffix = '', 
  decimals = 2,
  ...props 
}: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const startValue = displayValue;
    const endValue = value;
    const animationDuration = duration;

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / animationDuration, 1);
      
      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      const currentValue = startValue + (endValue - startValue) * easeOutQuart;
      setDisplayValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [value, duration]);

  return (
    <Text {...props}>
      {prefix}{displayValue.toFixed(decimals)}{suffix}
    </Text>
  );
}