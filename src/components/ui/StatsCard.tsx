import { Box, Stat, StatLabel, StatNumber, StatHelpText, StatArrow, Icon, HStack, useColorModeValue } from '@chakra-ui/react';
import GlassCard from './GlassCard';
import AnimatedNumber from './AnimatedNumber';
import { MotionBox } from '@/lib/motion';

interface StatsCardProps {
  label: string;
  value: number;
  change?: number;
  changeLabel?: string;
  icon?: any;
  prefix?: string;
  suffix?: string;
  colorScheme?: string;
  decimals?: number;
}

export default function StatsCard({
  label,
  value,
  change,
  changeLabel,
  icon,
  prefix = '',
  suffix = '',
  colorScheme = 'brand',
  decimals = 2,
}: StatsCardProps) {
  const isPositive = change ? change >= 0 : true;
  const iconBg = useColorModeValue(`${colorScheme}.50`, `${colorScheme}.900`);
  const iconColor = useColorModeValue(`${colorScheme}.500`, `${colorScheme}.300`);
  
  return (
    <MotionBox
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
    >
      <GlassCard
        p={6}
        h="full"
        position="relative"
        overflow="hidden"
      >
        <HStack justify="space-between" align="flex-start" mb={4}>
          <Stat>
            <StatLabel fontSize="sm" fontWeight="medium" color={useColorModeValue('gray.600', 'gray.400')}>
              {label}
            </StatLabel>
            <StatNumber fontSize="3xl" fontWeight="bold">
              <AnimatedNumber
                value={value}
                prefix={prefix}
                suffix={suffix}
                decimals={decimals}
              />
            </StatNumber>
            {change !== undefined && (
              <StatHelpText mb={0}>
                <StatArrow type={isPositive ? 'increase' : 'decrease'} />
                {Math.abs(change)}% {changeLabel}
              </StatHelpText>
            )}
          </Stat>
          {icon && (
            <Box
              p={3}
              bg={iconBg}
              borderRadius="xl"
              position="relative"
            >
              <Icon as={icon} boxSize={6} color={iconColor} />
            </Box>
          )}
        </HStack>
        
        {/* Background decoration */}
        <Box
          position="absolute"
          top="-50%"
          right="-30%"
          w="150%"
          h="150%"
          bg={`${colorScheme}.500`}
          opacity={0.03}
          borderRadius="full"
          pointerEvents="none"
        />
      </GlassCard>
    </MotionBox>
  );
}