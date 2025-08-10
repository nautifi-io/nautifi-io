'use client';

import {
  Box,
  Container,
  VStack,
  Heading,
  Text,
  Grid,
  GridItem,
  HStack,
  Circle,
  Progress,
  Badge,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';
import { FaShieldAlt, FaExclamationTriangle, FaBell, FaLock } from 'react-icons/fa';
import { MotionBox } from '@/lib/motion';

const riskLayers = [
  {
    id: 1,
    title: 'Dynamic Leverage Control',
    subtitle: 'Layer 1: Smart Position Sizing',
    description: 'AI-powered system automatically adjusts leverage based on user address history, protocol risk ratings, and market volatility conditions.',
    icon: FaShieldAlt,
    color: '#00FFC2',
    progress: 95,
    features: [
      'User risk profiling',
      'Protocol safety scoring', 
      'Real-time market analysis',
      'Automatic position limits'
    ]
  },
  {
    id: 2,
    title: 'LTV Threshold Management',
    subtitle: 'Layer 2: Automated De-leveraging',
    description: 'Continuous monitoring of Loan-to-Value ratios with automatic leverage reduction when approaching dangerous thresholds.',
    icon: FaExclamationTriangle,
    color: '#8E8EFF',
    progress: 88,
    features: [
      'Real-time LTV tracking',
      'Progressive deleveraging',
      'Slippage protection',
      'Gas optimization'
    ]
  },
  {
    id: 3,
    title: 'Emergency Liquidation Protection',
    subtitle: 'Layer 3: Crisis Management',
    description: 'Final safety net with instant position closure, flash loan unwinding, and emergency fund compensation for extreme market events.',
    icon: FaBell,
    color: '#22D3EE',
    progress: 92,
    features: [
      'Flash loan unwinding',
      'Emergency position closure',
      'MEV protection',
      'Insurance pool backup'
    ]
  },
  {
    id: 4,
    title: 'Insurance Pool Reserve',
    subtitle: 'Optional: Black Swan Coverage',
    description: 'Community-funded insurance mechanism that provides compensation for losses during extreme market conditions or protocol failures.',
    icon: FaLock,
    color: '#FF6B6B',
    progress: 75,
    features: [
      'Community funding',
      'Protocol failure coverage',
      'Yield-based contributions',
      'Democratic governance'
    ]
  }
];

export default function RiskControlSection() {
  // Move useColorModeValue calls to top level
  const descriptionColor = useColorModeValue('gray.600', 'gray.300');
  const headingColor = useColorModeValue('gray.900', 'white');
  const textColor = useColorModeValue('gray.700', 'gray.300');
  const labelColor = useColorModeValue('gray.600', 'gray.400');
  const stepTextColor = useColorModeValue('gray.700', 'gray.300');

  return (
    <Box id="risk-control" py={{ base: 16, md: 24 }} position="relative" overflow="hidden">
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg="radial-gradient(circle at 25% 25%, rgba(0, 255, 194, 0.06) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255, 107, 107, 0.06) 0%, transparent 50%)"
        zIndex={0}
      />
      
      <Container maxW="7xl" position="relative" zIndex={1}>
        <MotionBox
          textAlign="center"
          mb={{ base: 12, md: 16 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Heading
            as="h2"
            size={{ base: 'xl', md: '2xl' }}
            mb={4}
            className="gradient-text"
          >
            🛡️ Multi-Layer Risk Control
          </Heading>
          <Text
            fontSize={{ base: 'lg', md: 'xl' }}
            color={descriptionColor}
            maxW="700px"
            mx="auto"
            lineHeight="1.6"
          >
            Our comprehensive risk management system protects your capital through multiple 
            defensive layers and automated safety mechanisms
          </Text>
        </MotionBox>

        <Grid templateColumns={{ base: '1fr', lg: 'repeat(2, 1fr)' }} gap={8} mb={16}>
          {riskLayers.map((layer, index) => (
            <MotionBox
              key={layer.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ y: -5 }}
            >
              <Box
                className="glass-effect"
                p={{ base: 6, md: 8 }}
                h="full"
                borderRadius="2xl"
                position="relative"
                border="2px solid"
                borderColor={layer.color}
                bg={`linear-gradient(135deg, ${layer.color}08, transparent)`}
                _hover={{
                  borderColor: layer.color,
                  boxShadow: `0 20px 40px ${layer.color}20`,
                }}
                transition="all 0.3s ease"
              >
                <VStack spacing={6} align="start" h="full">
                  <HStack spacing={4}>
                    <Circle
                      size="60px"
                      bg={`${layer.color}20`}
                      border="2px solid"
                      borderColor={layer.color}
                      className="glow-animation"
                    >
                      <Icon as={layer.icon} boxSize={6} color={layer.color} />
                    </Circle>
                    
                    <VStack align="start" spacing={1} flex="1">
                      <Badge
                        colorScheme="purple"
                        variant="solid"
                        size="sm"
                        px={3}
                        py={1}
                        borderRadius="full"
                      >
                        {layer.subtitle}
                      </Badge>
                      <Heading size="md" color={headingColor}>
                        {layer.title}
                      </Heading>
                    </VStack>
                  </HStack>

                  <Text
                    color={textColor}
                    lineHeight="1.6"
                    fontSize={{ base: 'sm', md: 'md' }}
                  >
                    {layer.description}
                  </Text>

                  <Box w="full">
                    <HStack justify="space-between" mb={3}>
                      <Text fontSize="sm" color={labelColor} fontWeight="semibold">
                        System Effectiveness
                      </Text>
                      <Text fontSize="sm" color={layer.color} fontWeight="bold">
                        {layer.progress}%
                      </Text>
                    </HStack>
                    
                    <Progress
                      value={layer.progress}
                      size="md"
                      colorScheme="green"
                      borderRadius="full"
                      bg="gray.700"
                      sx={{
                        '& > div': {
                          bg: `linear-gradient(90deg, ${layer.color}, ${layer.color}AA)`,
                        }
                      }}
                    />
                  </Box>

                  <Box w="full">
                    <Text fontSize="sm" color={labelColor} mb={3} fontWeight="semibold">
                      🔧 Key Capabilities
                    </Text>
                    <Grid templateColumns="1fr 1fr" gap={2}>
                      {layer.features.map((feature, idx) => (
                        <HStack key={idx} spacing={2}>
                          <Box w={1} h={1} bg={layer.color} borderRadius="full" />
                          <Text fontSize="xs" color={textColor}>{feature}</Text>
                        </HStack>
                      ))}
                    </Grid>
                  </Box>
                </VStack>
              </Box>
            </MotionBox>
          ))}
        </Grid>

        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Box
            className="glass-effect"
            p={{ base: 8, md: 12 }}
            borderRadius="3xl"
            textAlign="center"
            bg="linear-gradient(135deg, rgba(0, 255, 194, 0.08), rgba(142, 142, 255, 0.08))"
            border="2px solid"
            borderColor="neon.green"
          >
            <VStack spacing={6}>
              <Heading size="lg" className="gradient-text">
                🎯 Risk Control Timeline
              </Heading>
              
              <Text color="gray.300" maxW="600px" mx="auto" lineHeight="1.6">
                Our risk system operates in milliseconds, continuously monitoring and adjusting 
                your positions to maintain optimal safety margins while maximizing yield potential.
              </Text>

              <Grid templateColumns={{ base: '1fr', md: 'repeat(4, 1fr)' }} gap={6} w="full" mt={8}>
                {[
                  { time: '<100ms', action: 'Risk Assessment', color: '#00FFC2' },
                  { time: '<500ms', action: 'Position Adjustment', color: '#8E8EFF' },
                  { time: '<1s', action: 'Alert Generation', color: '#22D3EE' },
                  { time: '<5s', action: 'Emergency Response', color: '#FF6B6B' },
                ].map((step, index) => (
                  <VStack key={index} spacing={3}>
                    <Circle size="50px" bg={`${step.color}20`} border="1px solid" borderColor={step.color}>
                      <Text
                        fontSize="xs"
                        fontWeight="bold"
                        color={step.color}
                        maxW="38px"
                        textAlign="center"
                        lineHeight="1"
                        whiteSpace="normal"
                        wordBreak="break-word"
                        px={1}
                      >
                        {step.time}
                      </Text>
                    </Circle>
                    <Text fontSize="sm" color={stepTextColor} textAlign="center" fontWeight="semibold">
                      {step.action}
                    </Text>
                  </VStack>
                ))}
              </Grid>
            </VStack>
          </Box>
        </MotionBox>
      </Container>
    </Box>
  );
}