'use client';

import {
  Box,
  Container,
  VStack,
  Heading,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Grid,
  GridItem,
  HStack,
  Badge,
  Button,
  Image,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useToast,
  useColorModeValue,
} from '@chakra-ui/react';
import { MotionBox, MotionTabPanel } from '@/lib/motion';

const protocols = [
  {
    name: 'Navi Protocol',
    logo: '🌊',
    description: 'Premier lending protocol on Sui with competitive rates and high liquidity',
    supportedAssets: ['USDC', 'WAL', 'SUI', 'BUCK'],
    tvl: '$145.2M',
    baseAPY: '8.5%',
    maxLTV: '85%',
    riskLevel: 'low',
    features: ['Flash Loans', 'Isolated Markets', 'Cross-Collateral'],
    color: '#4F46E5',
  },
  {
    name: 'Scallop Protocol',
    logo: '🐚',
    description: 'Advanced DeFi infrastructure providing flexible lending solutions',
    supportedAssets: ['USDC', 'WAL', 'SUI', 'USDT'],
    tvl: '$89.7M',
    baseAPY: '9.2%',
    maxLTV: '80%',
    riskLevel: 'medium',
    features: ['Liquid Staking', 'Yield Optimization', 'Risk Management'],
    color: '#059669',
  },
  {
    name: 'Bucket Protocol',
    logo: '🪣',
    description: 'Innovative CDP protocol with stable coin minting and lending',
    supportedAssets: ['BUCK', 'SUI', 'WAL'],
    tvl: '$67.4M',
    baseAPY: '7.8%',
    maxLTV: '75%',
    riskLevel: 'medium',
    features: ['BUCK Minting', 'Stability Pool', 'Governance'],
    color: '#DC2626',
  },
  {
    name: 'Cetus Protocol',
    logo: '🐋',
    description: 'Concentrated liquidity AMM with integrated lending capabilities',
    supportedAssets: ['USDC', 'SUI', 'CETUS'],
    tvl: '$123.8M',
    baseAPY: '10.1%',
    maxLTV: '70%',
    riskLevel: 'high',
    features: ['Concentrated Liquidity', 'Range Orders', 'Farming'],
    color: '#7C3AED',
  },
];



export default function ProtocolsSection() {
  const toast = useToast();

  // Move useColorModeValue calls to top level
  const descriptionColor = useColorModeValue('gray.600', 'gray.300');
  const headingColor = useColorModeValue('gray.900', 'white');
  const textColor = useColorModeValue('gray.700', 'gray.300');
  const labelColor = useColorModeValue('gray.600', 'gray.400');
  const subTextColor = useColorModeValue('gray.700', 'gray.300');

  const handleConnect = (protocolName: string) => {
    toast({
      title: `Connecting to ${protocolName}`,
      description: 'Integration will be available in the full app launch',
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
  };

  const handleSimulate = (protocolName: string) => {
    toast({
      title: `Simulating strategy on ${protocolName}`,
      description: 'Running optimal leverage calculations...',
      status: 'loading',
      duration: 2000,
      isClosable: true,
    });
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'green';
      case 'medium': return 'orange';
      case 'high': return 'red';
      default: return 'gray';
    }
  };

  return (
    <Box id="protocols" py={{ base: 16, md: 24 }} position="relative" overflow="hidden">
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg="radial-gradient(circle at 70% 30%, rgba(79, 70, 229, 0.08) 0%, transparent 50%), radial-gradient(circle at 30% 70%, rgba(5, 150, 105, 0.08) 0%, transparent 50%)"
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
            🔗 Integrated Protocols
          </Heading>
          <Text
            fontSize={{ base: 'lg', md: 'xl' }}
            color={descriptionColor}
            maxW="700px"
            mx="auto"
            lineHeight="1.6"
          >
            NautiFi intelligently routes your capital across Sui&apos;s top lending protocols for optimal yield generation
          </Text>
        </MotionBox>

        <MotionBox
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <Tabs 
            variant="enclosed" 
            colorScheme="blue" 
            size="lg"
            className="glass-effect"
            bg="rgba(255, 255, 255, 0.02)"
            borderRadius="2xl"
            p={2}
          >
            <TabList 
              borderBottom="none"
              bg="rgba(255, 255, 255, 0.05)"
              borderRadius="xl"
              p={2}
              mb={6}
              overflowX="auto"
            >
              {protocols.map((protocol, index) => (
                <Tab
                  key={protocol.name}
                  _selected={{
                    bg: protocol.color,
                    color: 'white',
                    borderRadius: 'lg',
                  }}
                  _hover={{
                    bg: `${protocol.color}20`,
                    color: 'white',
                  }}
                  transition="all 0.3s ease"
                  minW="fit-content"
                  whiteSpace="nowrap"
                  fontWeight="semibold"
                  fontSize={{ base: 'sm', md: 'md' }}
                >
                  <HStack spacing={2}>
                    <Text fontSize="lg">{protocol.logo}</Text>
                    <Text>{protocol.name}</Text>
                  </HStack>
                </Tab>
              ))}
            </TabList>

            <TabPanels>
              {protocols.map((protocol, index) => (
                <MotionTabPanel
                  key={protocol.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  p={0}
                >
                  <Box
                    className="glass-effect"
                    p={{ base: 6, md: 8 }}
                    borderRadius="2xl"
                    border="2px solid"
                    borderColor={protocol.color}
                  >
                    <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={8}>
                      <GridItem>
                        <VStack spacing={6} align="start">
                          <HStack spacing={4}>
                            <Box
                              fontSize="3xl"
                              p={3}
                              bg={`${protocol.color}20`}
                              borderRadius="xl"
                              border="1px solid"
                              borderColor={protocol.color}
                            >
                              {protocol.logo}
                            </Box>
                            <VStack align="start" spacing={1}>
                              <Heading size="lg" color={headingColor}>
                                {protocol.name}
                              </Heading>
                              <Badge
                                colorScheme={getRiskColor(protocol.riskLevel)}
                                variant="solid"
                                size="sm"
                              >
                                {protocol.riskLevel.toUpperCase()} RISK
                              </Badge>
                            </VStack>
                          </HStack>

                          <Text color={textColor} lineHeight="1.6" fontSize={{ base: 'sm', md: 'md' }}>
                            {protocol.description}
                          </Text>

                          <Box>
                            <Text fontSize="sm" color={labelColor} mb={3} fontWeight="semibold">
                              💎 Supported Assets
                            </Text>
                            <HStack spacing={2} flexWrap="wrap">
                              {protocol.supportedAssets.map((asset) => (
                                <Badge
                                  key={asset}
                                  variant="outline"
                                  colorScheme="blue"
                                  size="sm"
                                  px={2}
                                  py={1}
                                >
                                  {asset}
                                </Badge>
                              ))}
                            </HStack>
                          </Box>

                          <Box>
                            <Text fontSize="sm" color={labelColor} mb={3} fontWeight="semibold">
                              ⚡ Key Features
                            </Text>
                            <VStack spacing={2} align="start">
                              {protocol.features.map((feature, idx) => (
                                <HStack key={idx} spacing={2}>
                                  <Box w={1} h={1} bg={protocol.color} borderRadius="full" />
                                  <Text fontSize="sm" color={textColor}>{feature}</Text>
                                </HStack>
                              ))}
                            </VStack>
                          </Box>
                        </VStack>
                      </GridItem>

                      <GridItem>
                        <VStack spacing={6}>
                          <Text fontSize="lg" fontWeight="semibold" color={protocol.color} mb={2}>
                            📊 Protocol Metrics
                          </Text>

                          <Grid templateColumns="1fr 1fr" gap={4} w="full">
                            <Stat textAlign="center" p={4} bg="whiteAlpha.50" borderRadius="xl">
                              <StatLabel fontSize="xs" color={labelColor}>Total TVL</StatLabel>
                              <StatNumber fontSize="lg" color={protocol.color}>
                                {protocol.tvl}
                              </StatNumber>
                              <StatHelpText fontSize="xs">
                                <StatArrow type="increase" />
                                vs last month
                              </StatHelpText>
                            </Stat>
                            
                            <Stat textAlign="center" p={4} bg="whiteAlpha.50" borderRadius="xl">
                              <StatLabel fontSize="xs" color={labelColor}>Base APY</StatLabel>
                              <StatNumber fontSize="lg" color="neon.green">
                                {protocol.baseAPY}
                              </StatNumber>
                              <StatHelpText fontSize="xs">Current rate</StatHelpText>
                            </Stat>
                            
                            <Stat textAlign="center" p={4} bg="whiteAlpha.50" borderRadius="xl">
                              <StatLabel fontSize="xs" color={labelColor}>Max LTV</StatLabel>
                              <StatNumber fontSize="lg" color="white">
                                {protocol.maxLTV}
                              </StatNumber>
                              <StatHelpText fontSize="xs">Leverage limit</StatHelpText>
                            </Stat>
                            
                            <Stat textAlign="center" p={4} bg="whiteAlpha.50" borderRadius="xl">
                              <StatLabel fontSize="xs" color={labelColor}>Status</StatLabel>
                              <StatNumber>
                                <Badge colorScheme="green" variant="solid" fontSize="xs" p={1}>
                                  ACTIVE
                                </Badge>
                              </StatNumber>
                              <StatHelpText fontSize="xs">Live on mainnet</StatHelpText>
                            </Stat>
                          </Grid>

                          <VStack spacing={4} w="full" mt="auto">
                            <Button
                              w="full"
                              size="lg"
                              bg={protocol.color}
                              color="white"
                              _hover={{
                                bg: protocol.color,
                                opacity: 0.9,
                                transform: 'translateY(-2px)',
                                boxShadow: `0 10px 25px ${protocol.color}30`,
                              }}
                              onClick={() => handleConnect(protocol.name)}
                              transition="all 0.3s ease"
                            >
                              Connect to {protocol.name}
                            </Button>
                            
                            <HStack spacing={3} w="full">
                              <Button
                                flex="1"
                                variant="outline"
                                borderColor={protocol.color}
                                color={protocol.color}
                                size="md"
                                _hover={{
                                  bg: `${protocol.color}20`,
                                  borderColor: protocol.color,
                                }}
                                onClick={() => handleSimulate(protocol.name)}
                              >
                                Simulate Strategy
                              </Button>
                              
                              <Button
                                flex="1"
                                variant="ghost"
                                color="gray.400"
                                size="md"
                                _hover={{
                                  color: 'white',
                                  bg: 'whiteAlpha.100',
                                }}
                              >
                                View Pool
                              </Button>
                            </HStack>
                          </VStack>
                        </VStack>
                      </GridItem>
                    </Grid>
                  </Box>
                </MotionTabPanel>
              ))}
            </TabPanels>
          </Tabs>
        </MotionBox>

        <MotionBox
          mt={{ base: 12, md: 16 }}
          textAlign="center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Box
            className="glass-effect"
            p={{ base: 6, md: 8 }}
            borderRadius="2xl"
            bg="linear-gradient(135deg, rgba(79, 70, 229, 0.05), rgba(5, 150, 105, 0.05))"
            border="1px solid"
            borderColor="neon.purple"
          >
            <Text
              fontSize={{ base: 'md', md: 'lg' }}
              color="gray.200"
              mb={2}
              fontWeight="semibold"
            >
              🎯 Smart Protocol Selection
            </Text>
            <Text color={useColorModeValue('gray.700','gray.300')} fontSize={{ base: 'sm', md: 'md' }}>
              Our algorithm automatically selects the optimal protocol based on current rates, 
              liquidity depth, and your risk preferences to maximize returns.
            </Text>
          </Box>
        </MotionBox>
      </Container>
    </Box>
  );
}