'use client';

import { Box, Grid, VStack, HStack, Text, Card, CardBody, CardHeader, Badge, Button, Icon, useColorModeValue, useToken, SimpleGrid, Heading, Table, Thead, Tbody, Tr, Th, Td, TableContainer, Stat, StatLabel, StatNumber, StatHelpText, StatArrow, InputGroup, InputLeftElement, Input, Select, IconButton, Flex } from '@chakra-ui/react';
import { FiSearch, FiTrendingUp, FiTrendingDown, FiStar, FiFilter, FiRefreshCw } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useState } from 'react';

const marketData = [
  { symbol: 'SOL', name: 'Solana', price: 98.45, change24h: 5.23, volume: '2.4B', marketCap: '42.1B', apy: 8.5, sparkline: generateSparkline() },
  { symbol: 'JTO', name: 'Jito', price: 3.82, change24h: 12.45, volume: '156M', marketCap: '485M', apy: 15.2, sparkline: generateSparkline() },
  { symbol: 'JUP', name: 'Jupiter', price: 1.23, change24h: -2.34, volume: '89M', marketCap: '1.6B', apy: 12.8, sparkline: generateSparkline() },
  { symbol: 'BONK', name: 'Bonk', price: 0.000024, change24h: 8.91, volume: '234M', marketCap: '1.8B', apy: 18.9, sparkline: generateSparkline() },
  { symbol: 'PYTH', name: 'Pyth Network', price: 0.45, change24h: -4.12, volume: '78M', marketCap: '1.5B', apy: 10.2, sparkline: generateSparkline() },
  { symbol: 'RENDER', name: 'Render', price: 7.82, change24h: 6.78, volume: '145M', marketCap: '3.2B', apy: 9.8, sparkline: generateSparkline() },
  { symbol: 'WIF', name: 'dogwifhat', price: 2.34, change24h: 15.67, volume: '456M', marketCap: '2.3B', apy: 22.1, sparkline: generateSparkline() },
  { symbol: 'ORCA', name: 'Orca', price: 4.56, change24h: -1.23, volume: '34M', marketCap: '456M', apy: 14.5, sparkline: generateSparkline() },
];

function generateSparkline() {
  const data = [];
  let value = 100;
  for (let i = 0; i < 24; i++) {
    value = value + (Math.random() - 0.5) * 10;
    data.push({ time: i, value: Math.max(0, value) });
  }
  return data;
}

const topGainers = [
  { symbol: 'WIF', change: '+15.67%', price: '$2.34' },
  { symbol: 'JTO', change: '+12.45%', price: '$3.82' },
  { symbol: 'BONK', change: '+8.91%', price: '$0.000024' },
];

const topLosers = [
  { symbol: 'PYTH', change: '-4.12%', price: '$0.45' },
  { symbol: 'JUP', change: '-2.34%', price: '$1.23' },
  { symbol: 'ORCA', change: '-1.23%', price: '$4.56' },
];

export default function MarketsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderToken = useColorModeValue('gray.200', 'whiteAlpha.300');
  const textToken = useColorModeValue('gray.600', 'gray.300');
  const greenToken = useColorModeValue('green.500', 'green.400');
  const redToken = useColorModeValue('red.500', 'red.400');
  const [borderColor, textColor, greenColor, redColor] = useToken('colors', [borderToken, textToken, greenToken, redToken]);

  const filteredMarkets = marketData.filter(market => 
    market.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    market.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <VStack spacing={6} align="stretch">
      <Box>
        <Heading size="lg" mb={2}>Markets Overview</Heading>
        <Text color={textColor}>Real-time market data and trading opportunities</Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Market Cap</StatLabel>
              <StatNumber fontSize="2xl">$58.2B</StatNumber>
              <StatHelpText>
                <StatArrow type="increase" />
                3.4% (24h)
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>24h Volume</StatLabel>
              <StatNumber fontSize="2xl">$4.8B</StatNumber>
              <StatHelpText>
                <StatArrow type="increase" />
                12.5% from yesterday
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Active Markets</StatLabel>
              <StatNumber fontSize="2xl">142</StatNumber>
              <StatHelpText>
                <Badge colorScheme="green">8 new today</Badge>
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Avg Supply APY</StatLabel>
              <StatNumber fontSize="2xl" color={greenColor}>13.2%</StatNumber>
              <StatHelpText>
                Across all markets
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>
      </SimpleGrid>

      <Grid templateColumns={{ base: '1fr', lg: '3fr 1fr' }} gap={6}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardHeader>
            <Flex justify="space-between" align="center" wrap="wrap" gap={4}>
              <Text fontWeight="semibold" fontSize="lg">All Markets</Text>
              <HStack spacing={3}>
                <InputGroup size="sm" maxW="200px">
                  <InputLeftElement pointerEvents="none">
                    <FiSearch color="gray.300" />
                  </InputLeftElement>
                  <Input 
                    placeholder="Search markets" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
                <Select size="sm" maxW="150px" value={filterBy} onChange={(e) => setFilterBy(e.target.value)}>
                  <option value="all">All Assets</option>
                  <option value="supply">Supply Only</option>
                  <option value="borrow">Borrow Only</option>
                </Select>
                <IconButton 
                  aria-label="Refresh" 
                  icon={<FiRefreshCw />} 
                  size="sm" 
                  variant="outline"
                />
              </HStack>
            </Flex>
          </CardHeader>
          <CardBody>
            <TableContainer>
              <Table variant="simple" size="sm">
                <Thead>
                  <Tr>
                    <Th>Asset</Th>
                    <Th isNumeric>Price</Th>
                    <Th isNumeric>24h Change</Th>
                    <Th>Chart (24h)</Th>
                    <Th isNumeric>Volume</Th>
                    <Th isNumeric>Supply APY</Th>
                    <Th>Actions</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {filteredMarkets.map((market) => (
                    <Tr key={market.symbol}>
                      <Td>
                        <HStack>
                          <Box>
                            <Text fontWeight="semibold">{market.symbol}</Text>
                            <Text fontSize="xs" color={textColor}>{market.name}</Text>
                          </Box>
                        </HStack>
                      </Td>
                      <Td isNumeric fontWeight="semibold">${market.price}</Td>
                      <Td isNumeric>
                        <HStack justify="flex-end">
                          <Icon as={market.change24h > 0 ? FiTrendingUp : FiTrendingDown} 
                                color={market.change24h > 0 ? greenColor : redColor} />
                          <Text color={market.change24h > 0 ? greenColor : redColor} fontWeight="semibold">
                            {market.change24h > 0 ? '+' : ''}{market.change24h}%
                          </Text>
                        </HStack>
                      </Td>
                      <Td>
                        <Box w="80px" h="30px">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={market.sparkline}>
                              <defs>
                                <linearGradient id={`gradient-${market.symbol}`} x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor={market.change24h > 0 ? '#10B981' : '#EF4444'} stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor={market.change24h > 0 ? '#10B981' : '#EF4444'} stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <Area 
                                type="monotone" 
                                dataKey="value" 
                                stroke={market.change24h > 0 ? '#10B981' : '#EF4444'}
                                fill={`url(#gradient-${market.symbol})`}
                                strokeWidth={1}
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </Box>
                      </Td>
                      <Td isNumeric>${market.volume}</Td>
                      <Td isNumeric>
                        <Badge colorScheme="green">{market.apy}%</Badge>
                      </Td>
                      <Td>
                        <HStack spacing={2}>
                          <Button size="xs" colorScheme="green" variant="outline">Supply</Button>
                          <Button size="xs" colorScheme="orange" variant="outline">Borrow</Button>
                        </HStack>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          </CardBody>
        </Card>

        <VStack spacing={4}>
          <Card bg={bgColor} borderWidth="1px" borderColor={borderColor} w="full">
            <CardHeader>
              <Text fontWeight="semibold">Top Gainers (24h)</Text>
            </CardHeader>
            <CardBody>
              <VStack spacing={3} align="stretch">
                {topGainers.map((gainer) => (
                  <HStack key={gainer.symbol} justify="space-between">
                    <HStack>
                      <Icon as={FiTrendingUp} color={greenColor} />
                      <Text fontWeight="semibold">{gainer.symbol}</Text>
                    </HStack>
                    <VStack align="end" spacing={0}>
                      <Text color={greenColor} fontWeight="semibold" fontSize="sm">{gainer.change}</Text>
                      <Text fontSize="xs" color={textColor}>{gainer.price}</Text>
                    </VStack>
                  </HStack>
                ))}
              </VStack>
            </CardBody>
          </Card>

          <Card bg={bgColor} borderWidth="1px" borderColor={borderColor} w="full">
            <CardHeader>
              <Text fontWeight="semibold">Top Losers (24h)</Text>
            </CardHeader>
            <CardBody>
              <VStack spacing={3} align="stretch">
                {topLosers.map((loser) => (
                  <HStack key={loser.symbol} justify="space-between">
                    <HStack>
                      <Icon as={FiTrendingDown} color={redColor} />
                      <Text fontWeight="semibold">{loser.symbol}</Text>
                    </HStack>
                    <VStack align="end" spacing={0}>
                      <Text color={redColor} fontWeight="semibold" fontSize="sm">{loser.change}</Text>
                      <Text fontSize="xs" color={textColor}>{loser.price}</Text>
                    </VStack>
                  </HStack>
                ))}
              </VStack>
            </CardBody>
          </Card>

          <Card bg={bgColor} borderWidth="1px" borderColor={borderColor} w="full">
            <CardHeader>
              <Text fontWeight="semibold">Trending</Text>
            </CardHeader>
            <CardBody>
              <VStack spacing={3} align="stretch">
                {['WIF', 'BONK', 'JTO'].map((symbol, i) => (
                  <HStack key={symbol} justify="space-between">
                    <HStack>
                      <Text color={textColor}>#{i + 1}</Text>
                      <Text fontWeight="semibold">{symbol}</Text>
                    </HStack>
                    <Icon as={FiStar} color="yellow.400" />
                  </HStack>
                ))}
              </VStack>
            </CardBody>
          </Card>
        </VStack>
      </Grid>
    </VStack>
  );
}