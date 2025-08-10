'use client';

import { Box, Flex, VStack, HStack, Text, IconButton, Button, useColorMode, useColorModeValue, Icon, Badge, Tooltip, Avatar, Menu, MenuButton, MenuList, MenuItem, MenuDivider, Divider, Image } from '@chakra-ui/react';
import { FiHome, FiTrendingUp, FiDollarSign, FiPieChart, FiSettings, FiMenu, FiX, FiMoon, FiSun, FiBell, FiUser, FiGrid, FiLayers, FiAward, FiLogOut, FiChevronLeft } from 'react-icons/fi';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import { MotionBox } from '@/lib/motion';

const sidebarItems = [
  { label: 'Overview', icon: FiHome, href: '/dashboard', color: 'purple' },
  { label: 'Portfolio', icon: FiPieChart, href: '/dashboard/portfolio', color: 'blue' },
  { label: 'Markets', icon: FiTrendingUp, href: '/dashboard/markets', color: 'green' },
  { label: 'Earn', icon: FiDollarSign, href: '/dashboard/earn', color: 'yellow' },
  { label: 'Leverage', icon: FiLayers, href: '/dashboard/leverage', color: 'orange' },
  { label: 'Rewards', icon: FiAward, href: '/dashboard/rewards', color: 'pink' },
  { label: 'Settings', icon: FiSettings, href: '/dashboard/settings', color: 'gray' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { colorMode, toggleColorMode } = useColorMode();
  const pathname = usePathname();
  const router = useRouter();

  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const sidebarBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const hoverBg = useColorModeValue('gray.100', 'whiteAlpha.100');
  const activeGradient = 'linear(to-r, brand.400, accent.blue)';
  const textColor = useColorModeValue('gray.700', 'gray.200');
  const glassBg = useColorModeValue('rgba(255, 255, 255, 0.8)', 'rgba(26, 32, 46, 0.8)');
  const expandedWidth = '240px';
  const collapsedWidth = '72px';
  const headerHeight = '72px';
  const hoverTextColor = useColorModeValue('brand.600', 'white');

  return (
    <Flex minH="100vh" bg={bgColor}>
      {/* Sidebar */}
      <MotionBox
        initial={{ x: 0, width: expandedWidth }}
        animate={{ x: 0, width: sidebarOpen ? expandedWidth : collapsedWidth }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        w={sidebarOpen ? expandedWidth : collapsedWidth}
        bg={glassBg}
        backdropFilter="blur(20px)"
        borderRight="1px"
        borderColor={borderColor}
        position="fixed"
        top={0}
        left={0}
        h="100vh"
        zIndex={100}
        overflowY="auto"
        overflowX="visible"
        css={{
          '&::-webkit-scrollbar': { width: '4px' },
          '&::-webkit-scrollbar-track': { background: 'transparent' },
          '&::-webkit-scrollbar-thumb': { 
            background: useColorModeValue('#CBD5E0', '#4A5568'),
            borderRadius: '20px'
          },
        }}
      >
        <VStack spacing={0} align="stretch" h="full">
          {/* Logo Section */}
          <Box h={headerHeight} px={4} borderBottom="1px" borderColor={borderColor} display="flex" alignItems="center">
            <HStack justify="space-between" align="center">
              <AnimatePresence mode="wait">
                {sidebarOpen ? (
                  <MotionBox
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HStack spacing={3}>
                      <Box
                        w={10}
                        h={10}
                        bgGradient="linear(to-br, brand.400, accent.blue)"
                        borderRadius="xl"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        shadow="glow-sm"
                      >
                        <Text fontSize="xl" fontWeight="bold" color="white">N</Text>
                      </Box>
                      <Text fontSize="xl" fontWeight="bold" bgGradient={activeGradient} bgClip="text">
                        NautiFi
                      </Text>
                    </HStack>
                  </MotionBox>
                ) : (
                  <MotionBox
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Image src="/logo.png" alt="NautiFi logo" w={10} h={10} borderRadius="xl" />
                  </MotionBox>
                )}
              </AnimatePresence>
              <Box display={{ base: 'none', md: 'block' }} />
            </HStack>
          </Box>

          {/* Navigation Items */}
          <VStack spacing={2} flex={1} p={2}>
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} style={{ width: '100%' }}>
                  <Tooltip 
                    label={item.label} 
                    placement="right" 
                    isDisabled={sidebarOpen}
                    hasArrow
                  >
                    <MotionBox whileHover={{ x: sidebarOpen ? 4 : 0 }} whileTap={{ scale: 0.98 }}>
                      <HStack
                        px={sidebarOpen ? 3 : 0}
                        py={0}
                        borderRadius="xl"
                        bg={isActive ? 'transparent' : 'transparent'}
                        bgGradient={isActive ? activeGradient : undefined}
                        color={isActive ? 'white' : textColor}
                        _hover={{
                          bg: !isActive ? hoverBg : undefined,
                          color: !isActive ? hoverTextColor : 'white',
                        }}
                        cursor="pointer"
                        transition="all 0.2s"
                        spacing={sidebarOpen ? 3 : 0}
                        position="relative"
                        overflow="hidden"
                        justifyContent={sidebarOpen ? 'flex-start' : 'center'}
                        h="56px"
                        alignItems="center"
                      >
                        {isActive && (
                          <MotionBox
                            position="absolute"
                            inset={0}
                            bgGradient={activeGradient}
                            borderRadius="xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.1 }}
                            zIndex={-1}
                          />
                        )}
                        <Icon as={item.icon} boxSize={6} color={isActive ? 'white' : `accent.${item.color}`} />
                        <AnimatePresence>
                          {sidebarOpen && (
                            <MotionBox
                              initial={{ opacity: 0, width: 0 }}
                              animate={{ opacity: 1, width: 'auto' }}
                              exit={{ opacity: 0, width: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Text fontWeight={isActive ? 'semibold' : 'medium'} whiteSpace="nowrap">
                                {item.label}
                              </Text>
                            </MotionBox>
                          )}
                        </AnimatePresence>
                      </HStack>
                    </MotionBox>
                  </Tooltip>
                </Link>
              );
            })}
          </VStack>

          <Divider borderColor={borderColor} />

          {/* Bottom Section */}
          <Box p={4}>
            <VStack spacing={3}>
              {sidebarOpen && (
                <GlassCard variant="colored" w="full" p={3} borderRadius="xl">
                  <VStack spacing={2}>
                    <Icon as={FiZap} boxSize={6} color="yellow.400" />
                    <Text fontSize="sm" fontWeight="semibold">Pro Features</Text>
                    <Text fontSize="xs" color={textColor} textAlign="center">
                      Unlock advanced analytics
                    </Text>
                    <Button size="xs" colorScheme="yellow" borderRadius="full">
                      Upgrade
                    </Button>
                  </VStack>
                </GlassCard>
              )}
              
              <HStack justify="space-between" w="full">
                {sidebarOpen && (
                  <HStack>
                    <Text fontSize="sm" color={textColor}>Network</Text>
                    <Badge colorScheme="green" variant="subtle" borderRadius="full">
                      Mainnet
                    </Badge>
                  </HStack>
                )}
                <IconButton
                  aria-label="Toggle theme"
                  icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
                  onClick={toggleColorMode}
                  variant="ghost"
                  size="sm"
                  borderRadius="xl"
                  _hover={{ bg: hoverBg }}
                />
              </HStack>
            </VStack>
          </Box>
        </VStack>
        {/* Edge toggle handle */}
        <IconButton
          aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          icon={<FiChevronLeft style={{ transform: sidebarOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.2s' }} />}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          position="absolute"
          right="-12px"
          top="50%"
          transform="translateY(-50%)"
          size="xs"
          variant="ghost"
          borderRadius="full"
          bg={useColorModeValue('white', 'gray.700')}
          border="1px solid"
          borderColor={borderColor}
          shadow="sm"
          _hover={{ bg: useColorModeValue('gray.100', 'whiteAlpha.200') }}
        />
      </MotionBox>

      {/* Main Content */}
      <Box ml={sidebarOpen ? expandedWidth : collapsedWidth} flex={1} transition="margin-left 0.3s">
        {/* Top Navigation Bar (fixed to match sidebar logo height) */}
        <Box
          h={headerHeight}
          px={6}
          bg={glassBg}
          backdropFilter="blur(20px)"
          borderBottom="1px"
          borderColor={borderColor}
          position="fixed"
          top={0}
          left={sidebarOpen ? expandedWidth : collapsedWidth}
          right={0}
          zIndex={80}
          transition="left 0.3s ease"
        >
          <Flex h="full" align="center" justify="space-between">
            <HStack spacing={4}>
              <Text fontSize="2xl" fontWeight="bold">
                {sidebarItems.find(item => item.href === pathname)?.label || 'Dashboard'}
              </Text>
            </HStack>

            <HStack spacing={4}>
              <Button
                leftIcon={<FiGrid />}
                variant="glass"
                size="sm"
                borderRadius="xl"
                bg={useColorModeValue('whiteAlpha.600', 'whiteAlpha.100')}
                backdropFilter="blur(10px)"
                _hover={{
                  bg: useColorModeValue('whiteAlpha.800', 'whiteAlpha.200'),
                  transform: 'translateY(-1px)',
                  shadow: 'sm',
                }}
              >
                Connect Wallet
              </Button>
              
              <Box position="relative">
                <IconButton
                  aria-label="Notifications"
                  icon={<FiBell />}
                  variant="ghost"
                  borderRadius="xl"
                  _hover={{ bg: hoverBg }}
                />
                <Box
                  position="absolute"
                  top={1}
                  right={1}
                  w={2}
                  h={2}
                  bg="red.500"
                  borderRadius="full"
                />
              </Box>
              
              <Menu>
                <MenuButton>
                  <Avatar
                    size="sm"
                    name="User"
                    bg="brand.500"
                    cursor="pointer"
                    _hover={{ shadow: 'glow-sm' }}
                  />
                </MenuButton>
                <MenuList
                  bg={glassBg}
                  backdropFilter="blur(20px)"
                  borderColor={borderColor}
                  borderRadius="xl"
                  py={2}
                >
                  <MenuItem icon={<FiUser />} borderRadius="lg">
                    Profile
                  </MenuItem>
                  <MenuItem icon={<FiSettings />} borderRadius="lg">
                    Settings
                  </MenuItem>
                  <MenuDivider />
                  <MenuItem icon={<FiLogOut />} borderRadius="lg" color="red.400">
                    Disconnect
                  </MenuItem>
                </MenuList>
              </Menu>
            </HStack>
          </Flex>
        </Box>

        {/* Page Content (add top padding to clear fixed header) */}
        <Box pt={`calc(${headerHeight} + 24px)`} px={6} pb={6}>
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </MotionBox>
        </Box>
      </Box>
    </Flex>
  );
}

function FiZap(props: any) {
  return (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" {...props}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );
}