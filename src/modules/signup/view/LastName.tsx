import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import { Controller, useForm } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import * as z from 'zod';

import { useSignupContext } from '#modules/signup/domain/SignupContext';
import { colors } from '#shared/theme/colors';
import { Button } from '#shared/view/Button/Button';
import { Header } from '#shared/view/Header/Header';
import { PageBackground } from '#shared/view/PageBackground/PageBackground';
import { Spacer } from '#shared/view/Spacer/Spacer';
import { TextInput } from '#shared/view/TextInput/TextInput';
import { Typography } from '#shared/view/Typography/Typography';

const formSchema = z.object({
  lastName: z.string().refine((value) => !/\d/.test(value)),
});

type FormInput = z.infer<typeof formSchema>;

export const LastName = () => {
  const intl = useIntl();
  const { setUser, user } = useSignupContext();
  const { navigate } = useNavigation();

  const onSubmit = (data: { lastName: string }) => {
    setUser((currentUser) => ({ ...currentUser, lastName: data.lastName }));
    navigate('Email');
  };
  const { control, handleSubmit, formState } = useForm<FormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: { lastName: '' },
  });

  return (
    <PageBackground>
      <Header step={2} />
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Typography.H3 style={styles.text}>
          {intl.formatMessage(
            { id: 'what_lastName_1' },
            { firstName: user.firstName },
          )}
          <Typography.H3 style={styles.specialText}>
            {intl.formatMessage({ id: 'what_lastName_2' })}
          </Typography.H3>
          {intl.formatMessage({ id: 'what_lastName_3' })}
        </Typography.H3>
        <Spacer vertical={173} />
        <View>
          <Controller
            name="lastName"
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                autoFocus
                placeholder={intl.formatMessage({
                  id: 'lastName_placeholder',
                })}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                submitBehavior="submit"
              />
            )}
          />

          <Spacer vertical={16} />
          <View style={styles.buttonContainer}>
            <Button
              label={intl.formatMessage({ id: 'continue' })}
              onPress={handleSubmit(onSubmit)}
              disabled={!formState.isDirty || !formState.isValid}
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
    marginTop: -32,
  },
  text: {
    color: colors.darkGray,
  },
  specialText: {
    color: colors.primary,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});
