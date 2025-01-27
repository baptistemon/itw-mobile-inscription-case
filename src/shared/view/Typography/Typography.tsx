import type { TextProps } from 'react-native';
import { StyleSheet, Text } from 'react-native';

const H3 = (props: TextProps) => {
  const { style, ...rest } = props;
  return <Text style={[styles.H3Regular, style]} {...rest} />;
};
const BodyMRegular = (props: TextProps) => {
  const { style, ...rest } = props;

  return <Text style={[styles.BodyMRegular, style]} {...rest} />;
};
const BodyMBold = (props: TextProps) => {
  const { style, ...rest } = props;

  return <Text style={[styles.BodyMBold, style]} {...rest} />;
};
const BodySRegular = (props: TextProps) => {
  const { style, ...rest } = props;

  return <Text style={[styles.BodySRegular, style]} {...rest} />;
};

export const Typography = { H3, BodyMBold, BodyMRegular, BodySRegular };

const styles = StyleSheet.create({
  H3Regular: {
    fontSize: 28,
    fontWeight: 800,
    fontFamily: 'Raleway',
  },
  BodyMRegular: {
    fontSize: 16,
    fontWeight: 500,
    fontFamily: 'Inter',
  },
  BodyMBold: {
    fontSize: 16,
    fontWeight: 700,
    fontFamily: 'Inter',
  },
  BodySRegular: { fontSize: 14, fontWeight: 500, fontFamily: 'Inter' },
});
