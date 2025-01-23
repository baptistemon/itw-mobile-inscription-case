import { View } from 'react-native';

type SpacerProps = { horizontal?: number; vertical?: number };

export const Spacer = ({ horizontal, vertical }: SpacerProps) => {
  return <View style={{ width: horizontal, height: vertical }} />;
};
