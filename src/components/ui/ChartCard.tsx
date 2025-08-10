import { Box, Flex, HStack, Text, Button, ButtonGroup, useColorModeValue } from '@chakra-ui/react';
import { ReactNode } from 'react';
import GlassCard from './GlassCard';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  timeframes?: string[];
  activeTimeframe?: string;
  onTimeframeChange?: (timeframe: string) => void;
  rightElement?: ReactNode;
}

export default function ChartCard({
  title,
  subtitle,
  children,
  timeframes = ['1D', '7D', '1M', '3M', '1Y'],
  activeTimeframe = '7D',
  onTimeframeChange,
  rightElement,
}: ChartCardProps) {
  const buttonBg = useColorModeValue('gray.100', 'whiteAlpha.200');
  const activeButtonBg = useColorModeValue('brand.500', 'brand.400');
  const textColor = useColorModeValue('gray.600', 'gray.200');

  return (
    <GlassCard p={0} overflow="hidden">
      <Flex
        p={6}
        pb={4}
        justify="space-between"
        align="center"
        flexWrap="wrap"
        gap={4}
      >
        <Box>
          <Text fontSize="lg" fontWeight="semibold">
            {title}
          </Text>
          {subtitle && (
            <Text fontSize="sm" color={textColor}>
              {subtitle}
            </Text>
          )}
        </Box>
        
        {rightElement || (
          <ButtonGroup size="sm" spacing={0} variant="ghost">
            {timeframes.map((tf) => (
              <Button
                key={tf}
                onClick={() => onTimeframeChange?.(tf)}
                bg={tf === activeTimeframe ? activeButtonBg : 'transparent'}
                color={tf === activeTimeframe ? 'white' : textColor}
                _hover={{
                  bg: tf === activeTimeframe ? activeButtonBg : buttonBg,
                }}
                borderRadius="md"
                fontWeight="medium"
                transition="all 0.2s"
              >
                {tf}
              </Button>
            ))}
          </ButtonGroup>
        )}
      </Flex>
      
      <Box px={2} pb={6}>
        {children}
      </Box>
    </GlassCard>
  );
}