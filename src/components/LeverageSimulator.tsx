'use client';

import { 
  Box, 
  Container, 
  Heading, 
  Text, 
  VStack, 
  HStack, 
  Slider, 
  SliderTrack, 
  SliderFilledTrack, 
  SliderThumb, 
  SliderMark,
  Grid,
  GridItem,
  Badge,
  useColorModeValue,
  Tooltip,
  Icon,
  Divider
} from '@chakra-ui/react';
import { useState } from 'react';
import { FiDollarSign, FiTrendingUp, FiPercent, FiAlertTriangle } from 'react-icons/fi';
import GlassCard from './ui/GlassCard';
import AnimatedNumber from './ui/AnimatedNumber';
import { MotionBox } from '@/lib/motion';

export default function LeverageSimulator() {
  const [leverage, setLeverage] = useState(3);
  const [principal, setPrincipal] = useState(10000);
  const [apy, setApy] = useState(15);

  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const textColor = useColorModeValue('gray.600', 'gray.400');
  const sliderColor = useColorModeValue('brand.500', 'brand.400');
  const dangerColor = useColorModeValue('red.500', 'red.400');
  const warningColor = useColorModeValue('orange.500', 'orange.400');
  const greenColor = useColorModeValue('green.500', 'green.400');

  const totalPosition = principal * leverage;
  const borrowAmount = totalPosition - principal;
  const yearlyReturn = (totalPosition * apy) / 100;
  const liquidationPrice = leverage > 1 ? 100 - (100 / leverage) * 0.85 : 0;
  
  const getRiskLevel = (lev: number) => {
    if (lev <= 2) return { label: 'Low Risk', color: 'green' };
    if (lev <= 5) return { label: 'Medium Risk', color: 'yellow' };
    if (lev <= 8) return { label: 'High Risk', color: 'orange' };
    return { label: 'Very High Risk', color: 'red' };
  };

  const riskLevel = getRiskLevel(leverage);

  return (
    <Box py={20} bg={bgColor} position="relative" overflow="hidden">
      {/* Background decoration */}
      <Box
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        w="80%"
        h="80%"
        bgGradient="radial(circle, brand.500 0%, transparent 70%)"
        opacity={0.05}
        filter="blur(100px)"
        pointerEvents="none"
      />

      <Container maxW="6xl">
        <VStack spacing={12}>
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            textAlign="center"
            maxW="3xl"
            mx="auto"
          >
            <Heading 
              size="2xl" 
              mb={4}
              bgGradient="linear(to-r, brand.500, accent.blue)"
              bgClip="text"
            >
              Leverage Simulator
            </Heading>
            <Text fontSize="lg" color={textColor}>
              Visualize your potential returns and risks with different leverage levels
            </Text>
          </MotionBox>

          <MotionBox
            as={GlassCard}
            variant="light" 
            p={8} 
            w="full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={8}>
              <GridItem>
                <VStack spacing={8} align="stretch">
                  <Box>
                    <HStack justify="space-between" mb={4}>
                      <Text fontWeight="semibold" fontSize="lg">Leverage</Text>
                      <HStack>
                        <Text fontSize="2xl" fontWeight="bold" color={sliderColor}>
                          {leverage}x
                        </Text>
                        <Badge 
                          colorScheme={riskLevel.color} 
                          px={3} 
                          py={1} 
                          borderRadius="full"
                        >
                          {riskLevel.label}
                        </Badge>
                      </HStack>
                    </HStack>
                    <Slider 
                      value={leverage} 
                      onChange={setLeverage}
                      min={1}
                      max={10}
                      step={0.5}
                    >
                      <SliderMark value={1} mt={2} fontSize="sm">1x</SliderMark>
                      <SliderMark value={5} mt={2} ml={-2} fontSize="sm">5x</SliderMark>
                      <SliderMark value={10} mt={2} ml={-4} fontSize="sm">10x</SliderMark>
                      <SliderTrack bg={useColorModeValue('gray.200', 'gray.700')}>
                        <SliderFilledTrack 
                          bgGradient="linear(to-r, brand.400, accent.blue)"
                        />
                      </SliderTrack>
                      <Tooltip 
                        hasArrow 
                        bg={sliderColor} 
                        color="white" 
                        placement="top"
                        isOpen
                        label={`${leverage}x`}
                      >
                        <SliderThumb 
                          boxSize={6} 
                          bg={sliderColor}
                          _focus={{ boxShadow: 'glow' }}
                        />
                      </Tooltip>
                    </Slider>
                  </Box>

                  <Box>
                    <HStack justify="space-between" mb={4}>
                      <Text fontWeight="semibold" fontSize="lg">Principal Amount</Text>
                      <Text fontSize="xl" fontWeight="bold">
                        ${principal.toLocaleString()}
                      </Text>
                    </HStack>
                    <Slider 
                      value={principal} 
                      onChange={setPrincipal}
                      min={1000}
                      max={100000}
                      step={1000}
                    >
                      <SliderTrack bg={useColorModeValue('gray.200', 'gray.700')}>
                        <SliderFilledTrack bg={sliderColor} />
                      </SliderTrack>
                      <SliderThumb 
                        boxSize={5} 
                        bg={sliderColor}
                        _focus={{ boxShadow: 'glow-sm' }}
                      />
                    </Slider>
                  </Box>

                  <Box>
                    <HStack justify="space-between" mb={4}>
                      <Text fontWeight="semibold" fontSize="lg">Expected APY</Text>
                      <Text fontSize="xl" fontWeight="bold" color={greenColor}>
                        {apy}%
                      </Text>
                    </HStack>
                    <Slider 
                      value={apy} 
                      onChange={setApy}
                      min={5}
                      max={50}
                      step={1}
                    >
                      <SliderTrack bg={useColorModeValue('gray.200', 'gray.700')}>
                        <SliderFilledTrack bg="green.400" />
                      </SliderTrack>
                      <SliderThumb 
                        boxSize={5} 
                        bg="green.400"
                        _focus={{ boxShadow: '0 0 0 3px rgba(72, 187, 120, 0.6)' }}
                      />
                    </Slider>
                  </Box>
                </VStack>
              </GridItem>

              <GridItem>
                <VStack spacing={4} align="stretch">
                  <GlassCard variant="colored" p={6}>
                    <VStack spacing={4} align="stretch">
                      <HStack justify="space-between">
                        <HStack>
                          <Icon as={FiDollarSign} color="brand.400" />
                          <Text fontWeight="medium">Total Position</Text>
                        </HStack>
                        <AnimatedNumber
                          value={totalPosition}
                          prefix="$"
                          decimals={0}
                          fontSize="xl"
                          fontWeight="bold"
                        />
                      </HStack>
                      
                      <HStack justify="space-between">
                        <HStack>
                          <Icon as={FiTrendingUp} color="blue.400" />
                          <Text fontWeight="medium">Borrowed Amount</Text>
                        </HStack>
                        <AnimatedNumber
                          value={borrowAmount}
                          prefix="$"
                          decimals={0}
                          fontSize="xl"
                          fontWeight="bold"
                          color="blue.400"
                        />
                      </HStack>

                      <Divider />

                      <HStack justify="space-between">
                        <HStack>
                          <Icon as={FiPercent} color="green.400" />
                          <Text fontWeight="medium">Yearly Return</Text>
                        </HStack>
                        <AnimatedNumber
                          value={yearlyReturn}
                          prefix="$"
                          decimals={0}
                          fontSize="xl"
                          fontWeight="bold"
                          color="green.400"
                        />
                      </HStack>

                      {leverage > 1 && (
                        <HStack justify="space-between">
                          <HStack>
                            <Icon as={FiAlertTriangle} color={liquidationPrice > 30 ? dangerColor : warningColor} />
                            <Text fontWeight="medium">Liquidation at</Text>
                          </HStack>
                          <Text 
                            fontSize="xl" 
                            fontWeight="bold"
                            color={liquidationPrice > 30 ? dangerColor : warningColor}
                          >
                            -{liquidationPrice.toFixed(1)}%
                          </Text>
                        </HStack>
                      )}
                    </VStack>
                  </GlassCard>

                  <GlassCard p={6}>
                    <VStack spacing={3} align="start">
                      <Text fontWeight="semibold" fontSize="lg">Risk Analysis</Text>
                      <Text fontSize="sm" color={textColor}>
                        {leverage <= 2 && "Conservative leverage with minimal liquidation risk. Suitable for beginners."}
                        {leverage > 2 && leverage <= 5 && "Moderate leverage with balanced risk-reward. Monitor market conditions."}
                        {leverage > 5 && leverage <= 8 && "High leverage requires active management and stop-loss strategies."}
                        {leverage > 8 && "Very high risk of liquidation. Only for experienced traders with risk management."}
                      </Text>
                      <HStack spacing={2} flexWrap="wrap">
                        <Badge colorScheme={leverage <= 3 ? 'green' : 'gray'}>
                          Safe for Beginners
                        </Badge>
                        <Badge colorScheme={leverage > 3 && leverage <= 6 ? 'yellow' : 'gray'}>
                          Active Management
                        </Badge>
                        <Badge colorScheme={leverage > 6 ? 'red' : 'gray'}>
                          Expert Only
                        </Badge>
                      </HStack>
                    </VStack>
                  </GlassCard>
                </VStack>
              </GridItem>
            </Grid>
          </MotionBox>
        </VStack>
      </Container>
    </Box>
  );
}