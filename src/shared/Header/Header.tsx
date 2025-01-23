import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Step } from '#shared/ProgressBar/ProgressBar';
import { ProgressBar } from '#shared/ProgressBar/ProgressBar';

type HeaderProps = {
  step: Step;
};

export const Header = ({ step }: HeaderProps) => {
  const { top } = useSafeAreaInsets();
  return (
    <View style={[styles.container, { top }]}>
      <ProgressBar step={step} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
});
