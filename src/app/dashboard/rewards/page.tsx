'use client';

import { Box, Grid, VStack, HStack, Text, Card, CardBody, CardHeader, Badge, Button, Icon, useColorModeValue, useToken, SimpleGrid, Heading, Progress, Tabs, TabList, Tab, TabPanels, TabPanel, Stat, StatLabel, StatNumber, StatHelpText, StatArrow, Avatar, AvatarGroup, Divider, Flex, IconButton, Tooltip as ChakraTooltip } from '@chakra-ui/react';
import { FiGift, FiTrendingUp, FiDollarSign, FiClock, FiInfo, FiExternalLink, FiCopy, FiCheck } from 'react-icons/fi';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { useState } from 'react';

const rewardsHistory = [
  { date: 'Mon', earned: 45, claimed: 40, pending: 5 },
  { date: 'Tue', earned: 52, claimed: 45, pending: 7 },
  { date: 'Wed', earned: 48, claimed: 42, pending: 6 },
  { date: 'Thu', earned: 65, claimed: 58, pending: 7 },
  { date: 'Fri', earned: 72, claimed: 65, pending: 7 },
  { date: 'Sat', earned: 88, claimed: 78, pending: 10 },
  { date: 'Sun', earned: 95, claimed: 82, pending: 13 },
];

const rewardsSources = [
  { source: 'Supply APY', amount: 178.45, percentage: 42, color: '#8B5CF6' },
  { source: 'Incentives', amount: 132.20, percentage: 31, color: '#3B82F6' },
  { source: 'Referrals', amount: 65.89, percentage: 15, color: '#10B981' },
  { source: 'Staking', amount: 51.12, percentage: 12, color: '#F59E0B' },
];

const pendingRewards = [
  { protocol: 'Kamino', token: 'KMNO', amount: 45.23, usdValue: 156.78, claimable: true },
  { protocol: 'Solend', token: 'SLND', amount: 82.45, usdValue: 98.34, claimable: true },
  { protocol: 'MarginFi', token: 'MFI', amount: 120.00, usdValue: 234.50, claimable: false, unlockTime: '2 days' },
  { protocol: 'Drift', token: 'DRIFT', amount: 28.90, usdValue: 67.23, claimable: true },
];

const achievements = [
  { title: 'Early Adopter', description: 'Joined in first month', icon: '🏆', completed: true },
  { title: 'Whale Status', description: 'Supply over $100k', icon: '🐋', completed: true },
  { title: 'DeFi Master', description: 'Use 5+ protocols', icon: '🎯', completed: false, progress: 60 },
  { title: 'Yield Hunter', description: 'Earn 1000+ in rewards', icon: '💎', completed: false, progress: 85 },
];

export default function RewardsPage() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderToken = useColorModeValue('gray.200', 'whiteAlpha.300');
  const textToken = useColorModeValue('gray.600', 'gray.300');
  const greenToken = useColorModeValue('green.500', 'green.400');
  const [borderColor, textColor, greenColor] = useToken('colors', [borderToken, textToken, greenToken]);
  const purpleGradient = useColorModeValue('linear(to-r, purple.400, purple.600)', 'linear(to-r, purple.500, purple.700)');

  const handleCopyAddress = () => {
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <VStack spacing={6} align="stretch">
      <Box>
        <Heading size="lg" mb={2}>Rewards & Earnings</Heading>
        <Text color={textColor}>Track and claim your DeFi rewards</Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Total Earned</StatLabel>
              <StatNumber fontSize="2xl">$1,842.56</StatNumber>
              <StatHelpText>
                <StatArrow type="increase" />
                23.5% this month
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Pending Rewards</StatLabel>
              <StatNumber fontSize="2xl">$556.85</StatNumber>
              <StatHelpText>
                <Button size="xs" colorScheme="purple">Claim All</Button>
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Weekly Earnings</StatLabel>
              <StatNumber fontSize="2xl">$376.20</StatNumber>
              <StatHelpText>
                <StatArrow type="increase" />
                15.8% vs last week
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>APY Boost</StatLabel>
              <StatNumber fontSize="2xl" color={greenColor}>+4.2%</StatNumber>
              <StatHelpText>
                From incentives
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
            Overview
          </Tab>
          <Tab
            _selected={{ bg: bgColor, color: 'purple.500', shadow: 'sm', borderRadius: 'lg' }}
            px={6}
            py={3}
            borderRadius="lg"
            fontWeight="medium"
            transition="all 0.2s"
          >
            Pending Rewards
          </Tab>
          <Tab
            _selected={{ bg: bgColor, color: 'purple.500', shadow: 'sm', borderRadius: 'lg' }}
            px={6}
            py={3}
            borderRadius="lg"
            fontWeight="medium"
            transition="all 0.2s"
          >
            History
          </Tab>
          <Tab
            _selected={{ bg: bgColor, color: 'purple.500', shadow: 'sm', borderRadius: 'lg' }}
            px={6}
            py={3}
            borderRadius="lg"
            fontWeight="medium"
            transition="all 0.2s"
          >
            Achievements
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6}>
              <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
                <CardHeader>
                  <HStack justify="space-between">
                    <Text fontWeight="semibold" fontSize="lg">Rewards Trend</Text>
                    <HStack>
                      <Button size="sm" variant="ghost">7D</Button>
                      <Button size="sm" variant="solid" colorScheme="purple">30D</Button>
                      <Button size="sm" variant="ghost">90D</Button>
                    </HStack>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={rewardsHistory}>
                      <defs>
                        <linearGradient id="earnedGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="claimedGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={borderColor} />
                      <XAxis dataKey="date" stroke={textColor} />
                      <YAxis stroke={textColor} />
                      <RechartsTooltip />
                      <Area type="monotone" dataKey="earned" stroke="#8B5CF6" fill="url(#earnedGradient)" strokeWidth={2} />
                      <Area type="monotone" dataKey="claimed" stroke="#10B981" fill="url(#claimedGradient)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardBody>
              </Card>

              <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
                <CardHeader>
                  <Text fontWeight="semibold" fontSize="lg">Rewards Sources</Text>
                </CardHeader>
                <CardBody>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={rewardsSources}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        dataKey="percentage"
                      >
                        {rewardsSources.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <VStack spacing={2} mt={4}>
                    {rewardsSources.map((source) => (
                      <HStack key={source.source} justify="space-between" w="full">
                        <HStack>
                          <Box w={3} h={3} bg={source.color} borderRadius="full" />
                          <Text fontSize="sm">{source.source}</Text>
                        </HStack>
                        <VStack align="end" spacing={0}>
                          <Text fontSize="sm" fontWeight="semibold">${source.amount}</Text>
                          <Text fontSize="xs" color={textColor}>{source.percentage}%</Text>
                        </VStack>
                      </HStack>
                    ))}
                  </VStack>
                </CardBody>
              </Card>
            </Grid>
          </TabPanel>

          <TabPanel>
            <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
              <CardHeader>
                <HStack justify="space-between">
                  <Text fontWeight="semibold" fontSize="lg">Claimable Rewards</Text>
                  <Button size="sm" colorScheme="purple" leftIcon={<FiGift />}>
                    Claim All Available
                  </Button>
                </HStack>
              </CardHeader>
              <CardBody>
                <VStack spacing={4} align="stretch">
                  {pendingRewards.map((reward, i) => (
                    <Box key={i} p={4} borderWidth="1px" borderColor={borderColor} borderRadius="lg">
                      <HStack justify="space-between" mb={3}>
                        <HStack>
                          <Avatar size="sm" name={reward.protocol} />
                          <VStack align="start" spacing={0}>
                            <Text fontWeight="semibold">{reward.protocol}</Text>
                            <HStack spacing={1}>
                              <Badge colorScheme="purple" variant="subtle">{reward.token}</Badge>
                              <Text fontSize="sm" color={textColor}>{reward.amount} tokens</Text>
                            </HStack>
                          </VStack>
                        </HStack>
                        <VStack align="end" spacing={0}>
                          <Text fontWeight="semibold" fontSize="lg">${reward.usdValue}</Text>
                          {!reward.claimable && (
                            <HStack spacing={1}>
                              <Icon as={FiClock} boxSize={3} color={textColor} />
                              <Text fontSize="xs" color={textColor}>Unlocks in {reward.unlockTime}</Text>
                            </HStack>
                          )}
                        </VStack>
                      </HStack>
                      <Button 
                        size="sm" 
                        w="full" 
                        colorScheme={reward.claimable ? "purple" : "gray"}
                        isDisabled={!reward.claimable}
                      >
                        {reward.claimable ? 'Claim Reward' : `Locked (${reward.unlockTime})`}
                      </Button>
                    </Box>
                  ))}
                </VStack>
              </CardBody>
            </Card>
          </TabPanel>

          <TabPanel>
            <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
              <CardHeader>
                <Text fontWeight="semibold" fontSize="lg">Rewards History</Text>
              </CardHeader>
              <CardBody>
                <VStack spacing={3} align="stretch">
                  {[
                    { date: '2024-01-15', type: 'Supply APY', protocol: 'Kamino', amount: 45.23, status: 'claimed' },
                    { date: '2024-01-14', type: 'Incentive', protocol: 'Solend', amount: 82.45, status: 'claimed' },
                    { date: '2024-01-13', type: 'Referral', protocol: 'NautiFi', amount: 25.00, status: 'claimed' },
                    { date: '2024-01-12', type: 'Staking', protocol: 'Drift', amount: 18.90, status: 'pending' },
                    { date: '2024-01-11', type: 'Supply APY', protocol: 'MarginFi', amount: 62.34, status: 'claimed' },
                  ].map((item, i) => (
                    <HStack key={i} justify="space-between" p={3} borderWidth="1px" borderColor={borderColor} borderRadius="lg">
                      <HStack>
                        <VStack align="start" spacing={0}>
                          <HStack>
                            <Text fontWeight="semibold">{item.type}</Text>
                            <Badge colorScheme="purple" variant="subtle" size="sm">{item.protocol}</Badge>
                          </HStack>
                          <Text fontSize="sm" color={textColor}>{item.date}</Text>
                        </VStack>
                      </HStack>
                      <VStack align="end" spacing={0}>
                        <Text fontWeight="semibold">${item.amount}</Text>
                        <Badge 
                          colorScheme={item.status === 'claimed' ? 'green' : 'yellow'} 
                          variant="subtle"
                        >
                          {item.status}
                        </Badge>
                      </VStack>
                    </HStack>
                  ))}
                </VStack>
              </CardBody>
            </Card>
          </TabPanel>

          <TabPanel>
            <Grid templateColumns={{ base: '1fr', lg: 'repeat(2, 1fr)' }} gap={6}>
              {achievements.map((achievement, i) => (
                <Card key={i} bg={bgColor} borderWidth="1px" borderColor={borderColor}>
                  <CardBody>
                    <HStack justify="space-between" mb={3}>
                      <HStack>
                        <Text fontSize="2xl">{achievement.icon}</Text>
                        <VStack align="start" spacing={0}>
                          <Text fontWeight="semibold">{achievement.title}</Text>
                          <Text fontSize="sm" color={textColor}>{achievement.description}</Text>
                        </VStack>
                      </HStack>
                      {achievement.completed ? (
                        <Badge colorScheme="green" variant="solid">Completed</Badge>
                      ) : (
                        <Badge colorScheme="yellow" variant="subtle">{achievement.progress}%</Badge>
                      )}
                    </HStack>
                    {!achievement.completed && (
                      <Progress value={achievement.progress} size="sm" colorScheme="purple" />
                    )}
                  </CardBody>
                </Card>
              ))}
            </Grid>

            <Card bg={bgColor} borderWidth="1px" borderColor={borderColor} mt={6}>
              <CardHeader>
                <Text fontWeight="semibold" fontSize="lg">Referral Program</Text>
              </CardHeader>
              <CardBody>
                <VStack spacing={4} align="stretch">
                  <Box p={4} bg={useColorModeValue('purple.50', 'purple.900')} borderRadius="lg">
                    <Text fontWeight="semibold" mb={2}>Your Referral Code</Text>
                    <HStack>
                      <Text fontFamily="mono" fontSize="lg">LOOP-X7K9M2</Text>
                      <IconButton
                        aria-label="Copy code"
                        icon={copiedAddress ? <FiCheck /> : <FiCopy />}
                        size="sm"
                        onClick={handleCopyAddress}
                      />
                    </HStack>
                  </Box>
                  <HStack justify="space-between">
                    <VStack align="start" spacing={0}>
                      <Text fontSize="sm" color={textColor}>Total Referrals</Text>
                      <Text fontWeight="semibold" fontSize="xl">12</Text>
                    </VStack>
                    <VStack align="start" spacing={0}>
                      <Text fontSize="sm" color={textColor}>Earnings</Text>
                      <Text fontWeight="semibold" fontSize="xl">$234.56</Text>
                    </VStack>
                    <VStack align="start" spacing={0}>
                      <Text fontSize="sm" color={textColor}>Bonus Rate</Text>
                      <Text fontWeight="semibold" fontSize="xl" color={greenColor}>10%</Text>
                    </VStack>
                  </HStack>
                </VStack>
              </CardBody>
            </Card>
          </TabPanel>
        </TabPanels>
      </Tabs>
      </Box>

      <Card bgGradient={purpleGradient} color="white">
        <CardBody>
          <HStack justify="space-between">
            <VStack align="start" spacing={3}>
              <Heading size="md">Boost Your Rewards</Heading>
              <Text>Stake LOOP tokens to earn up to 2x rewards multiplier</Text>
              <Button colorScheme="whiteAlpha" variant="solid">
                Learn More
              </Button>
            </VStack>
            <Text fontSize="4xl">🚀</Text>
          </HStack>
        </CardBody>
      </Card>
    </VStack>
  );
}