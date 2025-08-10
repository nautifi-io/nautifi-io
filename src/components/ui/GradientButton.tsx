import { Button, ButtonProps } from '@chakra-ui/react';
import { keyframes } from '@emotion/react';

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

interface GradientButtonProps extends ButtonProps {
  gradientFrom?: string;
  gradientTo?: string;
  animated?: boolean;
}

export default function GradientButton({ 
  children, 
  gradientFrom = 'brand.400',
  gradientTo = 'accent.blue',
  animated = false,
  ...props 
}: GradientButtonProps) {
  return (
    <Button
      bgGradient={`linear(to-r, ${gradientFrom}, ${gradientTo})`}
      color="white"
      position="relative"
      overflow="hidden"
      _hover={{
        bgGradient: `linear(to-r, ${gradientFrom}, ${gradientTo})`,
        transform: 'translateY(-2px)',
        shadow: 'glow',
        _before: {
          opacity: 1,
        },
      }}
      _active={{
        transform: 'translateY(0)',
      }}
      _before={{
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgGradient: `linear(to-r, transparent, white, transparent)`,
        opacity: animated ? 0.3 : 0,
        animation: animated ? `${shimmer} 3s linear infinite` : undefined,
        backgroundSize: '200% 100%',
        transition: 'opacity 0.3s',
      }}
      {...props}
    >
      {children}
    </Button>
  );
}