'use client';

import { Box, VStack, HStack, Text, Card, CardBody, CardHeader, Heading, useColorModeValue, useToken, SimpleGrid, Button, Icon, Badge, Progress, Tabs, TabList, Tab, TabPanels, TabPanel, Table, Thead, Tbody, Tr, Th, Td, TableContainer, Avatar, Stat, StatLabel, StatNumber, StatHelpText } from '@chakra-ui/react';
import { FiDollarSign, FiTrendingUp, FiPercent, FiTarget, FiClock, FiArrowUpRight, FiInfo, FiStar, FiAward } from 'react-icons/fi';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, AreaChart, Area, BarChart, Bar } from 'recharts';

const earnOpportunities = [
  {
    protocol: 'Kamino Finance',
    asset: 'SOL',
    apy: '12.5%',
    tvl: '$45M',
    risk: 'Low',
    description: 'Automated market making with dynamic fees',
    rewards: ['KMNO', 'SOL'],
    featured: true
  },
  {
    protocol: 'Solend',
    asset: 'USDC',
    apy: '8.2%',
    tvl: '$120M',
    risk: 'Low',
    description: 'Decentralized lending protocol',
    rewards: ['SLND'],
    featured: false
  },
  {
    protocol: 'MarginFi',
    asset: 'JTO',
    apy: '18.9%',
    tvl: '$28M',
    risk: 'Medium',
    description: 'Cross-collateral lending',
    rewards: ['MFI', 'JTO'],
    featured: true
  },
  {
    protocol: 'Drift Protocol',
    asset: 'JUP',
    apy: '22.1%',
    tvl: '$15M',
    risk: 'High',
    description: 'Perpetual swaps and yield farming',
    rewards: ['DRIFT'],
    featured: false
  },
];

const yieldFarmingData = [
  { name: 'Week 1', earned: 145, apy: 18.5 },
  { name: 'Week 2', earned: 168, apy: 19.2 },
  { name: 'Week 3', earned: 192, apy: 21.1 },
  { name: 'Week 4', earned: 234, apy: 22.8 },
];

const stakingPools = [
  { name: 'SOL Validator', staked: '$12,500', rewards: '$156.78', apy: '7.2%', status: 'active' },
  { name: 'LOOP Token', staked: '$8,900', rewards: '$234.56', apy: '15.4%', status: 'active' },
  { name: 'JTO Staking', staked: '$5,600', rewards: '$89.32', apy: '11.8%', status: 'pending' },
];

export default function EarnPage() {
  const bgColor = useColorModeValue('white', 'gray.800');
  // Resolve Chakra tokens for non-Chakra components (Recharts axes/labels)
  const borderToken = useColorModeValue('gray.200', 'whiteAlpha.300');
  const textToken = useColorModeValue('gray.600', 'gray.300');
  const greenToken = useColorModeValue('green.500', 'green.400');
  const redToken = useColorModeValue('red.500', 'red.400');
  const [borderColor, textColor, greenColor, redColor] = useToken('colors', [borderToken, textToken, greenToken, redToken]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'green';
      case 'Medium': return 'yellow';
      case 'High': return 'red';
      default: return 'gray';
    }
  };

  return (
    <VStack spacing={6} align="stretch">
      <Box>
        <Heading size="lg" mb={2}>Earn</Heading>
        <Text color={textColor}>Maximize your yields across DeFi protocols</Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Earning</StatLabel>
              <StatNumber fontSize="2xl">$2,847.32</StatNumber>
              <StatHelpText>
                <Icon as={FiTrendingUp} color={greenColor} />
                +15.3% this month
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Active Positions</StatLabel>
              <StatNumber fontSize="2xl">8</StatNumber>
              <StatHelpText>
                Across 4 protocols
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Average APY</StatLabel>
              <StatNumber fontSize="2xl" color={greenColor}>14.8%</StatNumber>
              <StatHelpText>
                Portfolio weighted
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Auto Compound</StatLabel>
              <StatNumber fontSize="2xl">$156.45</StatNumber>
              <StatHelpText>
                Reinvested this week
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>
      </SimpleGrid>

      <Box bg={bgColor} borderRadius="xl" borderWidth="1px" borderColor={borderColor} overflow="hidden">
      <Tabs variant="unstyled" colorScheme="purple">
        <TabList bg={useColorModeValue('gray.50', 'whiteAlpha.50')} p={1}>
          <Tab
            _selected={{ bg: bgColor, color: 'purple.500', shadow: 'sm', borderRadius: 'lg' }}
            px={6}
            py={3}
            borderRadius="lg"
            fontWeight="medium"
            transition="all 0.2s"
          >
            Opportunities
          </Tab>
          <Tab
            _selected={{ bg: bgColor, color: 'purple.500', shadow: 'sm', borderRadius: 'lg' }}
            px={6}
            py={3}
            borderRadius="lg"
            fontWeight="medium"
            transition="all 0.2s"
          >
            Active Positions
          </Tab>
          <Tab
            _selected={{ bg: bgColor, color: 'purple.500', shadow: 'sm', borderRadius: 'lg' }}
            px={6}
            py={3}
            borderRadius="lg"
            fontWeight="medium"
            transition="all 0.2s"
          >
            Staking
          </Tab>
          <Tab
            _selected={{ bg: bgColor, color: 'purple.500', shadow: 'sm', borderRadius: 'lg' }}
            px={6}
            py={3}
            borderRadius="lg"
            fontWeight="medium"
            transition="all 0.2s"
          >
            Yield Farming
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            <VStack spacing={4} align="stretch">
              {earnOpportunities.map((opportunity) => (
                <Card 
                  key={opportunity.protocol} 
                  bg={bgColor} 
                  borderWidth="1px" 
                  borderColor={opportunity.featured ? 'purple.200' : borderColor}
                  position="relative"
                >
                  <CardBody>
                    <HStack justify="space-between" align="start">
                      <HStack spacing={4} align="start">
                        <VStack spacing={2}>
                          <Avatar name={opportunity.protocol} size="md" />
                          {opportunity.featured && (
                            <Badge colorScheme="purple" variant="solid" size="sm">
                              <HStack spacing={1}>
                                <Icon as={FiStar} boxSize={3} />
                                <Text fontSize="xs">Featured</Text>
                              </HStack>
                            </Badge>
                          )}
                        </VStack>
                        <VStack align="start" spacing={1}>
                          <HStack>
                            <Text fontWeight="semibold" fontSize="lg">{opportunity.protocol}</Text>
                            <Badge colorScheme="blue" variant="subtle">{opportunity.asset}</Badge>
                          </HStack>
                          <Text fontSize="sm" color={textColor} maxW="300px">
                            {opportunity.description}
                          </Text>
                          <HStack spacing={2}>
                            {opportunity.rewards.map((reward) => (
                              <Badge key={reward} colorScheme="green" variant="outline" size="sm">
                                {reward}
                              </Badge>
                            ))}
                          </HStack>
                        </VStack>
                      </HStack>
                      
                      <VStack align="end" spacing={3} minW="120px">
                        <VStack align="end" spacing={0}>
                          <Text fontSize="2xl" fontWeight="bold" color={greenColor}>
                            {opportunity.apy}
                          </Text>
                          <Text fontSize="sm" color={textColor}>APY</Text>
                        </VStack>
                        
                        <VStack align="end" spacing={1}>
                          <HStack>
                            <Text fontSize="sm" color={textColor}>TVL:</Text>
                            <Text fontSize="sm" fontWeight="semibold">{opportunity.tvl}</Text>
                          </HStack>
                          <Badge colorScheme={getRiskColor(opportunity.risk)} variant="subtle">
                            {opportunity.risk} Risk
                          </Badge>
                        </VStack>
                        
                        <HStack spacing={2}>
                          <Button size="sm" variant="outline">Details</Button>
                          <Button size="sm" colorScheme="purple">Deposit</Button>
                        </HStack>
                      </VStack>
                    </HStack>
                  </CardBody>
                </Card>
              ))}
            </VStack>
          </TabPanel>

          <TabPanel>
            <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
              <CardBody>
                <TableContainer>
                  <Table variant="simple">
                    <Thead>
                      <Tr>
                        <Th>Protocol</Th>
                        <Th>Asset</Th>
                        <Th isNumeric>Deposited</Th>
                        <Th isNumeric>Current APY</Th>
                        <Th isNumeric>Earned</Th>
                        <Th>Status</Th>
                        <Th>Actions</Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {[
                        { protocol: 'Kamino', asset: 'SOL', deposited: '$12,500', apy: '12.5%', earned: '$156.78', status: 'Active' },
                        { protocol: 'Solend', asset: 'USDC', deposited: '$8,900', apy: '8.2%', earned: '$73.45', status: 'Active' },
                        { protocol: 'MarginFi', asset: 'JTO', deposited: '$5,600', apy: '18.9%', earned: '$89.32', status: 'Active' },
                        { protocol: 'Drift', asset: 'JUP', deposited: '$3,200', apy: '22.1%', earned: '$45.67', status: 'Pending' },
                      ].map((position, i) => (
                        <Tr key={i}>
                          <Td>
                            <HStack>
                              <Avatar size="sm" name={position.protocol} />
                              <Text fontWeight="semibold">{position.protocol}</Text>
                            </HStack>
                          </Td>
                          <Td>
                            <Badge colorScheme="blue" variant="subtle">{position.asset}</Badge>
                          </Td>
                          <Td isNumeric fontWeight="semibold">{position.deposited}</Td>
                          <Td isNumeric>
                            <Text color={greenColor} fontWeight="semibold">{position.apy}</Text>
                          </Td>
                          <Td isNumeric>
                            <Text color={greenColor} fontWeight="semibold">{position.earned}</Text>
                          </Td>
                          <Td>
                            <Badge colorScheme={position.status === 'Active' ? 'green' : 'yellow'}>
                              {position.status}
                            </Badge>
                          </Td>
                          <Td>
                            <HStack spacing={2}>
                              <Button size="xs" variant="outline">Manage</Button>
                              <Button size="xs" variant="ghost">Withdraw</Button>
                            </HStack>
                          </Td>
                        </Tr>
                      ))}
                    </Tbody>
                  </Table>
                </TableContainer>
              </CardBody>
            </Card>
          </TabPanel>

          <TabPanel>
            <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
              <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
                <CardHeader>
                  <Text fontWeight="semibold" fontSize="lg">Staking Pools</Text>
                </CardHeader>
                <CardBody>
                  <VStack spacing={4} align="stretch">
                    {stakingPools.map((pool) => (
                      <Box key={pool.name} p={4} borderWidth="1px" borderColor={borderColor} borderRadius="lg">
                        <HStack justify="space-between" mb={3}>
                          <VStack align="start" spacing={0}>
                            <Text fontWeight="semibold">{pool.name}</Text>
                            <HStack>
                              <Text fontSize="sm" color={textColor}>APY:</Text>
                              <Text fontSize="sm" fontWeight="semibold" color={greenColor}>{pool.apy}</Text>
                            </HStack>
                          </VStack>
                          <Badge colorScheme={pool.status === 'active' ? 'green' : 'yellow'}>
                            {pool.status}
                          </Badge>
                        </HStack>
                        <HStack justify="space-between" mb={3}>
                          <VStack align="start" spacing={0}>
                            <Text fontSize="sm" color={textColor}>Staked</Text>
                            <Text fontWeight="semibold">{pool.staked}</Text>
                          </VStack>
                          <VStack align="end" spacing={0}>
                            <Text fontSize="sm" color={textColor}>Rewards</Text>
                            <Text fontWeight="semibold" color={greenColor}>{pool.rewards}</Text>
                          </VStack>
                        </HStack>
                        <HStack spacing={2}>
                          <Button size="sm" variant="outline" flex={1}>Stake More</Button>
                          <Button size="sm" colorScheme="green" flex={1}>Claim</Button>
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
                </CardBody>
              </Card>

              <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
                <CardHeader>
                  <Text fontWeight="semibold" fontSize="lg">Staking Rewards</Text>
                </CardHeader>
                <CardBody>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={yieldFarmingData}>
                      <defs>
                        <linearGradient id="rewardsGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={borderColor} />
                      <XAxis dataKey="name" stroke={textColor} />
                      <YAxis stroke={textColor} />
                      <RechartsTooltip />
                      <Area type="monotone" dataKey="earned" stroke="#8B5CF6" fill="url(#rewardsGradient)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardBody>
              </Card>
            </SimpleGrid>
          </TabPanel>

          <TabPanel>
            <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
              <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
                <CardHeader>
                  <Text fontWeight="semibold" fontSize="lg">Yield Farming Performance</Text>
                </CardHeader>
                <CardBody>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={yieldFarmingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={borderColor} />
                      <XAxis dataKey="name" stroke={textColor} />
                      <YAxis stroke={textColor} />
                      <RechartsTooltip />
                      <Bar dataKey="earned" fill="#8B5CF6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardBody>
              </Card>

              <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
                <CardHeader>
                  <Text fontWeight="semibold" fontSize="lg">Strategy Optimization</Text>
                </CardHeader>
                <CardBody>
                  <VStack spacing={4} align="stretch">
                    <Box p={3} bg={useColorModeValue('green.50', 'green.900')} borderRadius="lg">
                      <HStack>
                        <Icon as={FiAward} color={greenColor} />
                        <VStack align="start" spacing={0}>
                          <Text fontWeight="semibold" fontSize="sm">Auto-Compound Active</Text>
                          <Text fontSize="xs" color={textColor}>Increasing yields by 12.5%</Text>
                        </VStack>
                      </HStack>
                    </Box>
                    
                    <Box p={3} bg={useColorModeValue('blue.50', 'blue.900')} borderRadius="lg">
                      <HStack>
                        <Icon as={FiTarget} color="blue.500" />
                        <VStack align="start" spacing={0}>
                          <Text fontWeight="semibold" fontSize="sm">Optimal Allocation</Text>
                          <Text fontSize="xs" color={textColor}>Rebalance for +3.2% APY boost</Text>
                        </VStack>
                      </HStack>
                    </Box>
                    
                    <Box p={3} bg={useColorModeValue('purple.50', 'purple.900')} borderRadius="lg">
                      <HStack>
                        <Icon as={FiPercent} color="purple.500" />
                        <VStack align="start" spacing={0}>
                          <Text fontWeight="semibold" fontSize="sm">Fee Optimization</Text>
                          <Text fontSize="xs" color={textColor}>Saved $45.67 in gas fees</Text>
                        </VStack>
                      </HStack>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>
            </SimpleGrid>
          </TabPanel>
        </TabPanels>
      </Tabs>
      </Box>

      <Card 
        bgGradient="linear(to-r, purple.500, blue.500)" 
        color="white"
      >
        <CardBody>
          <HStack justify="space-between">
            <VStack align="start" spacing={3}>
              <Heading size="md">Boost Your Earnings</Heading>
              <Text>Stake LOOP tokens to unlock premium strategies with up to 25% higher APY</Text>
              <Button colorScheme="whiteAlpha" variant="solid">
                Stake LOOP Tokens
              </Button>
            </VStack>
            <Text fontSize="4xl">💰</Text>
          </HStack>
        </CardBody>
      </Card>
    </VStack>
  );
}