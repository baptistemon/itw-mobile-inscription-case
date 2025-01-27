import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';

import { useSignupContext } from '#modules/signup/domain/SignupContext';
import { colors } from '#shared/theme/colors';
import { Header } from '#shared/view/Header/Header';
import { PageBackground } from '#shared/view/PageBackground/PageBackground';
import { Spacer } from '#shared/view/Spacer/Spacer';
import { Typography } from '#shared/view/Typography/Typography';

export const Summary = () => {
  const intl = useIntl();
  const { user } = useSignupContext();

  return (
    <PageBackground>
      <Header step={6} />
      <View style={styles.container}>
        <Typography.H3 style={styles.specialText}>
          {intl.formatMessage({ id: 'what_summary_1' })}
          <Typography.H3 style={styles.text}>
            {intl.formatMessage({ id: 'what_summary_2' })}
          </Typography.H3>
        </Typography.H3>
        <Spacer vertical={31} />
        <View style={styles.infoUser}>
          <Typography.BodySRegular style={styles.infoUserTitle}>
            {intl.formatMessage({ id: 'summary_firstName' })}
          </Typography.BodySRegular>
          <Typography.BodyMRegular style={styles.infoUserValue}>
            {user.firstName}
          </Typography.BodyMRegular>
        </View>
        <Spacer vertical={8} />
        <View style={styles.infoUser}>
          <Typography.BodySRegular style={styles.infoUserTitle}>
            {intl.formatMessage({ id: 'summary_lastName' })}
          </Typography.BodySRegular>
          <Typography.BodyMRegular style={styles.infoUserValue}>
            {user.lastName}
          </Typography.BodyMRegular>
        </View>
        <Spacer vertical={8} />
        <View style={styles.infoUser}>
          <Typography.BodySRegular style={styles.infoUserTitle}>
            {intl.formatMessage({ id: 'summary_email' })}
          </Typography.BodySRegular>
          <Typography.BodyMRegular style={styles.infoUserValue}>
            {user.email}
          </Typography.BodyMRegular>
        </View>
        <Spacer vertical={8} />
        <View style={styles.infoUser}>
          <Typography.BodySRegular style={styles.infoUserTitle}>
            {intl.formatMessage({ id: 'summary_phone' })}
          </Typography.BodySRegular>
          <Typography.BodyMRegular style={styles.infoUserValue}>
            {user.phoneNumber}
          </Typography.BodyMRegular>
        </View>
        <Spacer vertical={8} />
        <View style={styles.infoUser}>
          <Typography.BodySRegular style={styles.infoUserTitle}>
            {intl.formatMessage({ id: 'summary_address' })}
          </Typography.BodySRegular>
          <Typography.BodyMRegular style={styles.infoUserValue}>
            {user.address.streetAndNumber}
          </Typography.BodyMRegular>
          <Typography.BodyMRegular style={styles.infoUserValue}>
            {user.address.postCode}
          </Typography.BodyMRegular>
          <Typography.BodyMRegular style={styles.infoUserValue}>
            {user.address.city}
          </Typography.BodyMRegular>
        </View>
      </View>
    </PageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  text: {
    color: colors.darkGray,
  },
  specialText: {
    color: colors.primary,
  },
  infoUser: {
    backgroundColor: colors.white,
    borderRadius: 10,
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    boxShadow: '0px 2px 2px 0px #0000000D',
    elevation: 2,
  },
  infoUserTitle: {
    color: colors.gray,
  },
  infoUserValue: {
    color: colors.darkGray,
  },
});
