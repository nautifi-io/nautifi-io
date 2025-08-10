'use client';

import { Box, VStack, HStack, Text, Card, CardBody, CardHeader, Heading, useColorModeValue, SimpleGrid, Button, Icon, Badge, Progress, Stat, StatLabel, StatNumber, StatHelpText } from '@chakra-ui/react';
import { FiTarget, FiShield, FiAlertTriangle, FiSettings, FiUser, FiKey, FiBell, FiMoon, FiSun, FiGlobe, FiDatabase, FiLock, FiClock } from 'react-icons/fi';

const settingsCategories = [
  {
    title: 'Profile Settings',
    icon: FiUser,
    items: [
      { name: 'Display Name', value: 'NautiFi User', type: 'text' },
      { name: 'Email', value: 'user@example.com', type: 'email' },
      { name: 'Timezone', value: 'UTC+0', type: 'select' },
    ]
  },
  {
    title: 'Security',
    icon: FiLock,
    items: [
      { name: '2FA Authentication', value: 'Enabled', type: 'toggle', enabled: true },
      { name: 'Wallet Whitelist', value: 'Disabled', type: 'toggle', enabled: false },
      { name: 'Session Timeout', value: '30 minutes', type: 'select' },
    ]
  },
  {
    title: 'Notifications',
    icon: FiBell,
    items: [
      { name: 'Price Alerts', value: 'Enabled', type: 'toggle', enabled: true },
      { name: 'Position Updates', value: 'Enabled', type: 'toggle', enabled: true },
      { name: 'Rewards Notifications', value: 'Disabled', type: 'toggle', enabled: false },
    ]
  },
  {
    title: 'Trading Preferences',
    icon: FiTarget,
    items: [
      { name: 'Default Slippage', value: '0.5%', type: 'slider' },
      { name: 'Auto Compound', value: 'Enabled', type: 'toggle', enabled: true },
      { name: 'Risk Warning', value: 'Show Always', type: 'select' },
    ]
  }
];

const riskManagementSettings = [
  { name: 'Maximum Leverage', current: '5x', recommended: '3x', risk: 'High' },
  { name: 'Position Size Limit', current: '$50,000', recommended: '$25,000', risk: 'Medium' },
  { name: 'Daily Loss Limit', current: '10%', recommended: '5%', risk: 'Medium' },
  { name: 'Auto Stop Loss', current: 'Disabled', recommended: 'Enabled', risk: 'High' },
];

export default function SettingsPage() {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const textColor = useColorModeValue('gray.600', 'gray.400');
  const greenColor = useColorModeValue('green.500', 'green.400');
  const redColor = useColorModeValue('red.500', 'red.400');
  const yellowColor = useColorModeValue('yellow.500', 'yellow.400');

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
        <Heading size="lg" mb={2}>Settings</Heading>
        <Text color={textColor}>Configure your account and trading preferences</Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Account Status</StatLabel>
              <StatNumber fontSize="lg" color={greenColor}>Verified</StatNumber>
              <StatHelpText>
                <Badge colorScheme="green">KYC Complete</Badge>
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Security Score</StatLabel>
              <StatNumber fontSize="lg">85/100</StatNumber>
              <StatHelpText>
                <Progress value={85} size="sm" colorScheme="green" />
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>API Calls (Month)</StatLabel>
              <StatNumber fontSize="lg">2,450</StatNumber>
              <StatHelpText>
                <Text fontSize="sm" color={textColor}>5,000 limit</Text>
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardBody>
            <Stat>
              <StatLabel>Member Since</StatLabel>
              <StatNumber fontSize="lg">Jan 2024</StatNumber>
              <StatHelpText>
                <Badge colorScheme="purple">Early Adopter</Badge>
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        {settingsCategories.map((category) => (
          <Card key={category.title} bg={bgColor} borderWidth="1px" borderColor={borderColor}>
            <CardHeader>
              <HStack>
                <Icon as={category.icon} />
                <Text fontWeight="semibold" fontSize="lg">{category.title}</Text>
              </HStack>
            </CardHeader>
            <CardBody>
              <VStack spacing={4} align="stretch">
                {category.items.map((item) => (
                  <HStack key={item.name} justify="space-between">
                    <Text fontSize="sm">{item.name}</Text>
                    <HStack>
                      {item.type === 'toggle' ? (
                        <Badge colorScheme={item.enabled ? 'green' : 'gray'}>
                          {item.value}
                        </Badge>
                      ) : (
                        <Text fontSize="sm" fontWeight="semibold">{item.value}</Text>
                      )}
                      <Button size="xs" variant="outline">Edit</Button>
                    </HStack>
                  </HStack>
                ))}
              </VStack>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>

      <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
        <CardHeader>
          <HStack justify="space-between">
            <HStack>
              <Icon as={FiShield} />
              <Text fontWeight="semibold" fontSize="lg">Risk Management</Text>
            </HStack>
            <Button size="sm" colorScheme="purple" variant="outline">
              Auto Configure
            </Button>
          </HStack>
        </CardHeader>
        <CardBody>
          <VStack spacing={4} align="stretch">
            {riskManagementSettings.map((setting) => (
              <HStack key={setting.name} justify="space-between" p={3} borderWidth="1px" borderColor={borderColor} borderRadius="lg">
                <VStack align="start" spacing={0}>
                  <Text fontWeight="semibold">{setting.name}</Text>
                  <HStack>
                    <Text fontSize="sm" color={textColor}>Current: {setting.current}</Text>
                    <Text fontSize="sm" color={textColor}>•</Text>
                    <Text fontSize="sm" color={textColor}>Recommended: {setting.recommended}</Text>
                  </HStack>
                </VStack>
                <VStack align="end" spacing={1}>
                  <Badge colorScheme={getRiskColor(setting.risk)} variant="subtle">
                    {setting.risk} Risk
                  </Badge>
                  <Button size="xs" variant="outline">Adjust</Button>
                </VStack>
              </HStack>
            ))}
          </VStack>
        </CardBody>
      </Card>

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardHeader>
            <HStack>
              <Icon as={FiKey} />
              <Text fontWeight="semibold" fontSize="lg">API Management</Text>
            </HStack>
          </CardHeader>
          <CardBody>
            <VStack spacing={4} align="stretch">
              <Box p={3} bg={useColorModeValue('blue.50', 'blue.900')} borderRadius="lg">
                <HStack justify="space-between" mb={2}>
                  <Text fontWeight="semibold">Production API</Text>
                  <Badge colorScheme="green">Active</Badge>
                </HStack>
                <Text fontSize="sm" color={textColor} fontFamily="mono">
                  pk_live_****...****abcd
                </Text>
                <HStack mt={2} spacing={2}>
                  <Button size="xs" variant="outline">Regenerate</Button>
                  <Button size="xs" variant="ghost">Revoke</Button>
                </HStack>
              </Box>
              <Box p={3} bg={useColorModeValue('gray.50', 'gray.900')} borderRadius="lg">
                <HStack justify="space-between" mb={2}>
                  <Text fontWeight="semibold">Testnet API</Text>
                  <Badge colorScheme="gray">Inactive</Badge>
                </HStack>
                <Button size="sm" w="full" variant="outline">
                  Generate Test Key
                </Button>
              </Box>
            </VStack>
          </CardBody>
        </Card>

        <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
          <CardHeader>
            <HStack>
              <Icon as={FiDatabase} />
              <Text fontWeight="semibold" fontSize="lg">Data & Privacy</Text>
            </HStack>
          </CardHeader>
          <CardBody>
            <VStack spacing={4} align="stretch">
              <HStack justify="space-between">
                <Text fontSize="sm">Data Analytics</Text>
                <Badge colorScheme="green">Enabled</Badge>
              </HStack>
              <HStack justify="space-between">
                <Text fontSize="sm">Marketing Emails</Text>
                <Badge colorScheme="gray">Disabled</Badge>
              </HStack>
              <HStack justify="space-between">
                <Text fontSize="sm">Data Export</Text>
                <Button size="xs" variant="outline">Request</Button>
              </HStack>
              <HStack justify="space-between">
                <Text fontSize="sm">Account Deletion</Text>
                <Button size="xs" variant="outline" colorScheme="red">Delete</Button>
              </HStack>
            </VStack>
          </CardBody>
        </Card>
      </SimpleGrid>

      <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
        <CardHeader>
          <HStack>
            <Icon as={FiClock} />
            <Text fontWeight="semibold" fontSize="lg">Recent Activity</Text>
          </HStack>
        </CardHeader>
        <CardBody>
          <VStack spacing={3} align="stretch">
            {[
              { action: 'API key regenerated', time: '2 hours ago', type: 'security' },
              { action: 'Notification settings updated', time: '1 day ago', type: 'settings' },
              { action: '2FA authentication enabled', time: '3 days ago', type: 'security' },
              { action: 'Profile information updated', time: '1 week ago', type: 'profile' },
            ].map((activity, i) => (
              <HStack key={i} justify="space-between" p={2}>
                <HStack>
                  <Badge colorScheme={activity.type === 'security' ? 'red' : activity.type === 'settings' ? 'blue' : 'gray'} variant="subtle">
                    {activity.type}
                  </Badge>
                  <Text fontSize="sm">{activity.action}</Text>
                </HStack>
                <Text fontSize="sm" color={textColor}>{activity.time}</Text>
              </HStack>
            ))}
          </VStack>
        </CardBody>
      </Card>
    </VStack>
  );
}