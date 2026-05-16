import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) => {

  const getButtonStyle = () => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: '#67e8b5',
        };

    case 'danger':
      return {
        backgroundColor: '#ffffff',
        borderWidth: 1.5,
        borderColor: '#ef4444',
      };

      default:
        return {
          backgroundColor: '#2563eb',
        };
    }
  };

    const getTextColor = () => {
      switch (variant) {
        case 'danger':
          return '#ef4444';

        default:
          return '#ffffff';
      }
    };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[
        styles.container,
        getButtonStyle(),
        style,
        disabled && { opacity: 0.6 },
      ]}
    >
      {loading ? (
        <ActivityIndicator
  color={
    variant === 'danger'
      ? '#ef4444'
      : '#ffffff'
  }
/>
      ) : (
        <Text
          style={[
            styles.text,
            { color: getTextColor() },
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: 10,

    alignItems: 'center',
    justifyContent: 'center',

    marginVertical: 8,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.1,
    shadowRadius: 5,

    elevation: 4,
  },

  text: {
    fontSize: 15,
    fontWeight: '700',
  },
});

export default CustomButton;