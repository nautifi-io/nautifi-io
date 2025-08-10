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
  Icon,
  Button,
  Divider,
  useColorModeValue,
} from '@chakra-ui/react';
import { FaPlay, FaCogs, FaChartLine, FaShieldAlt, FaWallet } from 'react-icons/fa';
import { FaRotateRight } from 'react-icons/fa6';
import { MotionBox } from '@/lib/motion';

const steps = [
  {
    id: 1,
    title: 'Connect & Deposit',
    icon: FaWallet,
    description: 'Connect your Sui wallet and deposit stablecoins (USDC, WAL, BUCK) to get started',
    details: [
      'Non-custodial smart contract integration',
      'Support for major Sui stablecoins',
      'Minimum deposit: 100 tokens'
    ],
    color: '#00B8A3'
  },
  {
    id: 2,
    title: 'Smart Analysis',
    icon: FaCogs,
    description: 'Our AI analyzes market conditions, protocol rates, and your risk profile',
    details: [
      'Real-time protocol rate comparison',
      'Risk assessment based on volatility',
      'Optimal leverage calculation'
    ],
    color: '#6B6BD9'
  },
  {
    id: 3,
    title: 'Automated Looping',
    icon: FaRotateRight,
    description: 'System executes optimal loop strategy across selected lending protocols',
    details: [
      'Flash loan utilization for efficiency',
      'Multi-protocol yield optimization',
      'Gas cost minimization'
    ],
    color: '#1A9BB8'
  },
  {
    id: 4,
    title: 'Continuous Monitoring',
    icon: FaShieldAlt,
    description: 'Real-time risk monitoring with automatic position adjustments',
    details: [
      '24/7 health factor monitoring',
      'Automatic deleveraging triggers',
      'Liquidation protection systems'
    ],
    color: '#D64545'
  },
  {
    id: 5,
    title: 'Yield Generation',
    icon: FaChartLine,
    description: 'Earn enhanced yields while maintaining safety through smart leverage',
    details: [
      'Up to 5x leverage multiplier',
      'Compound interest optimization',
      'Real-time yield tracking'
    ],
    color: '#D97706'
  }
];

export default function HowItWorksSection() {
  // Move useColorModeValue calls to top level
  const descriptionColor = useColorModeValue('gray.600', 'gray.300');
  const headingColor = useColorModeValue('gray.900', 'white');
  const textColor = useColorModeValue('gray.700', 'gray.300');
  const detailColor = useColorModeValue('gray.600', 'gray.400');

  return (
    <Box id="how-it-works" py={{ base: 16, md: 24 }} position="relative" overflow="hidden">
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg="radial-gradient(circle at 40% 30%, rgba(142, 142, 255, 0.06) 0%, transparent 50%), radial-gradient(circle at 60% 70%, rgba(34, 211, 238, 0.06) 0%, transparent 50%)"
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
            ⚡ How NautiFi Works
          </Heading>
          <Text
            fontSize={{ base: 'lg', md: 'xl' }}
            color={descriptionColor}
            maxW="700px"
            mx="auto"
            lineHeight="1.6"
          >
            Discover the step-by-step process of how our intelligent system 
            maximizes your DeFi yields through automated leverage strategies
          </Text>
        </MotionBox>

        <VStack spacing={12} align="stretch">
          {steps.map((step, index) => (
            <MotionBox
              key={step.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              <Grid
                templateColumns={{ base: '1fr', md: index % 2 === 0 ? '1fr 2fr' : '2fr 1fr' }}
                gap={8}
                alignItems="center"
              >
                {index % 2 === 0 ? (
                  <>
                    <GridItem>
                      <VStack spacing={4}>
                        <MotionBox
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Circle
                            size="120px"
                            bg={`${step.color}20`}
                            border="3px solid"
                            borderColor={step.color}
                            className="glow-animation"
                          >
                            <Icon as={step.icon} boxSize={12} color={step.color} />
                          </Circle>
                        </MotionBox>
                        
                        <Box
                          bg={`${step.color}10`}
                          px={4}
                          py={2}
                          borderRadius="full"
                          border="1px solid"
                          borderColor={step.color}
                        >
                          <Text
                            fontSize="lg"
                            fontWeight="bold"
                            color={step.color}
                          >
                            Step {step.id}
                          </Text>
                        </Box>
                      </VStack>
                    </GridItem>
                    
                    <GridItem>
                      <Box
                        className="glass-effect"
                        p={8}
                        borderRadius="2xl"
                        border="2px solid"
                        borderColor={step.color}
                        bg={`linear-gradient(135deg, ${step.color}08, transparent)`}
                      >
                        <VStack spacing={6} align="start">
                          <Heading size="lg" color={headingColor}>
                            {step.title}
                          </Heading>
                          
                          <Text color={textColor} fontSize="lg" lineHeight="1.6">
                            {step.description}
                          </Text>
                          
                          <VStack spacing={3} align="start">
                            {step.details.map((detail, idx) => (
                              <HStack key={idx} spacing={3}>
                                <Box w={2} h={2} bg={step.color} borderRadius="full" />
                                <Text fontSize="sm" color={detailColor}>{detail}</Text>
                              </HStack>
                            ))}
                          </VStack>
                        </VStack>
                      </Box>
                    </GridItem>
                  </>
                ) : (
                  <>
                    <GridItem>
                      <Box
                        className="glass-effect"
                        p={8}
                        borderRadius="2xl"
                        border="2px solid"
                        borderColor={step.color}
                        bg={`linear-gradient(135deg, ${step.color}08, transparent)`}
                      >
                        <VStack spacing={6} align="start">
                          <Heading size="lg" color={headingColor}>
                            {step.title}
                          </Heading>
                          
                          <Text color={textColor} fontSize="lg" lineHeight="1.6">
                            {step.description}
                          </Text>
                          
                          <VStack spacing={3} align="start">
                            {step.details.map((detail, idx) => (
                              <HStack key={idx} spacing={3}>
                                <Box w={2} h={2} bg={step.color} borderRadius="full" />
                                <Text fontSize="sm" color={detailColor}>{detail}</Text>
                              </HStack>
                            ))}
                          </VStack>
                        </VStack>
                      </Box>
                    </GridItem>
                    
                    <GridItem>
                      <VStack spacing={4}>
                        <MotionBox
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Circle
                            size="120px"
                            bg={`${step.color}20`}
                            border="3px solid"
                            borderColor={step.color}
                            className="glow-animation"
                          >
                            <Icon as={step.icon} boxSize={12} color={step.color} />
                          </Circle>
                        </MotionBox>
                        
                        <Box
                          bg={`${step.color}10`}
                          px={4}
                          py={2}
                          borderRadius="full"
                          border="1px solid"
                          borderColor={step.color}
                        >
                          <Text
                            fontSize="lg"
                            fontWeight="bold"
                            color={step.color}
                          >
                            Step {step.id}
                          </Text>
                        </Box>
                      </VStack>
                    </GridItem>
                  </>
                )}
              </Grid>
              
              {index < steps.length - 1 && (
                <Box mt={8} mb={8}>
                  <Divider 
                    borderColor={steps[index + 1].color}
                    opacity={0.3}
                    borderWidth="1px"
                  />
                </Box>
              )}
            </MotionBox>
          ))}
        </VStack>

        <MotionBox
          mt={{ base: 16, md: 20 }}
          textAlign="center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Box
            className="glass-effect"
            p={{ base: 8, md: 12 }}
            borderRadius="3xl"
            bg="linear-gradient(135deg, rgba(0, 255, 194, 0.08), rgba(142, 142, 255, 0.08))"
            border="2px solid"
            borderColor="neon.green"
          >
            <VStack spacing={6}>
              <Heading size="lg" className="gradient-text">
                🚀 Ready to Get Started?
              </Heading>
              
              <Text
                color={textColor}
                fontSize="lg"
                maxW="600px"
                mx="auto"
                lineHeight="1.6"
              >
                Join the future of automated DeFi yield farming. Let NautiFi&apos;s 
                intelligent systems work for you while you sleep.
              </Text>

              <HStack spacing={4}>
                <Button
                  size="lg"
                  bg="linear-gradient(135deg, #00FFC2, #8E8EFF)"
                  color="black"
                  fontWeight="bold"
                  leftIcon={<FaPlay />}
                  _hover={{
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 25px rgba(0, 255, 194, 0.3)',
                  }}
                  transition="all 0.3s ease"
                >
                  Launch App
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  borderColor="neon.blue"
                  color="neon.blue"
                  _hover={{
                    bg: 'neon.blue',
                    color: 'white',
                    transform: 'translateY(-2px)',
                  }}
                  transition="all 0.3s ease"
                >
                  View Demo
                </Button>
              </HStack>
            </VStack>
          </Box>
        </MotionBox>
      </Container>
    </Box>
  );
}