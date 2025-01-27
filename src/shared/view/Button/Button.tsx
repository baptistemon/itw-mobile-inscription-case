import { StyleSheet } from 'react-native';

import { colors } from '#shared/theme/colors';
import { PressableWithFeedback } from '#shared/view/PressableWithFeedback/PressableWithFeedback';
import { Typography } from '#shared/view/Typography/Typography';

type ButtonProps = { label: string; onPress: () => void; disabled?: boolean };

export const Button = ({ label, onPress, disabled }: ButtonProps) => {
  return (
    <PressableWithFeedback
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
    </PressableWithFeedback>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    backgroundColor: colors.primary,
    borderRadius: 10,
  },
  activeButton: {
    backgroundColor: colors.primary,
  },
  disabledButton: {
    backgroundColor: colors.tertiary,
  },
  activeText: {
    color: colors.white,
  },
  disabledText: {
    color: colors.secondary,
  },
});
