import React from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CardProps {
  children: React.ReactNode;
  style?: object;
  onPress?: () => void;
  ripple?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, style, onPress, ripple = false }) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  if (onPress) {
    return (
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={[styles.card, style]}
        activeOpacity={0.9}
      >
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          {children}
        </Animated.View>
      </Pressable>
    );
  }

  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
};

interface EmissionCardProps {
  title: string;
  value: number;
  unit: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

export const EmissionCard: React.FC<EmissionCardProps> = ({ 
  title, 
  value, 
  unit, 
  icon, 
  color 
}) => (
  <Card style={styles.emissionCard}>
    <View style={styles.emissionCardHeader}>
      <Ionicons name={icon} size={24} color={color} />
      <Text style={styles.emissionCardTitle}>{title}</Text>
    </View>
    <Text style={[styles.emissionCardValue, { color }]}>
      {value.toFixed(2)}
    </Text>
    <Text style={styles.emissionCardUnit}>{unit}</Text>
  </Card>
);

interface QuickActionProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
  color: string;
}

export const QuickAction: React.FC<QuickActionProps> = ({ icon, title, onPress, color }) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onPress();
  };

  return (
    <Pressable onPress={handlePress} style={styles.quickAction}>
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <View style={[styles.quickActionIcon, { backgroundColor: `${color}20` }]}>
          <Ionicons name={icon} size={28} color={color} />
        </View>
        <Text style={styles.quickActionTitle}>{title}</Text>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  emissionCard: {
    alignItems: 'center',
    flex: 1,
  },
  emissionCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emissionCardTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 8,
    letterSpacing: -0.5,
  },
  emissionCardValue: {
    fontFamily: 'Inter-Regular',
    fontSize: 24,
    fontWeight: '600',
  },
  emissionCardUnit: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#374151',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
});