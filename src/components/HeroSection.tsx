'use client';

import { Box, Container, Heading, Text, VStack, HStack, Button, Grid, GridItem, useColorModeValue, Flex, Icon } from '@chakra-ui/react';
import { FiArrowRight, FiBarChart2, FiShield, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import GradientButton from './ui/GradientButton';
import GlassCard from './ui/GlassCard';
import AnimatedNumber from './ui/AnimatedNumber';
import { MotionBox, MotionHeading, MotionText } from '@/lib/motion';

export default function HeroSection() {
  const router = useRouter();
  const bgGradient = useColorModeValue(
    'radial-gradient(ellipse at top, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
    'radial-gradient(ellipse at top, rgba(139, 92, 246, 0.15) 0%, transparent 50%)'
  );
  const textColor = useColorModeValue('gray.600', 'gray.400');
  const statCardBg = useColorModeValue('whiteAlpha.800', 'whiteAlpha.50');

  const stats = [
    { label: 'Total Value Locked', value: 145.8, prefix: '$', suffix: 'M', icon: FiBarChart2 },
    { label: 'Active Users', value: 12500, suffix: '+', icon: FiZap },
    { label: 'Avg APY', value: 18.5, suffix: '%', icon: FiShield },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
        ease: 'easeOut',
      },
    },
  };

  return (
    <Box
      id="hero"
      minH={{ base: '90vh', md: '100vh' }}
      position="relative"
      overflow="hidden"
      bg={bgGradient}
    >
      {/* Animated background elements */}
      <Box position="absolute" inset={0} overflow="hidden" pointerEvents="none">
        <MotionBox
          position="absolute"
          top="10%"
          left="-10%"
          w="40%"
          h="40%"
          bg="accent.purple"
          filter="blur(100px)"
          opacity={0.2}
          borderRadius="full"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <MotionBox
          position="absolute"
          bottom="10%"
          right="-10%"
          w="35%"
          h="35%"
          bg="accent.blue"
          filter="blur(100px)"
          opacity={0.2}
          borderRadius="full"
          animate={{
            x: [0, -30, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </Box>

      <Container maxW="7xl" pt={{ base: 20, md: 32 }} pb={20} position="relative">
        <MotionBox
          as={VStack}
          spacing={8}
          align="center"
          textAlign="center"
          maxW="4xl"
          mx="auto"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <MotionBox variants={itemVariants}>
            <HStack justify="center" mb={4}>
              <Box
                px={4}
                py={2}
                bg="accent.purple"
                bgGradient="linear(to-r, brand.400, accent.blue)"
                borderRadius="full"
                color="white"
                fontSize="sm"
                fontWeight="semibold"
                shadow="glow-sm"
              >
                🚀 Mainnet Live
              </Box>
            </HStack>
          </MotionBox>

          <MotionHeading
            as="h1"
            size={{ base: '3xl', md: '4xl' }}
            fontWeight="black"
            variants={itemVariants}
            lineHeight="shorter"
          >
            <Text as="span" bgGradient="linear(to-r, brand.500, accent.blue)" bgClip="text">
              Smart Leverage
            </Text>
            <br />
            <Text as="span">for DeFi Yields</Text>
          </MotionHeading>

          <MotionText
            fontSize={{ base: 'lg', md: 'xl' }}
            color={textColor}
            maxW="2xl"
            variants={itemVariants}
          >
            Maximize your DeFi returns with intelligent leverage strategies. 
            Access up to 10x leverage across multiple protocols with built-in risk management.
          </MotionText>

          <MotionBox variants={itemVariants}>
            <HStack spacing={4} flexWrap="wrap" justify="center">
              <GradientButton
                size="lg"
                rightIcon={<FiArrowRight />}
                onClick={() => router.push('/dashboard')}
                animated
                px={8}
              >
                Start Earning
              </GradientButton>
              <Button
                size="lg"
                variant="glass"
                borderRadius="xl"
                backdropFilter="blur(10px)"
                px={8}
                onClick={() => {
                  const element = document.querySelector('#how-it-works');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Learn More
              </Button>
            </HStack>
          </MotionBox>

          <MotionBox variants={itemVariants} w="full" mt={12}>
            <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={6}>
              {stats.map((stat, index) => (
                <GridItem key={index}>
                  <MotionBox
                    className="glass-effect"
                    p={6}
                    textAlign="center"
                    borderRadius="2xl"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon
                      as={stat.icon}
                      boxSize={8}
                      color="brand.500"
                      mb={3}
                      mx="auto"
                    />
                    <AnimatedNumber
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      fontSize="3xl"
                      fontWeight="bold"
                      bgGradient="linear(to-r, brand.500, accent.blue)"
                      bgClip="text"
                      decimals={stat.label === 'Active Users' ? 0 : 1}
                    />
                    <Text color={textColor} fontSize="sm" fontWeight="medium" mt={1}>
                      {stat.label}
                    </Text>
                  </MotionBox>
                </GridItem>
              ))}
            </Grid>
          </MotionBox>
        </MotionBox>
      </Container>

      {/* Bottom gradient fade */}
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        h="100px"
        bgGradient={useColorModeValue(
          'linear(to-t, gray.50, transparent)',
          'linear(to-t, gray.900, transparent)'
        )}
        pointerEvents="none"
      />
    </Box>
  );
}