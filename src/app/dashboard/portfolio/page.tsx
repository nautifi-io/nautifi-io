'use client';

import { Box, Grid, VStack, HStack, Text, Card, CardBody, CardHeader, Flex, Badge, Button, Icon, useColorModeValue, useToken, SimpleGrid, Heading, Tabs, TabList, Tab, TabPanels, TabPanel, Table, Thead, Tbody, Tr, Th, Td, TableContainer, Progress, Avatar, AvatarGroup, Stat, StatLabel, StatNumber, StatHelpText, StatArrow } from '@chakra-ui/react';
import { FiTrendingUp, FiDollarSign, FiPercent, FiArrowUpRight, FiArrowDownRight, FiPieChart, FiBarChart2, FiActivity } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, LineChart, Line, ComposedChart, Area, Legend } from 'recharts';

const portfolioPositions = [
  { asset: 'SOL', protocol: 'Kamino', type: 'Supply', amount: '$45,230', apy: '12.5%', health: 85, status: 'active' },
  { asset: 'USDC', protocol: 'Solend', type: 'Supply', amount: '$32,100', apy: '8.2%', health: 92, status: 'active' },
  { asset: 'JTO', protocol: 'MarginFi', type: 'Borrow', amount: '$18,500', apy: '-5.8%', health: 78, status: 'active' },
  { asset: 'BONK', protocol: 'Kamino', type: 'Supply', amount: '$12,800', apy: '18.9%', health: 88, status: 'active' },
  { asset: 'JUP', protocol: 'Solend', type: 'Borrow', amount: '$8,200', apy: '-4.2%', health: 82, status: 'active' },
];

const protocolAllocation = [
  { name: 'Kamino', value: 42, amount: '$58,030', color: '#8B5CF6' },
  { name: 'Solend', value: 28, amount: '$40,300', color: '#3B82F6' },
  { name: 'MarginFi', value: 18, amount: '$18,500', color: '#10B981' },
  { name: 'Drift', value: 12, amount: '$12,170', color: '#F59E0B' },
];

const performanceData = [
  { month: 'Jan', supply: 45000, borrow: 32000, net: 13000 },
  { month: 'Feb', supply: 48000, borrow: 31000, net: 17000 },
  { month: 'Mar', supply: 52000, borrow: 35000, net: 17000 },
  { month: 'Apr', supply: 58000, borrow: 38000, net: 20000 },
  { month: 'May', supply: 62000, borrow: 40000, net: 22000 },
  { month: 'Jun', supply: 68920, borrow: 42000, net: 26920 },
];

export default function PortfolioPage() {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderToken = useColorModeValue('gray.200', 'whiteAlpha.300');
  const textToken = useColorModeValue('gray.600', 'gray.300');
  const greenToken = useColorModeValue('green.500', 'green.400');
  const redToken = useColorModeValue('red.500', 'red.400');
  const [borderColor, textColor, greenColor, redColor] = useToken('colors', [borderToken, textToken, greenToken, redToken]);

  const getHealthColor = (health: number) => {
    if (health >= 80) return 'green';
    if (health >= 60) return 'yellow';
    return 'red';
  };

  return (
    <VStack spacing={6} align="stretch">
      <Box>
        <Heading size="lg" mb={2}>Portfolio Management</Heading>
        <Text color={textColor}>Manage your positions across multiple protocols</Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Net Position Value</StatLabel>
              <StatNumber fontSize="2xl">$129,000</StatNumber>
              <StatHelpText>
                <StatArrow type="increase" />
                15.2% (30d)
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Supplied</StatLabel>
              <StatNumber fontSize="2xl">$90,130</StatNumber>
              <StatHelpText>
                <Badge colorScheme="green">5 positions</Badge>
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Borrowed</StatLabel>
              <StatNumber fontSize="2xl">$26,700</StatNumber>
              <StatHelpText>
                <Badge colorScheme="orange">2 positions</Badge>
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Avg Health Factor</StatLabel>
              <StatNumber fontSize="2xl">84.3%</StatNumber>
              <StatHelpText>
                <Progress value={84.3} size="sm" colorScheme="green" mt={2} />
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
            Protocol Distribution
          </Tab>
          <Tab
            _selected={{ bg: bgColor, color: 'purple.500', shadow: 'sm', borderRadius: 'lg' }}
            px={6}
            py={3}
            borderRadius="lg"
            fontWeight="medium"
            transition="all 0.2s"
          >
            Performance
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel p={6}>
                <TableContainer bg={useColorModeValue('gray.50', 'gray.900')} borderRadius="lg" p={4}>
                  <Table variant="simple">
                    <Thead>
                      <Tr>
                        <Th>Asset</Th>
                        <Th>Protocol</Th>
                        <Th>Type</Th>
                        <Th isNumeric>Amount</Th>
                        <Th isNumeric>APY</Th>
                        <Th>Health</Th>
                        <Th>Actions</Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {portfolioPositions.map((position, i) => (
                        <Tr key={i} _hover={{ bg: bgColor }}>
                          <Td>
                            <HStack>
                              <Avatar size="sm" name={position.asset} />
                              <Text fontWeight="semibold">{position.asset}</Text>
                            </HStack>
                          </Td>
                          <Td>{position.protocol}</Td>
                          <Td>
                            <Badge colorScheme={position.type === 'Supply' ? 'green' : 'orange'}>
                              {position.type}
                            </Badge>
                          </Td>
                          <Td isNumeric fontWeight="semibold">{position.amount}</Td>
                          <Td isNumeric>
                            <Text color={position.type === 'Supply' ? greenColor : redColor} fontWeight="semibold">
                              {position.apy}
                            </Text>
                          </Td>
                          <Td>
                            <Progress value={position.health} size="sm" colorScheme={getHealthColor(position.health)} />
                            <Text fontSize="xs" color={textColor} mt={1}>{position.health}%</Text>
                          </Td>
                          <Td>
                            <HStack spacing={2}>
                              <Button size="xs" variant="outline">Manage</Button>
                              <Button size="xs" variant="ghost">Close</Button>
                            </HStack>
                          </Td>
                        </Tr>
                      ))}
                    </Tbody>
                  </Table>
                </TableContainer>
          </TabPanel>

          <TabPanel p={6}>
            <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6}>
              <Box bg={useColorModeValue('gray.50', 'gray.900')} borderRadius="xl" p={6}>
                  <Text fontWeight="semibold" fontSize="lg" mb={4}>Protocol Allocation</Text>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={protocolAllocation}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {protocolAllocation.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
              </Box>

              <Box bg={useColorModeValue('gray.50', 'gray.900')} borderRadius="xl" p={6}>
                  <Text fontWeight="semibold" fontSize="lg" mb={4}>Protocol Details</Text>
                  <VStack spacing={4} align="stretch">
                    {protocolAllocation.map((protocol) => (
                      <Box key={protocol.name} p={4} borderWidth="1px" borderColor={borderColor} borderRadius="lg">
                        <HStack justify="space-between" mb={2}>
                          <HStack>
                            <Box w={3} h={3} bg={protocol.color} borderRadius="full" />
                            <Text fontWeight="semibold">{protocol.name}</Text>
                          </HStack>
                          <Badge colorScheme="gray">{protocol.value}%</Badge>
                        </HStack>
                        <HStack justify="space-between">
                          <Text fontSize="sm" color={textColor}>Position Value</Text>
                          <Text fontSize="sm" fontWeight="semibold">{protocol.amount}</Text>
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
              </Box>
            </Grid>
          </TabPanel>

          <TabPanel p={6}>
            <Box bg={useColorModeValue('gray.50', 'gray.900')} borderRadius="xl" p={6}>
                <HStack justify="space-between" mb={4}>
                  <Text fontWeight="semibold" fontSize="lg">Portfolio Performance</Text>
                  <HStack>
                    <Button size="sm" variant="ghost">1M</Button>
                    <Button size="sm" variant="ghost">3M</Button>
                    <Button size="sm" variant="solid" colorScheme="purple">6M</Button>
                    <Button size="sm" variant="ghost">1Y</Button>
                  </HStack>
                </HStack>
                <ResponsiveContainer width="100%" height={400}>
                  <ComposedChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={borderColor} />
                    <XAxis dataKey="month" stroke={textColor} />
                    <YAxis stroke={textColor} />
                    <RechartsTooltip />
                    <Legend />
                    <Bar dataKey="supply" fill="#10B981" name="Supply" />
                    <Bar dataKey="borrow" fill="#F59E0B" name="Borrow" />
                    <Line type="monotone" dataKey="net" stroke="#8B5CF6" strokeWidth={2} name="Net Position" />
                  </ComposedChart>
                </ResponsiveContainer>
            </Box>
          </TabPanel>
        </TabPanels>
      </Tabs>
      </Box>

      <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardHeader>
            <Text fontWeight="semibold" fontSize="lg">Risk Analysis</Text>
          </CardHeader>
          <CardBody>
            <VStack spacing={4} align="stretch">
              <Box>
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" color={textColor}>Liquidation Risk</Text>
                  <Badge colorScheme="green">Low</Badge>
                </HStack>
                <Progress value={25} size="sm" colorScheme="green" />
              </Box>
              <Box>
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" color={textColor}>Concentration Risk</Text>
                  <Badge colorScheme="yellow">Medium</Badge>
                </HStack>
                <Progress value={55} size="sm" colorScheme="yellow" />
              </Box>
              <Box>
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" color={textColor}>Market Volatility</Text>
                  <Badge colorScheme="orange">High</Badge>
                </HStack>
                <Progress value={72} size="sm" colorScheme="orange" />
              </Box>
              <Box>
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" color={textColor}>Smart Contract Risk</Text>
                  <Badge colorScheme="green">Low</Badge>
                </HStack>
                <Progress value={15} size="sm" colorScheme="green" />
              </Box>
            </VStack>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardHeader>
            <Text fontWeight="semibold" fontSize="lg">Optimization Suggestions</Text>
          </CardHeader>
          <CardBody>
            <VStack spacing={3} align="stretch">
              <Box p={3} bg={useColorModeValue('green.50', 'green.900')} borderRadius="lg">
                <HStack>
                  <Icon as={FiTrendingUp} color={greenColor} />
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="semibold" fontSize="sm">Increase SOL Position</Text>
                    <Text fontSize="xs" color={textColor}>Could increase APY by +2.3%</Text>
                  </VStack>
                </HStack>
              </Box>
              <Box p={3} bg={useColorModeValue('blue.50', 'blue.900')} borderRadius="lg">
                <HStack>
                  <Icon as={FiPieChart} color="blue.500" />
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="semibold" fontSize="sm">Rebalance to Kamino</Text>
                    <Text fontSize="xs" color={textColor}>Better rates available</Text>
                  </VStack>
                </HStack>
              </Box>
              <Box p={3} bg={useColorModeValue('orange.50', 'orange.900')} borderRadius="lg">
                <HStack>
                  <Icon as={FiPercent} color="orange.500" />
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="semibold" fontSize="sm">Reduce JTO Borrow</Text>
                    <Text fontSize="xs" color={textColor}>High interest rate detected</Text>
                  </VStack>
                </HStack>
              </Box>
            </VStack>
          </CardBody>
        </Card>
      </Grid>
    </VStack>
  );
}