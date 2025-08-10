'use client';

import { Box, Grid, VStack, HStack, Text, Card, CardBody, CardHeader, Button, Icon, useColorModeValue, SimpleGrid, Heading, Badge, Slider, SliderTrack, SliderFilledTrack, SliderThumb, NumberInput, NumberInputField, NumberInputStepper, NumberIncrementStepper, NumberDecrementStepper, Select, FormControl, FormLabel, Stat, StatLabel, StatNumber, StatHelpText, Table, Thead, Tbody, Tr, Th, Td, TableContainer } from '@chakra-ui/react';
import { FiTrendingUp, FiArrowUp, FiArrowDown, FiTarget, FiShield, FiAlertTriangle } from 'react-icons/fi';
import { useState } from 'react';

const leverageStrategies = [
  { name: 'Conservative', multiplier: '2x', risk: 'Low', apy: '15-25%', description: 'Stable returns with minimal risk' },
  { name: 'Moderate', multiplier: '3x', risk: 'Medium', apy: '25-40%', description: 'Balanced risk and reward' },
  { name: 'Aggressive', multiplier: '5x', risk: 'High', apy: '40-80%', description: 'Maximum returns with higher risk' },
];

const activePositions = [
  { pair: 'SOL/USDC', type: 'Long', leverage: '3.2x', entry: '$98.45', current: '$105.23', pnl: '+$2,340', pnlPercent: '+6.8%', health: 82 },
  { pair: 'JTO/USDC', type: 'Long', leverage: '2.8x', entry: '$3.12', current: '$3.89', pnl: '+$1,580', pnlPercent: '+24.6%', health: 88 },
  { pair: 'JUP/USDC', type: 'Short', leverage: '2.1x', entry: '$1.45', current: '$1.23', pnl: '+$890', pnlPercent: '+15.2%', health: 76 },
];

export default function LeveragePage() {
  const [selectedAsset, setSelectedAsset] = useState('SOL');
  const [leverage, setLeverage] = useState(2);
  const [amount, setAmount] = useState(1000);
  const [positionType, setPositionType] = useState('long');
  
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const textColor = useColorModeValue('gray.600', 'gray.400');
  const greenColor = useColorModeValue('green.500', 'green.400');
  const redColor = useColorModeValue('red.500', 'red.400');

  const calculateProjectedReturns = () => {
    const baseReturn = 0.08; // 8% base return
    const leverageMultiplier = leverage;
    const projectedReturn = (baseReturn * leverageMultiplier * amount).toFixed(2);
    return projectedReturn;
  };

  const getRiskLevel = () => {
    if (leverage <= 2) return { level: 'Low', color: 'green' };
    if (leverage <= 3) return { level: 'Medium', color: 'yellow' };
    return { level: 'High', color: 'red' };
  };

  return (
    <VStack spacing={6} align="stretch">
      <Box>
        <Heading size="lg" mb={2}>Leverage Trading</Heading>
        <Text color={textColor}>Amplify your positions with smart leverage</Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
        {leverageStrategies.map((strategy) => (
          <Card key={strategy.name} bg={bgColor} borderWidth="1px" borderColor={borderColor}>
            <CardBody>
              <VStack align="start" spacing={3}>
                <HStack justify="space-between" w="full">
                  <Text fontWeight="semibold" fontSize="lg">{strategy.name}</Text>
                  <Badge colorScheme={strategy.risk === 'Low' ? 'green' : strategy.risk === 'Medium' ? 'yellow' : 'red'}>
                    {strategy.risk} Risk
                  </Badge>
                </HStack>
                <Text fontSize="2xl" fontWeight="bold" color={greenColor}>{strategy.multiplier}</Text>
                <Text fontSize="sm" color={textColor}>{strategy.description}</Text>
                <HStack justify="space-between" w="full">
                  <Text fontSize="sm" color={textColor}>Expected APY</Text>
                  <Text fontWeight="semibold" color={greenColor}>{strategy.apy}</Text>
                </HStack>
                <Button size="sm" colorScheme="purple" w="full">Select Strategy</Button>
              </VStack>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>

      <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardHeader>
            <Text fontWeight="semibold" fontSize="lg">Create Position</Text>
          </CardHeader>
          <CardBody>
            <VStack spacing={4} align="stretch">
              <HStack spacing={2}>
                <Button 
                  size="sm" 
                  colorScheme={positionType === 'long' ? 'green' : 'gray'} 
                  variant={positionType === 'long' ? 'solid' : 'outline'}
                  onClick={() => setPositionType('long')}
                  leftIcon={<FiArrowUp />}
                >
                  Long
                </Button>
                <Button 
                  size="sm" 
                  colorScheme={positionType === 'short' ? 'red' : 'gray'} 
                  variant={positionType === 'short' ? 'solid' : 'outline'}
                  onClick={() => setPositionType('short')}
                  leftIcon={<FiArrowDown />}
                >
                  Short
                </Button>
              </HStack>

              <FormControl>
                <FormLabel>Asset Pair</FormLabel>
                <Select value={selectedAsset} onChange={(e) => setSelectedAsset(e.target.value)}>
                  <option value="SOL">SOL/USDC</option>
                  <option value="JTO">JTO/USDC</option>
                  <option value="JUP">JUP/USDC</option>
                  <option value="BONK">BONK/USDC</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel>Position Size (USDC)</FormLabel>
                <NumberInput value={amount} onChange={(valueString) => setAmount(parseFloat(valueString) || 0)} min={100} max={100000}>
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
              </FormControl>

              <FormControl>
                <FormLabel>Leverage: {leverage}x</FormLabel>
                <Slider value={leverage} onChange={setLeverage} min={1} max={5} step={0.1}>
                  <SliderTrack>
                    <SliderFilledTrack bg={getRiskLevel().color + '.400'} />
                  </SliderTrack>
                  <SliderThumb />
                </Slider>
                <HStack justify="space-between" fontSize="xs" color={textColor} mt={1}>
                  <Text>1x</Text>
                  <Text>5x</Text>
                </HStack>
              </FormControl>

              <Box p={3} bg={useColorModeValue('gray.50', 'gray.900')} borderRadius="lg">
                <VStack spacing={2} align="stretch">
                  <HStack justify="space-between">
                    <Text fontSize="sm" color={textColor}>Risk Level</Text>
                    <Badge colorScheme={getRiskLevel().color}>{getRiskLevel().level}</Badge>
                  </HStack>
                  <HStack justify="space-between">
                    <Text fontSize="sm" color={textColor}>Total Position</Text>
                    <Text fontWeight="semibold">${(amount * leverage).toLocaleString()}</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text fontSize="sm" color={textColor}>Projected Returns (30d)</Text>
                    <Text fontWeight="semibold" color={greenColor}>+${calculateProjectedReturns()}</Text>
                  </HStack>
                </VStack>
              </Box>

              <Button 
                colorScheme={positionType === 'long' ? 'green' : 'red'} 
                size="lg"
                leftIcon={<Icon as={positionType === 'long' ? FiTrendingUp : FiArrowDown} />}
              >
                Open {positionType === 'long' ? 'Long' : 'Short'} Position
              </Button>
            </VStack>
          </CardBody>
        </Card>

        <VStack spacing={4}>
          <Card bg={bgColor} borderWidth="1px" borderColor={borderColor} w="full">
            <CardHeader>
              <HStack justify="space-between">
                <Text fontWeight="semibold">Portfolio Health</Text>
                <Icon as={FiShield} color={greenColor} />
              </HStack>
            </CardHeader>
            <CardBody>
              <VStack spacing={3} align="stretch">
                <Stat>
                  <StatLabel>Health Factor</StatLabel>
                  <StatNumber fontSize="2xl" color={greenColor}>2.34</StatNumber>
                  <StatHelpText>Safe range: &gt; 1.50</StatHelpText>
                </Stat>
                <Box>
                  <Text fontSize="sm" color={textColor} mb={2}>Liquidation Risk</Text>
                  <HStack>
                    <Text fontSize="xs" color={textColor}>Safe</Text>
                    <Box flex={1} bg="gray.200" h={2} borderRadius="full">
                      <Box bg="green.400" h={2} borderRadius="full" w="25%" />
                    </Box>
                    <Text fontSize="xs" color={textColor}>Risk</Text>
                  </HStack>
                </Box>
              </VStack>
            </CardBody>
          </Card>

          <Card bg={bgColor} borderWidth="1px" borderColor={borderColor} w="full">
            <CardHeader>
              <Text fontWeight="semibold">Risk Management</Text>
            </CardHeader>
            <CardBody>
              <VStack spacing={3} align="stretch">
                <HStack justify="space-between">
                  <HStack>
                    <Icon as={FiTarget} color="blue.400" />
                    <Text fontSize="sm">Take Profit</Text>
                  </HStack>
                  <Button size="xs" variant="outline">Set</Button>
                </HStack>
                <HStack justify="space-between">
                  <HStack>
                    <Icon as={FiAlertTriangle} color="red.400" />
                    <Text fontSize="sm">Stop Loss</Text>
                  </HStack>
                  <Button size="xs" variant="outline">Set</Button>
                </HStack>
                <HStack justify="space-between">
                  <HStack>
                    <Icon as={FiShield} color="green.400" />
                    <Text fontSize="sm">Auto Rebalance</Text>
                  </HStack>
                  <Button size="xs" variant="outline">Enable</Button>
                </HStack>
              </VStack>
            </CardBody>
          </Card>
        </VStack>
      </Grid>

      <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
        <CardHeader>
          <HStack justify="space-between">
            <Text fontWeight="semibold" fontSize="lg">Active Positions</Text>
            <Badge colorScheme="purple">{activePositions.length} positions</Badge>
          </HStack>
        </CardHeader>
        <CardBody>
          <TableContainer>
            <Table variant="simple" size="sm">
              <Thead>
                <Tr>
                  <Th>Pair</Th>
                  <Th>Type</Th>
                  <Th>Leverage</Th>
                  <Th isNumeric>Entry Price</Th>
                  <Th isNumeric>Current Price</Th>
                  <Th isNumeric>PnL</Th>
                  <Th>Health</Th>
                  <Th>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {activePositions.map((position, i) => (
                  <Tr key={i}>
                    <Td fontWeight="semibold">{position.pair}</Td>
                    <Td>
                      <Badge colorScheme={position.type === 'Long' ? 'green' : 'red'}>
                        {position.type}
                      </Badge>
                    </Td>
                    <Td>{position.leverage}</Td>
                    <Td isNumeric>{position.entry}</Td>
                    <Td isNumeric>{position.current}</Td>
                    <Td isNumeric>
                      <VStack spacing={0} align="end">
                        <Text color={greenColor} fontWeight="semibold">{position.pnl}</Text>
                        <Text fontSize="xs" color={greenColor}>{position.pnlPercent}</Text>
                      </VStack>
                    </Td>
                    <Td>
                      <HStack>
                        <Box w="60px" h="6px" bg="gray.200" borderRadius="full">
                          <Box 
                            w={`${position.health}%`} 
                            h="full" 
                            bg={position.health > 70 ? 'green.400' : position.health > 50 ? 'yellow.400' : 'red.400'} 
                            borderRadius="full" 
                          />
                        </Box>
                        <Text fontSize="xs">{position.health}%</Text>
                      </HStack>
                    </Td>
                    <Td>
                      <HStack spacing={1}>
                        <Button size="xs" variant="outline">Manage</Button>
                        <Button size="xs" variant="ghost" colorScheme="red">Close</Button>
                      </HStack>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        </CardBody>
      </Card>
    </VStack>
  );
}