'use client';

import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Link,
  Grid,
  GridItem,
  Divider,
  Badge,
  Icon,
  Flex,
  useBreakpointValue,
  useColorModeValue,
  Image,
} from '@chakra-ui/react';
import { FaGithub, FaTwitter, FaDiscord, FaTelegram, FaShieldAlt, FaCode, FaAward } from 'react-icons/fa';
import { MotionBox } from '@/lib/motion';

const socialLinks = [
  { name: 'GitHub', icon: FaGithub, href: '#', color: '#6e5494' },
  { name: 'Twitter', icon: FaTwitter, href: '#', color: '#1DA1F2' },
  { name: 'Discord', icon: FaDiscord, href: '#', color: '#7289DA' },
  { name: 'Telegram', icon: FaTelegram, href: '#', color: '#0088CC' },
];

const quickLinks = [
  'Documentation',
  'Whitepaper',
  'Terms of Service',
  'Privacy Policy',
  'Bug Bounty',
  'Media Kit',
];

const protocolLinks = [
  'Navi Protocol',
  'Scallop Protocol', 
  'Bucket Protocol',
  'Cetus Protocol',
  'Sui Foundation',
  'Move Language',
];

export default function Footer() {
  const isMobile = useBreakpointValue({ base: true, md: false });

  // Move all useColorModeValue calls to top level
  const footerBg = useColorModeValue(
    'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.95) 40%, rgba(246,247,252,1) 100%)',
    'linear-gradient(180deg, transparent 0%, rgba(14, 15, 28, 0.8) 50%, #0e0f1c 100%)'
  );
  const borderClr = useColorModeValue('gray.200', 'dark.border');
  const descriptionColor = useColorModeValue('gray.600', 'gray.300');
  const iconTextColor = useColorModeValue('gray.600', 'gray.400');
  const socialBgColor = useColorModeValue('blackAlpha.50', 'whiteAlpha.50');
  const headingColor = useColorModeValue('gray.900', 'white');
  const linkColor = useColorModeValue('gray.600', 'gray.400');
  const copyrightColor = useColorModeValue('gray.600', 'gray.400');
  const subTextColor = useColorModeValue('gray.500', 'gray.500');
  const statusTextColor = useColorModeValue('gray.600', 'gray.400');

  return (
    <Box
      as="footer"
      position="relative"
      mt={20}
      py={{ base: 16, md: 20 }}
      borderTop="1px solid"
      borderColor={borderClr}
    >
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg={footerBg}
        zIndex={0}
      />
      
      <Container maxW="7xl" position="relative" zIndex={1}>
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Grid
            templateColumns={{ base: '1fr', md: '2fr 1fr 1fr 1fr' }}
            gap={{ base: 8, md: 12 }}
            mb={{ base: 12, md: 16 }}
          >
            <GridItem>
              <VStack spacing={6} align="start">
                <VStack spacing={4} align="start">
                  <HStack>
                    <Image src="/logo.png" alt="NautiFi logo" w={8} h={8} borderRadius="md" />
                    <Text
                      fontSize="xl"
                      fontWeight="bold"
                      bgGradient="linear(to-r, brand.500, accent.blue)"
                      bgClip="text"
                    >
                    NautiFi
                    </Text>
                  </HStack>
                  
                  <Text
                    color={descriptionColor}
                    lineHeight="1.6"
                    maxW="400px"
                    fontSize={{ base: 'sm', md: 'md' }}
                  >
                    The next-generation DeFi platform for smart leverage and yield optimization 
                    on the Sui blockchain. Built for the Sui Hackathon with cutting-edge 
                    automation and risk management.
                  </Text>
                </VStack>

                <HStack spacing={6} flexWrap="wrap">
                  <HStack spacing={2}>
                    <Icon as={FaShieldAlt} color="neon.green" />
                    <Text fontSize="sm" color={iconTextColor}>Non-custodial</Text>
                  </HStack>
                  
                  <HStack spacing={2}>
                    <Icon as={FaCode} color="neon.blue" />
                    <Text fontSize="sm" color={iconTextColor}>Open Source</Text>
                  </HStack>
                  
                  <HStack spacing={2}>
                    <Icon as={FaAward} color="neon.purple" />
                    <Text fontSize="sm" color={iconTextColor}>Audited</Text>
                  </HStack>
                </HStack>

                <HStack spacing={4}>
                  {socialLinks.map((social) => (
                    <MotionBox
                      key={social.name}
                      whileHover={{ scale: 1.2, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Link
                        href={social.href}
                        p={2}
                        borderRadius="lg"
                        bg={socialBgColor}
                        _hover={{
                          bg: `${social.color}20`,
                          color: social.color,
                        }}
                        transition="all 0.3s ease"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Icon as={social.icon} boxSize={5} />
                      </Link>
                    </MotionBox>
                  ))}
                </HStack>
              </VStack>
            </GridItem>

            {!isMobile && (
              <>
                <GridItem>
                  <VStack spacing={4} align="start">
                    <Text fontSize="lg" fontWeight="semibold" color={headingColor}>
                      Resources
                    </Text>
                    <VStack spacing={3} align="start">
                      {quickLinks.map((link) => (
                        <Link
                          key={link}
                          fontSize="sm"
                          color={linkColor}
                          _hover={{
                            color: 'neon.blue',
                            textDecoration: 'none',
                          }}
                          transition="all 0.2s ease"
                        >
                          {link}
                        </Link>
                      ))}
                    </VStack>
                  </VStack>
                </GridItem>

                <GridItem>
                  <VStack spacing={4} align="start">
                    <Text fontSize="lg" fontWeight="semibold" color={headingColor}>
                      Ecosystem
                    </Text>
                    <VStack spacing={3} align="start">
                      {protocolLinks.map((link) => (
                        <Link
                          key={link}
                          fontSize="sm"
                          color={linkColor}
                          _hover={{
                            color: 'neon.green',
                            textDecoration: 'none',
                          }}
                          transition="all 0.2s ease"
                        >
                          {link}
                        </Link>
                      ))}
                    </VStack>
                  </VStack>
                </GridItem>

                <GridItem>
                  <VStack spacing={4} align="start">
                    <Text fontSize="lg" fontWeight="semibold" color={headingColor}>
                      Status
                    </Text>
                    <VStack spacing={3} align="start">
                      <HStack>
                        <Badge colorScheme="green" variant="solid" size="sm">
                          Live
                        </Badge>
                        <Text fontSize="sm" color="gray.400">
                          Testnet
                        </Text>
                      </HStack>
                      
                      <HStack>
                        <Badge colorScheme="blue" variant="solid" size="sm">
                          Building
                        </Badge>
                        <Text fontSize="sm" color="gray.400">
                          Mainnet
                        </Text>
                      </HStack>
                      
                      <HStack>
                        <Badge colorScheme="purple" variant="solid" size="sm">
                          Active
                        </Badge>
                        <Text fontSize="sm" color="gray.400">
                          Hackathon
                        </Text>
                      </HStack>
                      
                      <Box
                        className="glass-effect"
                        p={3}
                        borderRadius="lg"
                        border="1px solid"
                        borderColor="neon.blue"
                        mt={4}
                      >
                        <Text fontSize="xs" color="gray.400" mb={1}>
                          Version
                        </Text>
                        <Text fontSize="sm" fontWeight="semibold" color="neon.blue">
                          v1.0.0-beta
                        </Text>
                      </Box>
                    </VStack>
                  </VStack>
                </GridItem>
              </>
            )}
          </Grid>

          <Divider borderColor="dark.border" />

          <Flex
            pt={{ base: 8, md: 10 }}
            direction={{ base: 'column', md: 'row' }}
            justify="space-between"
            align={{ base: 'start', md: 'center' }}
            gap={{ base: 4, md: 0 }}
          >
            <VStack spacing={2} align={{ base: 'start', md: 'center' }}>
              <Text fontSize="sm" color={copyrightColor}>
                © 2025 NautiFi - Built for Sui Hackathon
              </Text>
              <Text fontSize="xs" color={subTextColor}>
                Empowering DeFi through intelligent automation and risk management
              </Text>
            </VStack>

            <HStack spacing={6} flexWrap="wrap">
              <HStack spacing={2}>
                <Box w={2} h={2} bg="green.400" borderRadius="full" />
                <Text fontSize="xs" color={statusTextColor}>
                  All Systems Operational
                </Text>
              </HStack>
              
              <Text fontSize="xs" color={subTextColor}>
                Built with ❤️ on Sui
              </Text>
            </HStack>
          </Flex>
        </MotionBox>
      </Container>

      {/* Decorative background elements */}
      <Box
        position="absolute"
        bottom="0"
        left="0"
        right="0"
        height="2px"
        bg="linear-gradient(90deg, transparent, #22D3EE, transparent)"
        opacity={0.6}
      />
      
      <Box
        position="absolute"
        bottom="20px"
        right="20px"
        w="100px"
        h="100px"
        bg="radial-gradient(circle, rgba(0, 255, 194, 0.1) 0%, transparent 70%)"
        borderRadius="full"
        display={{ base: 'none', md: 'block' }}
      />
    </Box>
  );
}