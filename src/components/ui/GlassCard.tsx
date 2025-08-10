import { Box, BoxProps, useColorModeValue } from '@chakra-ui/react';
import React, { forwardRef } from 'react';

interface GlassCardProps extends BoxProps {
  variant?: 'light' | 'dark' | 'colored';
  gradient?: boolean;
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(function GlassCard(
  { children, variant = 'light', gradient = false, ...props },
  ref
) {
  const bgLight = useColorModeValue('rgba(255, 255, 255, 0.8)', 'rgba(255, 255, 255, 0.05)');
  const bgDark = useColorModeValue('rgba(0, 0, 0, 0.05)', 'rgba(0, 0, 0, 0.4)');
  const borderColor = useColorModeValue('rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.1)');

  const variants = {
    light: bgLight,
    dark: bgDark,
    colored: 'rgba(139, 92, 246, 0.1)',
  } as const;

  return (
    <Box
      ref={ref}
      bg={gradient ? 'transparent' : variants[variant]}
      bgGradient={gradient ? 'linear(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1))' : undefined}
      backdropFilter="blur(20px)"
      borderRadius="xl"
      border="1px solid"
      borderColor={borderColor}
      p={6}
      position="relative"
      overflow="hidden"
      transition="all 0.3s ease"
      _hover={{
        transform: 'translateY(-2px)',
        shadow: 'glass',
        borderColor: useColorModeValue('rgba(139, 92, 246, 0.5)', 'rgba(139, 92, 246, 0.3)'),
      }}
      {...props}
    >
      {gradient && (
        <Box
          position="absolute"
          top="-50%"
          right="-50%"
          width="200%"
          height="200%"
          bg="radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)"
          transform="rotate(45deg)"
          pointerEvents="none"
        />
      )}
      {children}
    </Box>
  );
});

export default GlassCard;