import type { TextInputProps } from 'react-native';
import { StyleSheet, TextInput as RNTextInput } from 'react-native';

import { colors } from '#shared/theme/colors';

export const TextInput = (props: Omit<TextInputProps, 'style'>) => {
  return (
    <RNTextInput
      style={styles.container}
      {...props}
      placeholderTextColor={colors.gray}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    height: 53,
    borderWidth: 2,
    borderRadius: 10,
    padding: 16,
    width: '100%',
    borderColor: colors.primary,
    backgroundColor: colors.white,
    fontFamily: 'Inter',
    fontSize: 16,
    color: colors.darkGray,
  },
});
