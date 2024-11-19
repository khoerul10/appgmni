import React, { useState, useEffect } from 'react';
import { Animated } from 'react-native';

const Skeleton = ({
  children,
  active = false,
  width = 100,
  height = props.style?.fontSize || 12,
  borderRadius = 5,
  backgroundColor = 'rgba(242, 242, 242, 1)',
  highlightColor = 'rgb(230, 230, 230)',
  animate = true,
  mt = 0,
  mr = 0,
  mb = 0,
  ml = 0,
  m = 0,
  style,
}) => {
  const propsStyle = {
    width,
    height,
    borderRadius,
    marginTop: mt,
    marginRight: mr,
    marginBottom: mb,
    marginLeft: ml,
    margin: m,
  };

  const [animation] = useState(new Animated.Value(0));

  useEffect(() => {
    if (animate) {
      const _animate = () => {
        Animated.timing(animation, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }).start(() => {
          Animated.timing(animation, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }).start(() => _animate());
        });
      };

      _animate();
    }
  }, [animate]);

  const interpolation = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [backgroundColor, highlightColor],
    extrapolate: 'clamp',
  });

  const animatedStyle = {
    backgroundColor: interpolation,
  };

  if (!active) {
    if (children) {
      return children;
    } else {
      return null;
    }
  }

  return <Animated.View style={ [animatedStyle, propsStyle, style] } />;
};

export default Skeleton;
