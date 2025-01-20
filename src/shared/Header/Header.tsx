import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { Step } from '#shared/ProgressBar/ProgressBar';
import { ProgressBar } from '#shared/ProgressBar/ProgressBar';

type HeaderProps = {
  step: Step;
};

export const Header = ({ step }: HeaderProps) => {
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <ProgressBar step={step} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
});
