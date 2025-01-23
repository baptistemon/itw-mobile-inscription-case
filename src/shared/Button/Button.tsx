import { StyleSheet, TouchableOpacity } from 'react-native';

import { Typography } from '#shared/Typography/Typography';

type ButtonProps = { label: string; onPress: () => void; disabled?: boolean };

export const Button = ({ label, onPress, disabled }: ButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        disabled ? styles.disabledButton : styles.activeButton,
      ]}
    >
      <Typography.BodyMBold
        style={disabled ? styles.disabledText : styles.activeText}
      >
        {label}
      </Typography.BodyMBold>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    backgroundColor: '#4D50F4',
    borderRadius: 10,
  },
  activeButton: {
    backgroundColor: '#4D50F4',
  },
  disabledButton: {
    backgroundColor: '#EDEEFE',
  },
  activeText: {
    color: '#FFFFFF',
  },
  disabledText: {
    color: '#CACBFC',
  },
});
