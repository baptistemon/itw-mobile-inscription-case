import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';

import { Header } from '#shared/Header/Header';
import { Typography } from '#shared/Typography/Typography';

export const FirstName = () => {
  const intl = useIntl();
  return (
    <View style={styles.page}>
      <Header step={1} />
      <View style={styles.container}>
        <Typography.H3 style={styles.text}>
          {intl.formatMessage({ id: 'what_firstName_1' })}
          <Typography.H3 style={styles.specialText}>
            {intl.formatMessage({ id: 'what_firstName_2' })}
          </Typography.H3>
          {intl.formatMessage({ id: 'what_firstName_3' })}
        </Typography.H3>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  container: { paddingHorizontal: 24 },
  text: {
    color: '#212836',
  },
  specialText: {
    color: '#4D50F4',
  },
});
