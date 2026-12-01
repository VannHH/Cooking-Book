import { useEffect, useRef } from 'react';
import { Animated, StyleProp, View, ViewStyle } from 'react-native';
import { radius, spacing, useColors } from '@/theme';

function Pulse({ style }: { style?: StyleProp<ViewStyle> }) {
  const colors = useColors();
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[{ backgroundColor: colors.border, opacity, borderRadius: radius.sm }, style]}
    />
  );
}

export function RecipeCardSkeleton() {
  const colors = useColors();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.surface,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.md,
        gap: spacing.md,
      }}
    >
      <Pulse style={{ width: 64, height: 64, borderRadius: radius.md }} />
      <View style={{ flex: 1, gap: 8, justifyContent: 'center' }}>
        <Pulse style={{ height: 12, width: '30%' }} />
        <Pulse style={{ height: 16, width: '70%' }} />
        <Pulse style={{ height: 12, width: '90%' }} />
      </View>
    </View>
  );
}

export function RecipeListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <View style={{ padding: spacing.md, gap: spacing.md }}>
      {Array.from({ length: count }).map((_, i) => (
        <RecipeCardSkeleton key={i} />
      ))}
    </View>
  );
}

export function DetailSkeleton() {
  return (
    <View style={{ padding: spacing.md, gap: spacing.md }}>
      <Pulse style={{ height: 160, borderRadius: radius.lg }} />
      <Pulse style={{ height: 14, width: '30%' }} />
      <Pulse style={{ height: 26, width: '70%' }} />
      <Pulse style={{ height: 14, width: '95%' }} />
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Pulse style={{ height: 64, flex: 1, borderRadius: radius.md }} />
        <Pulse style={{ height: 64, flex: 1, borderRadius: radius.md }} />
        <Pulse style={{ height: 64, flex: 1, borderRadius: radius.md }} />
      </View>
      <Pulse style={{ height: 18, width: '25%' }} />
      <Pulse style={{ height: 14, width: '90%' }} />
      <Pulse style={{ height: 14, width: '80%' }} />
      <Pulse style={{ height: 14, width: '85%' }} />
    </View>
  );
}