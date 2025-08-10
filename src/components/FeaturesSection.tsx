'use client';

import { Box, Container, Grid, GridItem, Heading, Text, VStack, Icon, useColorModeValue, HStack } from '@chakra-ui/react';
import { FiTrendingUp, FiShield, FiZap, FiLayers, FiBarChart2, FiDollarSign } from 'react-icons/fi';
import GlassCard from './ui/GlassCard';
import { MotionBox, MotionGridItem } from '@/lib/motion';

const features = [
  {
    icon: FiTrendingUp,
    title: 'Smart Leverage',
    description: 'AI-powered leverage optimization up to 10x across multiple DeFi protocols',
    color: 'purple',
    gradient: 'linear(to-br, purple.400, purple.600)',
  },
  {
    icon: FiShield,
    title: 'Risk Management',
    description: 'Built-in stop-loss, liquidation protection, and real-time health monitoring',
    color: 'blue',
    gradient: 'linear(to-br, blue.400, blue.600)',
  },
  {
    icon: FiZap,
    title: 'One-Click Loops',
    description: 'Automated looping strategies with gas optimization and MEV protection',
    color: 'green',
    gradient: 'linear(to-br, green.400, green.600)',
  },
  {
    icon: FiLayers,
    title: 'Cross-Protocol',
    description: 'Access liquidity from Kamino, Solend, MarginFi, and more in one place',
    color: 'orange',
    gradient: 'linear(to-br, orange.400, orange.600)',
  },
  {
    icon: FiBarChart2,
    title: 'Analytics Dashboard',
    description: 'Real-time PnL tracking, APY calculations, and performance metrics',
    color: 'pink',
    gradient: 'linear(to-br, pink.400, pink.600)',
  },
  {
    icon: FiDollarSign,
    title: 'Yield Optimization',
    description: 'Auto-compound rewards and dynamic rebalancing for maximum returns',
    color: 'cyan',
    gradient: 'linear(to-br, cyan.400, cyan.600)',
  },
];

export default function FeaturesSection() {
  const headingColor = useColorModeValue('gray.900', 'white');
  const textColor = useColorModeValue('gray.600', 'gray.400');
  const iconBg = useColorModeValue('white', 'gray.700');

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
    <Box id="features" py={20} position="relative">
      <Container maxW="7xl">
        <VStack spacing={12}>
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            textAlign="center"
            maxW="3xl"
            mx="auto"
          >
            <Heading 
              size="2xl" 
              mb={4}
              bgGradient="linear(to-r, brand.500, accent.blue)"
              bgClip="text"
            >
              Powerful Features for DeFi Pros
            </Heading>
            <Text fontSize="lg" color={textColor}>
              Everything you need to maximize your DeFi yields with intelligent leverage strategies
            </Text>
          </MotionBox>

          <Grid
            templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
            gap={8}
          >
            {features.map((feature, index) => (
              <MotionGridItem
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <GlassCard
                  h="full"
                  p={8}
                  variant="light"
                  position="relative"
                  overflow="hidden"
                  cursor="pointer"
                  role="group"
                >
                  <VStack align="start" spacing={4}>
                    <MotionBox
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <Box
                        p={3}
                        borderRadius="xl"
                        bgGradient={feature.gradient}
                        display="inline-block"
                        position="relative"
                      >
                        <Icon
                          as={feature.icon}
                          boxSize={6}
                          color="white"
                        />
                      </Box>
                    </MotionBox>
                    
                    <VStack align="start" spacing={2}>
                      <Heading size="md" color={headingColor}>
                        {feature.title}
                      </Heading>
                      <Text color={textColor} fontSize="sm" lineHeight="tall">
                        {feature.description}
                      </Text>
                    </VStack>
                  </VStack>

                  {/* Hover gradient effect */}
                  <Box
                    position="absolute"
                    top="-50%"
                    right="-50%"
                    w="200%"
                    h="200%"
                    bgGradient={feature.gradient}
                    opacity={0}
                    borderRadius="full"
                    filter="blur(60px)"
                    _groupHover={{ opacity: 0.15 }}
                    transition="opacity 0.3s"
                    pointerEvents="none"
                  />
                </GlassCard>
              </MotionGridItem>
            ))}
          </Grid>
        </VStack>
      </Container>

      {/* Background decoration */}
      <Box
        position="absolute"
        top="20%"
        left="-10%"
        w="30%"
        h="30%"
        bg="accent.purple"
        filter="blur(100px)"
        opacity={0.1}
        borderRadius="full"
        pointerEvents="none"
      />
      <Box
        position="absolute"
        bottom="20%"
        right="-10%"
        w="30%"
        h="30%"
        bg="accent.blue"
        filter="blur(100px)"
        opacity={0.1}
        borderRadius="full"
        pointerEvents="none"
      />
    </Box>
  );
}