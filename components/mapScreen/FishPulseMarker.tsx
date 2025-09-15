import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useSharedValue,
  withRepeat,
  withTiming,
  useAnimatedStyle,
  withDelay,
} from 'react-native-reanimated';

const PULSE_SIZE = 48;
const PULSE_DURATION = 5000;
const PULSE_COUNT = 3;
const PULSE_INTERVAL = PULSE_DURATION / PULSE_COUNT;

function FishPulseMarker() {
  // Outer ring pulses
  const scales = Array.from({ length: PULSE_COUNT }, () => useSharedValue(1));
  // Fish icon pulse
  const fishScale = useSharedValue(1);

  useEffect(() => {
    scales.forEach((scale, i) => {
      scale.value = withDelay(
        i * PULSE_INTERVAL,
        withRepeat(
          withTiming(2.2, { duration: PULSE_DURATION, easing: Easing.out(Easing.ease) }),
          -1,
          false
        )
      );
    });

    // Fish pulse - synced with the pulse duration for smooth breathing
    fishScale.value = withRepeat(
      withTiming(1.08, {
        duration: PULSE_DURATION / 2,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true // alternate between 1 and 1.08 (yo-yo effect)
    );
  }, []);

  // --- Define fish animated style OUTSIDE JSX! ---
  const fishAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: fishScale.value }],
  }));

  return (
    <View style={styles.markerContainer}>
      {scales.map((scale, idx) => {
        const animatedStyle = useAnimatedStyle(() => ({
          transform: [{ scale: scale.value }],
          opacity: 2 - scale.value, // fades as it grows
        }));
        return <Animated.View key={idx} style={[styles.pulse, animatedStyle]} />;
      })}
      <View style={styles.circle}>
        <Animated.Image
          source={require('../../assets/icons/shared/fish.png')}
          style={[styles.fishIcon, fishAnimatedStyle]}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

export default FishPulseMarker;

const styles = StyleSheet.create({
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: PULSE_SIZE,
    height: PULSE_SIZE,
  },
  pulse: {
    position: 'absolute',
    width: PULSE_SIZE,
    height: PULSE_SIZE,
    borderRadius: PULSE_SIZE / 2,
    backgroundColor: 'orange',
    opacity: 0.6,
  },
  circle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'orange',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  fishIcon: {
    width: 32,
    height: 32,
    tintColor: 'white',
  },
});
