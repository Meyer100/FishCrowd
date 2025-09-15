import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

type ToastType = 'success' | 'warning' | 'error';

type ToastProps = {
  text: string;
  type: ToastType;
  onClose: () => void;
};

const Toast = ({ text, type, onClose }: ToastProps) => {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        onClose();
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.toast, styles[type], { opacity: fadeAnim }]}>
      <Text style={styles.text}>{text}</Text>
    </Animated.View>
  );
};

export default Toast;

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    zIndex: 9999,
    elevation: 10,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
  },
  success: {
    backgroundColor: '#4BB543',
  },
  warning: {
    backgroundColor: '#FFA500',
  },
  error: {
    backgroundColor: '#FF4C4C',
  },
});
