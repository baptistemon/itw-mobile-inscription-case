import { memo } from 'react';
import Svg, { Path } from 'react-native-svg';

import { colors } from '#shared/theme/colors';

type Props = { size?: number; fill?: string };

const ArrowLeftIconSvg = ({ size = 32, fill }: Props) => {
  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 32 32">
      <Path
        stroke={fill || colors.darkGray}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6.667 16h18.666M13.333 9.333 6.666 16M13.333 22.667 6.666 16"
      />
    </Svg>
  );
};

export const ArrowLeftIcon = memo(ArrowLeftIconSvg);
ArrowLeftIcon.displayName = 'ArrowLeftIcon';
