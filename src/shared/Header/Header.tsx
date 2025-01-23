import { StyleSheet, View } from 'react-native';

import type { Step } from '#shared/ProgressBar/ProgressBar';
import { ProgressBar } from '#shared/ProgressBar/ProgressBar';

type HeaderProps = {
  step: Step;
};

export const Header = ({ step }: HeaderProps) => {
  return (
    <View style={styles.container}>
      <ProgressBar step={step} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
});
