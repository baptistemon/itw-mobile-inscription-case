import { useNavigation } from '@react-navigation/native';
import { Controller, useForm } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import * as z from 'zod';

import type { Address as AddressType } from '#modules/signup/domain/Address';
import { useSignupContext } from '#modules/signup/domain/SignupContext';
import { AddressSuggestions } from '#modules/signup/view/AddressSuggestions';
import { colors } from '#shared/theme/colors';
import { Button } from '#shared/view/Button/Button';
import { Header } from '#shared/view/Header/Header';
import { PageBackground } from '#shared/view/PageBackground/PageBackground';
import { Spacer } from '#shared/view/Spacer/Spacer';
import { TextInput } from '#shared/view/TextInput/TextInput';
import { Typography } from '#shared/view/Typography/Typography';

const formSchema = z.object({
  address: z.object({
    city: z.string(),
    label: z.string(),
    postCode: z.string(),
    streetAndNumber: z.string(),
  }),
});

type FormInput = z.infer<typeof formSchema>;

export const Address = () => {
  const intl = useIntl();
  const { setUser } = useSignupContext();
  const { navigate } = useNavigation();

  const onSubmit = (data: { address: AddressType }) => {
    setUser((user) => ({ ...user, address: data.address }));
    navigate('Summary');
  };
  const { control, handleSubmit, formState, watch, setValue } =
    useForm<FormInput>({
      defaultValues: {
        address: { city: '', label: '', postCode: '', streetAndNumber: '' },
      },
    });

  return (
    <PageBackground>
      <Header step={5} />
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Typography.H3 style={styles.text}>
          {intl.formatMessage({ id: 'what_address_1' })}
          <Typography.H3 style={styles.specialText}>
            {intl.formatMessage({ id: 'what_address_2' })}
          </Typography.H3>
          {intl.formatMessage({ id: 'what_address_3' })}
        </Typography.H3>
        <View style={styles.spacer}>
          <AddressSuggestions
            searchAddress={watch('address')}
            setSearchAddress={(address) => setValue('address', address)}
          />
        </View>
        <View>
          <Controller
            name="address"
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                autoFocus
                placeholder={intl.formatMessage({
                  id: 'address_placeholder',
                })}
                onBlur={onBlur}
                onChangeText={(text) => onChange({ label: text })}
                value={value.label}
                submitBehavior="submit"
              />
            )}
          />

          <Spacer vertical={16} />
          <View style={styles.buttonContainer}>
            <Button
              label={intl.formatMessage({ id: 'continue' })}
              onPress={handleSubmit(onSubmit)}
              disabled={!formState.isDirty || watch('address.city') === ''}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </PageBackground>
  );
};

const styles = StyleSheet.create({
  spacer: { height: 173 },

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
