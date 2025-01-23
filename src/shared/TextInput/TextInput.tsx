import type { TextInputProps } from 'react-native';
import { StyleSheet, TextInput as RNTextInput } from 'react-native';

export const TextInput = (props: Omit<TextInputProps, 'style'>) => {
  return (
    <RNTextInput
      style={styles.container}
      {...props}
      placeholderTextColor={'#7F8590'}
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
    borderColor: '#4D50F4',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter',
    fontSize: 16,
    color: '#212836',
  },
});
