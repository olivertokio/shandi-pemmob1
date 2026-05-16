import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  Text,
} from 'react-native';

interface CardProps {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
  style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  backgroundColor = '#ffffff',
  style,
}) => {
  return (
    <View style={[styles.card, { backgroundColor }, style]}>
      {title && <Text style={styles.title}>{title}</Text>}
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: 22,
    borderRadius: 14,
    marginVertical: 12,

    shadowColor: '#0f172a',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.18,
    shadowRadius: 10,

    elevation: 8,
  },

  title: {
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },

  subtitle: {
    color: '#64748b',
    fontSize: 13,
    marginBottom: 14,
  },
});

export default Card;