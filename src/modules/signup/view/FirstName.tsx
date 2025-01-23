import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';

import { Header } from '#shared/Header/Header';
import { PageBackground } from '#shared/PageBackground/PageBackground';
import { Typography } from '#shared/Typography/Typography';

export const FirstName = () => {
  const intl = useIntl();
  return (
    <PageBackground>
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
    </PageBackground>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24 },
  text: {
    color: '#212836',
  },
  specialText: {
    color: '#4D50F4',
  },
});
