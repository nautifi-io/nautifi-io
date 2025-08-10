'use client';

import { Box, Grid, VStack, HStack, Text, Flex, Badge, Progress, Button, Icon, useColorModeValue, useToken, SimpleGrid, Heading, Card, CardBody, CardHeader } from '@chakra-ui/react';
import { FiTrendingUp, FiDollarSign, FiPercent, FiClock, FiArrowUpRight, FiArrowDownRight, FiInfo, FiActivity, FiBarChart2 } from 'react-icons/fi';
import StatsCard from '@/components/ui/StatsCard';
import ChartCard from '@/components/ui/ChartCard';
import GlassCard from '@/components/ui/GlassCard';
import { MotionBox } from '@/lib/motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

const portfolioData = [
  { time: '00:00', value: 68000 },
  { time: '04:00', value: 69200 },
  { time: '08:00', value: 71500 },
  { time: '12:00', value: 70800 },
  { time: '16:00', value: 73200 },
  { time: '20:00', value: 75600 },
  { time: '24:00', value: 76800 },
];

const allocationData = [
  { name: 'JLP', value: 36, color: '#8B5CF6' },
  { name: 'JTO', value: 25, color: '#3B82F6' },
  { name: 'USDC', value: 20, color: '#10B981' },
  { name: 'SOL', value: 12, color: '#F59E0B' },
  { name: 'Others', value: 7, color: '#6B7280' },
];

const rewardsData = [
  { day: 'Mon', rewards: 120 },
  { day: 'Tue', rewards: 180 },
  { day: 'Wed', rewards: 150 },
  { day: 'Thu', rewards: 220 },
  { day: 'Fri', rewards: 280 },
  { day: 'Sat', rewards: 350 },
  { day: 'Sun', rewards: 420 },
];

export default function DashboardPage() {
  const bgColor = useColorModeValue('white', 'gray.800');
  // Resolve Chakra tokens to real color values for non-Chakra components (e.g., Recharts)
  const borderToken = useColorModeValue('gray.200', 'whiteAlpha.300');
  const textToken = useColorModeValue('gray.600', 'gray.300');
  const greenToken = useColorModeValue('green.500', 'green.400');
  const redToken = useColorModeValue('red.500', 'red.400');
  const [borderColor, textColor, greenColor, redColor] = useToken('colors', [borderToken, textToken, greenToken, redToken]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <MotionBox
      as={VStack}
      spacing={8}
      align="stretch"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <MotionBox variants={itemVariants}>
        <Heading 
          size="lg" 
          mb={2}
          bgGradient="linear(to-r, brand.500, accent.blue)"
          bgClip="text"
        >
          Portfolio Overview
        </Heading>
        <Text color={textColor}>Track your investments and performance in real-time</Text>
      </MotionBox>

      <MotionBox variants={itemVariants}>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
          <StatsCard
            label="Total Supplied"
            value={68920}
            change={12.5}
            changeLabel="24h"
            icon={FiDollarSign}
            prefix="$"
            decimals={0}
            colorScheme="brand"
          />
          
          <StatsCard
            label="Total Borrowed"
            value={57720}
            change={8.3}
            changeLabel="24h"
            icon={FiTrendingUp}
            prefix="$"
            decimals={0}
            colorScheme="blue"
          />
          
          <StatsCard
            label="Utilization"
            value={83.75}
            suffix="%"
            icon={FiActivity}
            colorScheme="purple"
          />
          
          <StatsCard
            label="Supply APY"
            value={20.17}
            suffix="%"
            icon={FiPercent}
            colorScheme="green"
          />
        </SimpleGrid>
      </MotionBox>

      <MotionBox variants={itemVariants}>
        <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6}>
          <ChartCard
            title="Portfolio Value"
            subtitle="Last 24 hours performance"
            activeTimeframe="30D"
          >
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={portfolioData}>
                <defs>
                  <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={borderColor} opacity={0.3} />
                <XAxis 
                  dataKey="time" 
                  stroke={textColor}
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke={textColor}
                  style={{ fontSize: '12px' }}
                />
                <RechartsTooltip
                  contentStyle={{
                    background: useColorModeValue('rgba(255, 255, 255, 0.9)', 'rgba(26, 32, 46, 0.9)'),
                    border: '1px solid',
                    borderColor: borderColor,
                    borderRadius: '12px',
                    backdropFilter: 'blur(10px)',
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#8B5CF6" 
                  fillOpacity={1} 
                  fill="url(#portfolioGradient)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <GlassCard p={0}>
            <Box p={6} pb={4}>
              <Text fontWeight="semibold" fontSize="lg">Asset Allocation</Text>
            </Box>
            <Box px={6} pb={6}>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
            <VStack spacing={2} mt={4}>
              {allocationData.map((item) => (
                <HStack key={item.name} justify="space-between" w="full">
                  <HStack>
                    <Box w={3} h={3} bg={item.color} borderRadius="full" />
                    <Text fontSize="sm">{item.name}</Text>
                  </HStack>
                  <Text fontSize="sm" fontWeight="semibold">{item.value}%</Text>
                </HStack>
              ))}
            </VStack>
            </Box>
          </GlassCard>
        </Grid>
      </MotionBox>

      <MotionBox variants={itemVariants}>
        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6}>
          <ChartCard
            title="Weekly Rewards"
            rightElement={
              <Badge 
                colorScheme="purple" 
                px={3} 
                py={1} 
                borderRadius="full"
                fontSize="sm"
              >
                +$376.20 this week
              </Badge>
            }
          >
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={rewardsData}>
                <CartesianGrid strokeDasharray="3 3" stroke={borderColor} />
                <XAxis dataKey="day" stroke={textColor} />
                <YAxis stroke={textColor} />
                <RechartsTooltip />
                <Bar dataKey="rewards" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <GlassCard>
            <Text fontWeight="semibold" fontSize="lg" mb={4}>Active Positions</Text>
            <VStack spacing={3} align="stretch">
              <MotionBox
                as={GlassCard}
                p={4}
                variant="light"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <HStack justify="space-between" mb={2}>
                  <HStack>
                    <Badge 
                      colorScheme="green" 
                      px={3} 
                      py={1} 
                      borderRadius="full"
                    >
                      Long
                    </Badge>
                    <Text fontWeight="semibold">SOL-USDC</Text>
                  </HStack>
                  <Text color={greenColor} fontWeight="bold" fontSize="lg">
                    +12.5%
                  </Text>
                </HStack>
                <HStack justify="space-between" fontSize="sm" color={textColor}>
                  <HStack>
                    <Text>Leverage:</Text>
                    <Text fontWeight="semibold">3.2x</Text>
                  </HStack>
                  <Text fontWeight="semibold" fontSize="md">$24,500</Text>
                </HStack>
              </MotionBox>

              <Box p={3} borderWidth="1px" borderColor={borderColor} borderRadius="lg">
                <HStack justify="space-between" mb={2}>
                  <HStack>
                    <Badge colorScheme="green">Long</Badge>
                    <Text fontWeight="semibold">JTO-USDC</Text>
                  </HStack>
                  <Text color={greenColor} fontWeight="semibold">+8.3%</Text>
                </HStack>
                <HStack justify="space-between" fontSize="sm" color={textColor}>
                  <Text>Leverage: 2.5x</Text>
                  <Text>$18,200</Text>
                </HStack>
              </Box>

              <Box p={3} borderWidth="1px" borderColor={borderColor} borderRadius="lg">
                <HStack justify="space-between" mb={2}>
                  <HStack>
                    <Badge colorScheme="red">Short</Badge>
                    <Text fontWeight="semibold">BONK-USDC</Text>
                  </HStack>
                  <Text color={redColor} fontWeight="semibold">-3.2%</Text>
                </HStack>
                <HStack justify="space-between" fontSize="sm" color={textColor}>
                  <Text>Leverage: 1.8x</Text>
                  <Text>$12,300</Text>
                </HStack>
              </Box>
            </VStack>
          </GlassCard>
        </Grid>
      </MotionBox>

      <MotionBox variants={itemVariants}>
        <GlassCard>
          <HStack justify="space-between" mb={4}>
            <Text fontWeight="semibold" fontSize="lg">Recent Transactions</Text>
            <Button 
              size="sm" 
              variant="ghost"
              borderRadius="xl"
              _hover={{ bg: useColorModeValue('gray.100', 'whiteAlpha.100') }}
            >
              View All
            </Button>
          </HStack>
          <VStack spacing={3} align="stretch">
            {[
              { type: 'Supply', asset: 'USDC', amount: '$5,000', time: '2 hours ago', status: 'success' },
              { type: 'Borrow', asset: 'SOL', amount: '120 SOL', time: '5 hours ago', status: 'success' },
              { type: 'Repay', asset: 'JTO', amount: '250 JTO', time: '1 day ago', status: 'success' },
              { type: 'Withdraw', asset: 'USDC', amount: '$2,500', time: '2 days ago', status: 'success' },
            ].map((tx, i) => (
              <HStack key={i} justify="space-between" p={3} borderWidth="1px" borderColor={borderColor} borderRadius="lg">
                <HStack>
                  <Icon as={tx.type === 'Supply' || tx.type === 'Borrow' ? FiArrowUpRight : FiArrowDownRight} 
                        color={tx.type === 'Supply' || tx.type === 'Repay' ? greenColor : 'orange.400'} />
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="semibold">{tx.type} {tx.asset}</Text>
                    <Text fontSize="sm" color={textColor}>{tx.time}</Text>
                  </VStack>
                </HStack>
                <VStack align="end" spacing={0}>
                  <Text fontWeight="semibold">{tx.amount}</Text>
                  <Badge colorScheme="green" variant="subtle">Completed</Badge>
                </VStack>
              </HStack>
            ))}
          </VStack>
        </GlassCard>
      </MotionBox>
    </MotionBox>
  );
}