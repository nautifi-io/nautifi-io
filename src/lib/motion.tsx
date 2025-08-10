'use client';

import { motion } from 'framer-motion';
import { Box, Heading, Text, GridItem, TabPanel } from '@chakra-ui/react';
import { useEffect, useState } from 'react';

// Create motion components only on client side
export const createMotionComponent = <T extends React.ComponentType<any>>(Component: T) => {
  const MotionComponent = motion(Component as any);
  
  const MotionWrapper = (props: any) => {
    const [mounted, setMounted] = useState(false);
    
    useEffect(() => {
      setMounted(true);
    }, []);
    
    if (!mounted) {
      // Strip framer-motion props during SSR/first paint to avoid React warnings
      const {
        whileHover,
        whileTap,
        whileInView,
        initial,
        animate,
        exit,
        transition,
        variants,
        layout,
        layoutId,
        drag,
        dragConstraints,
        ...cleanedProps
      } = props || {};
      return <Component {...cleanedProps} />;
    }
    
    return <MotionComponent {...props} />;
  };
  
  MotionWrapper.displayName = `Motion${Component.displayName || Component.name || 'Component'}`;
  
  return MotionWrapper;
};

// Pre-created motion components
export const MotionBox = createMotionComponent(Box);
export const MotionHeading = createMotionComponent(Heading);
export const MotionText = createMotionComponent(Text);
export const MotionGridItem = createMotionComponent(GridItem);
export const MotionTabPanel = createMotionComponent(TabPanel);