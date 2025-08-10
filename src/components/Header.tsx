'use client';

import {
  Box,
  Flex,
  Text,
  Button,
  HStack,
  VStack,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  IconButton,
  Alert,
  AlertIcon,
  CloseButton,
  useToast,
  useColorModeValue,
  useColorMode,
  Container,
  Image,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';
import { AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import GradientButton from './ui/GradientButton';
import { MotionBox } from '@/lib/motion';

export default function Header() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isConnected, setIsConnected] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const { colorMode, toggleColorMode } = useColorMode();

  const bgColor = useColorModeValue('rgba(255, 255, 255, 0.9)', 'rgba(15, 16, 28, 0.9)');
  const borderColor = useColorModeValue('gray.200', 'whiteAlpha.100');
  const textColor = useColorModeValue('gray.600', 'gray.300');
  const hoverColor = useColorModeValue('brand.600', 'white');
  const bannerBg = useColorModeValue(
    'linear-gradient(135deg, #8b5cf6, #3b82f6)',
    'linear-gradient(135deg, #8b5cf6, #3b82f6)'
  );
  
  // Pre-calculate color values to avoid conditional hook calls
  const buttonBgLight = useColorModeValue('whiteAlpha.200', 'whiteAlpha.100');
  const buttonBgHoverLight = useColorModeValue('whiteAlpha.300', 'whiteAlpha.200');
  const buttonColorLight = useColorModeValue('gray.800', 'white');
  const buttonBorderLight = useColorModeValue('gray.200', 'whiteAlpha.200');
  const buttonBorderHoverLight = useColorModeValue('brand.300', 'whiteAlpha.300');
  const iconButtonBgLight = useColorModeValue('gray.100', 'whiteAlpha.100');
  const drawerBgLight = useColorModeValue('white', 'gray.900');
  const drawerColorLight = useColorModeValue('gray.900', 'white');
  const drawerBorderLight = useColorModeValue('gray.300', 'whiteAlpha.300');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'About', href: '#about' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Risk Control', href: '#risk-control' },
  ];

  const handleConnectWallet = () => {
    setIsConnected(!isConnected);
    toast({
      title: isConnected ? 'Wallet Disconnected' : 'Wallet Connected',
      description: isConnected ? 'Successfully disconnected from wallet' : 'Successfully connected to wallet',
      status: 'success',
      duration: 3000,
      isClosable: true,
      position: 'top-right',
    });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      setTimeout(() => {
        const rect = element.getBoundingClientRect();
        const scrollTop = window.pageYOffset + rect.top - 100; // 减去100px的偏移
        window.scrollTo({
          top: scrollTop,
          behavior: 'smooth'
        });
      }, 100);
    }
    onClose();
  };

  return (
    <>
      <Box
        as="header"
        position="fixed"
        top={0}
        left={0}
        right={0}
        zIndex={1000}
        bg={useColorModeValue('rgba(255, 255, 255, 0.8)', 'rgba(26, 32, 44, 0.8)')}
        backdropFilter="blur(20px)"
        borderBottom="1px solid"
        borderColor={borderColor}
        transition="all 0.3s ease"
      >
        <AnimatePresence>
          {showBanner && (
            <MotionBox
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Alert 
                status="info" 
                bg={bannerBg}
                color="white"
                justifyContent="center"
                position="relative"
                py={{ base: 2, md: 3 }}
                px={{ base: 2, md: 4 }}
              >
                <AlertIcon color="white" />
                <VStack align="start" spacing={0}>
                  <Text 
                    fontWeight="medium" 
                    fontSize={{ base: "xs", md: "sm" }}
                    textAlign="left"
                    lineHeight="shorter"
                  >
                    🚀 NautiFi v1 is Live!
                  </Text>
                  <Box display={{ base: "block", md: "none" }} />
                  <Box display={{ base: "none", md: "inline" }} />
                  <Text 
                    fontWeight="medium" 
                    fontSize={{ base: "xs", md: "sm" }}
                    textAlign="left"
                    lineHeight="shorter"
                  >
                    Experience the next generation of DeFi leverage
                  </Text>
                </VStack>
                <CloseButton
                  position="absolute"
                  right={{ base: "8px", md: "16px" }}
                  top="50%"
                  transform="translateY(-50%)"
                  onClick={() => setShowBanner(false)}
                  _hover={{ bg: 'whiteAlpha.200' }}
                  size={{ base: "sm", md: "md" }}
                />
              </Alert>
            </MotionBox>
          )}
        </AnimatePresence>
        <Container maxW="7xl" px={{ base: 2, md: 8 }} py={2}>
          <Flex align="center" justify="space-between">
            <MotionBox
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <HStack spacing={3} cursor="pointer" onClick={() => scrollToSection('#hero')}>
                <Image
                  src="/logo.png"
                  alt="NautiFi logo"
                  w={10}
                  h={10}
                  borderRadius="full"
                />
                <Text
                  fontSize="xl"
                  fontWeight="bold"
                  bgGradient="linear(to-r, brand.500, accent.blue)"
                  bgClip="text"
                >
                  NautiFi
                </Text>
              </HStack>
            </MotionBox>

            <HStack spacing={2}>
              <IconButton
                aria-label="Toggle color mode"
                icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
                onClick={toggleColorMode}
                variant="ghost"
                borderRadius="xl"
                color={textColor}
                _hover={{ 
                  color: hoverColor,
                  bg: iconButtonBgLight
                }}
              />

              <MotionBox
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={handleConnectWallet}
                  size="md"
                  variant="glass"
                  borderRadius="xl"
                  fontWeight="medium"
                  bg={isConnected ? 'accent.green' : buttonBgLight}
                  color={isConnected ? 'white' : buttonColorLight}
                  backdropFilter="blur(10px)"
                  border="1px solid"
                  borderColor={buttonBorderLight}
                  _hover={{
                    bg: isConnected ? 'accent.green' : buttonBgHoverLight,
                    borderColor: buttonBorderHoverLight,
                    shadow: 'glow-sm',
                  }}
                  transition="all 0.3s ease"
                >
                  {isConnected ? '0x123...abcd' : 'Connect Wallet'}
                </Button>
              </MotionBox>

              <GradientButton
                display={{ base: 'none', md: 'flex' }}
                size="md"
                onClick={() => router.push('/dashboard')}
                animated
              >
                Launch App
              </GradientButton>

              <IconButton
                display={{ base: 'flex', md: 'none' }}
                onClick={onOpen}
                variant="ghost"
                aria-label="Open menu"
                icon={<FiMenu />}
                borderRadius="xl"
                color={textColor}
                _hover={{ 
                  bg: iconButtonBgLight,
                  color: hoverColor
                }}
              />
            </HStack>
          </Flex>
        </Container>
        <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="sm">
          <DrawerOverlay backdropFilter="blur(10px)" />
          <DrawerContent 
            bg={drawerBgLight} 
            color={drawerColorLight}
          >
            <DrawerCloseButton borderRadius="xl" />
            <DrawerHeader borderBottomWidth="1px" borderColor={borderColor}>
              <Text fontSize="lg" fontWeight="semibold">Menu</Text>
            </DrawerHeader>
            <DrawerBody py={8}>
              <VStack spacing={6} align="stretch">
                {menuItems.map((item) => (
                  <MotionBox
                    key={item.label}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Text
                      fontSize="lg"
                      fontWeight="medium"
                      color={textColor}
                      cursor="pointer"
                      onClick={() => scrollToSection(item.href)}
                      _hover={{ color: hoverColor }}
                      transition="color 0.2s"
                    >
                      {item.label}
                    </Text>
                  </MotionBox>
                ))}
                
                <Box pt={6}>
                  <VStack spacing={4} align="stretch">
                    <Button
                      onClick={handleConnectWallet}
                      size="lg"
                      variant="outline"
                      borderRadius="xl"
                      borderColor={drawerBorderLight}
                      _hover={{
                        borderColor: 'brand.500',
                        shadow: 'glow-sm',
                      }}
                    >
                      {isConnected ? '0x123...abcd' : 'Connect Wallet'}
                    </Button>
                    
                    <GradientButton
                      size="lg"
                      onClick={() => router.push('/dashboard')}
                    >
                      Launch App
                    </GradientButton>
                  </VStack>
                </Box>
              </VStack>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </Box>
    </>
  );
}