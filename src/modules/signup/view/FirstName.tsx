import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';

import { Button } from '#shared/Button/Button';
import { Header } from '#shared/Header/Header';
import { PageBackground } from '#shared/PageBackground/PageBackground';
import { Spacer } from '#shared/Spacer/Spacer';
import { TextInput } from '#shared/TextInput/TextInput';
import { Typography } from '#shared/Typography/Typography';

export const FirstName = () => {
  const intl = useIntl();
  return (
    <PageBackground>
      <Header step={1} />
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Typography.H3 style={styles.text}>
          {intl.formatMessage({ id: 'what_firstName_1' })}
          <Typography.H3 style={styles.specialText}>
            {intl.formatMessage({ id: 'what_firstName_2' })}
          </Typography.H3>
          {intl.formatMessage({ id: 'what_firstName_3' })}
        </Typography.H3>
        <Spacer vertical={173} />
        <View>
          <TextInput
            placeholder={intl.formatMessage({ id: 'firstName_placeholder' })}
          />
          <Spacer vertical={16} />
          <View style={styles.buttonContainer}>
            <Button
              label={intl.formatMessage({ id: 'continue' })}
              onPress={() => null}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </PageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  text: {
    color: '#212836',
  },
  specialText: {
    color: '#4D50F4',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});
