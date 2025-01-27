import { StyleSheet, View } from 'react-native';

import { colors } from '#shared/theme/colors';

export type Step = 1 | 2 | 3 | 4 | 5 | 6;

type ProgressBarProps = {
  step: Step;
};

const PROGRESS_BAR_WIDTH = 231;

export const ProgressBar = ({ step }: ProgressBarProps) => {
  return (
    <View style={styles.background}>
      <View
        style={[
          { width: (PROGRESS_BAR_WIDTH / 6) * step },
          styles.progressingBar,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    backgroundColor: colors.secondary,
    width: PROGRESS_BAR_WIDTH,
    height: 4,
    borderRadius: 3,
  },
  progressingBar: {
    backgroundColor: colors.primary,
    height: '100%',
    borderRadius: 3,
  },
});
