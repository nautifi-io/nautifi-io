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
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Progress,
  Badge,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  CircularProgress,
  CircularProgressLabel,
  useColorModeValue,
} from '@chakra-ui/react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { MotionBox } from '@/lib/motion';

const portfolioData = [
  { name: 'USDC', value: 45, color: '#4F46E5' },
  { name: 'WAL', value: 30, color: '#059669' },
  { name: 'BUCK', value: 15, color: '#DC2626' },
  { name: 'SUI', value: 10, color: '#7C3AED' },
];

const yieldHistory = [
  { date: '1/1', yield: 28.5 },
  { date: '1/8', yield: 32.1 },
  { date: '1/15', yield: 35.8 },
  { date: '1/22', yield: 38.2 },
  { date: '1/29', yield: 42.3 },
  { date: '2/5', yield: 45.6 },
  { date: '2/12', yield: 48.9 },
];

const recentOperations = [
  { type: 'Loop', protocol: 'Navi', amount: '2,500 USDC', status: 'Success', time: '2m ago' },
  { type: 'Adjust', protocol: 'Scallop', amount: '1,200 WAL', status: 'Success', time: '15m ago' },
  { type: 'Exit', protocol: 'Bucket', amount: '800 BUCK', status: 'Success', time: '1h ago' },
  { type: 'Loop', protocol: 'Navi', amount: '3,000 USDC', status: 'Pending', time: '2h ago' },
];

export default function DashboardPreview() {
  // Move useColorModeValue calls to top level
  const labelColor = useColorModeValue('gray.600', 'gray.400');
  const textColor = useColorModeValue('gray.700', 'gray.300');
  const descriptionColor = useColorModeValue('gray.600', 'gray.300');
  const headingColor = useColorModeValue('gray.800', 'gray.200');
  const subTextColor = useColorModeValue('gray.700', 'gray.300');

  return (
    <Box id="app" py={{ base: 16, md: 24 }} position="relative" overflow="hidden">
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg="radial-gradient(circle at 60% 40%, rgba(79, 70, 229, 0.06) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(34, 211, 238, 0.06) 0%, transparent 60%)"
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
            📊 Dashboard Preview
          </Heading>
          <Text
            fontSize={{ base: 'lg', md: 'xl' }}
            color={descriptionColor}
            maxW="700px"
            mx="auto"
            lineHeight="1.6"
          >
            Get a glimpse of the comprehensive dashboard you&apos;ll have access to for monitoring 
            your positions and optimizing your DeFi strategy
          </Text>
        </MotionBox>

        <MotionBox
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          mb={12}
        >
          <Grid templateColumns={{ base: '1fr', md: 'repeat(4, 1fr)' }} gap={6}>
            {[
              { label: 'Total Portfolio', value: '$156,420', change: '+12.5%', color: 'green' },
              { label: 'Current APY', value: '48.9%', change: '+3.2%', color: 'blue' },
              { label: 'Active Loops', value: '7', change: '+2', color: 'purple' },
              { label: 'Risk Score', value: 'Medium', change: 'Stable', color: 'orange' },
            ].map((stat, index) => (
              <MotionBox
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <Box className="glass-effect" p={6} borderRadius="xl" h="full">
                  <Stat>
                    <StatLabel fontSize="sm" color={labelColor}>{stat.label}</StatLabel>
                    <StatNumber fontSize="2xl" className="gradient-text">
                      {stat.value}
                    </StatNumber>
                    <StatHelpText>
                      <StatArrow type="increase" />
                      {stat.change}
                    </StatHelpText>
                  </Stat>
                </Box>
              </MotionBox>
            ))}
          </Grid>
        </MotionBox>

        <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={8} mb={12}>
          <GridItem>
            <MotionBox
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Box className="glass-effect" p={8} borderRadius="2xl" h="400px">
                <VStack spacing={4} h="full">
                  <HStack justify="space-between" w="full">
                    <Heading size="md" color="white">📈 Yield Performance</Heading>
                    <Badge colorScheme="green" variant="solid">Live Data</Badge>
                  </HStack>
                  
                  <Box w="full" h="300px">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={yieldHistory}>
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                        <Tooltip 
                          contentStyle={{ 
                            background: 'rgba(28, 29, 47, 0.95)', 
                            border: '1px solid #4A5568', 
                            borderRadius: '8px',
                            color: '#fff'
                          }} 
                        />
                        <Line 
                          type="monotone" 
                          dataKey="yield" 
                          stroke="#00FFC2" 
                          strokeWidth={3}
                          dot={{ fill: '#00FFC2', strokeWidth: 2, r: 4 }}
                          activeDot={{ r: 6, fill: '#00FFC2' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </VStack>
              </Box>
            </MotionBox>
          </GridItem>

          <GridItem>
            <MotionBox
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Box className="glass-effect" p={8} borderRadius="2xl" h="400px">
                <VStack spacing={4} h="full">
                  <Heading size="md" color="white" mb={2}>🥧 Asset Allocation</Heading>
                  
                  <Box w="full" h="200px">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={portfolioData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={80}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {portfolioData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            background: 'rgba(28, 29, 47, 0.95)', 
                            border: '1px solid #4A5568', 
                            borderRadius: '8px',
                            color: '#fff'
                          }} 
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                  
                  <VStack spacing={2} w="full">
                    {portfolioData.map((asset, index) => (
                      <HStack key={asset.name} justify="space-between" w="full">
                        <HStack spacing={2}>
                          <Box w={3} h={3} bg={asset.color} borderRadius="full" />
                          <Text fontSize="sm" color={textColor}>{asset.name}</Text>
                        </HStack>
                        <Text fontSize="sm" fontWeight="semibold" color="white">
                          {asset.value}%
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </VStack>
              </Box>
            </MotionBox>
          </GridItem>
        </Grid>

        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={8}>
          <GridItem>
            <MotionBox
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Box className="glass-effect" p={8} borderRadius="2xl">
                <VStack spacing={6} align="start">
                  <HStack justify="space-between" w="full">
                    <Heading size="md" color="white">🔄 Recent Operations</Heading>
                    <Badge colorScheme="blue" variant="outline">Last 24h</Badge>
                  </HStack>
                  
                  <TableContainer w="full">
                    <Table variant="simple" size="sm">
                      <Thead>
                        <Tr>
                          <Th color={labelColor} fontSize="xs">Action</Th>
                          <Th color={labelColor} fontSize="xs">Protocol</Th>
                          <Th color={labelColor} fontSize="xs">Amount</Th>
                          <Th color={labelColor} fontSize="xs">Status</Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {recentOperations.map((op, index) => (
                          <Tr key={index}>
                            <Td color={textColor} fontSize="sm">{op.type}</Td>
                            <Td color={textColor} fontSize="sm">{op.protocol}</Td>
                            <Td color={textColor} fontSize="sm">{op.amount}</Td>
                            <Td>
                              <Badge 
                                colorScheme={op.status === 'Success' ? 'green' : 'yellow'}
                                variant="solid"
                                size="sm"
                              >
                                {op.status}
                              </Badge>
                            </Td>
                          </Tr>
                        ))}
                      </Tbody>
                    </Table>
                  </TableContainer>
                </VStack>
              </Box>
            </MotionBox>
          </GridItem>

          <GridItem>
            <MotionBox
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <Box className="glass-effect" p={8} borderRadius="2xl">
                <VStack spacing={6}>
                  <HStack justify="space-between" w="full">
                    <Heading size="md" color="white">⚠️ Risk Monitoring</Heading>
                    <Badge colorScheme="green" variant="solid">Healthy</Badge>
                  </HStack>
                  
                  <Grid templateColumns="1fr 1fr" gap={6} w="full">
                    <VStack spacing={2}>
                      <Text fontSize="sm" color={labelColor}>Overall LTV</Text>
                      <CircularProgress 
                        value={68} 
                        size="80px" 
                        color="green.400"
                        trackColor="gray.700"
                        thickness={8}
                      >
                        <CircularProgressLabel fontSize="sm" fontWeight="bold">
                          68%
                        </CircularProgressLabel>
                      </CircularProgress>
                      <Text fontSize="xs" color="green.400">Safe Zone</Text>
                    </VStack>
                    
                    <VStack spacing={2}>
                      <Text fontSize="sm" color={labelColor}>Liquidation Risk</Text>
                      <CircularProgress 
                        value={22} 
                        size="80px" 
                        color="orange.400"
                        trackColor="gray.700"
                        thickness={8}
                      >
                        <CircularProgressLabel fontSize="sm" fontWeight="bold">
                          22%
                        </CircularProgressLabel>
                      </CircularProgress>
                      <Text fontSize="xs" color="orange.400">Low Risk</Text>
                    </VStack>
                  </Grid>
                  
                  <VStack spacing={3} w="full">
                    <HStack justify="space-between" w="full">
                      <Text fontSize="sm" color={labelColor}>Health Factor</Text>
                      <Text fontSize="sm" fontWeight="semibold" color="green.400">2.35</Text>
                    </HStack>
                    <Progress value={78} size="sm" colorScheme="green" borderRadius="full" w="full" />
                    
                    <HStack justify="space-between" w="full">
                      <Text fontSize="sm" color={labelColor}>Auto-Adjust</Text>
                      <Badge colorScheme="green" variant="solid" size="sm">Active</Badge>
                    </HStack>
                  </VStack>
                </VStack>
              </Box>
            </MotionBox>
          </GridItem>
        </Grid>

        <MotionBox
          mt={{ base: 12, md: 16 }}
          textAlign="center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Box
            className="glass-effect"
            p={{ base: 6, md: 8 }}
            borderRadius="2xl"
            bg="linear-gradient(135deg, rgba(79, 70, 229, 0.05), rgba(34, 211, 238, 0.05))"
            border="1px solid"
            borderColor="neon.blue"
          >
            <Text
              fontSize={{ base: 'md', md: 'lg' }}
              color={headingColor}
              mb={2}
              fontWeight="semibold"
            >
              🚀 Coming Soon
            </Text>
            <Text color={subTextColor} fontSize={{ base: 'sm', md: 'md' }}>
              This comprehensive dashboard will be available in the full NautiFi app launch. 
              Track positions, monitor yields, and manage risk all in one intuitive interface.
            </Text>
          </Box>
        </MotionBox>
      </Container>
    </Box>
  );
}