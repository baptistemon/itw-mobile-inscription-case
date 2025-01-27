import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';

import { ArrowLeftIcon } from '#shared/view/Icons/ArrowLeftIcon';
import { PressableWithFeedback } from '#shared/view/PressableWithFeedback/PressableWithFeedback';
import type { Step } from '#shared/view/ProgressBar/ProgressBar';
import { ProgressBar } from '#shared/view/ProgressBar/ProgressBar';
import { Spacer } from '#shared/view/Spacer/Spacer';

type HeaderProps = {
  step: Step;
};

export const Header = ({ step }: HeaderProps) => {
  const { goBack } = useNavigation();
  return (
    <View style={styles.container}>
      {step === 1 ? (
        <Spacer horizontal={32} vertical={32} />
      ) : (
        <PressableWithFeedback
          onPress={goBack}
          hitSlop={{
            top: 16,
            right: 16,
            bottom: 16,
            left: 16,
          }}
        >
          <ArrowLeftIcon />
        </PressableWithFeedback>
      )}
      <ProgressBar step={step} />
      <Spacer horizontal={32} vertical={32} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
