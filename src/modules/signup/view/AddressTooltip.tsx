import debounce from 'lodash.debounce';
import { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Spacer } from '#shared/Spacer/Spacer';
import { Typography } from '#shared/Typography/Typography';

type AddressTooltipProps = { searchText: string };

export const AddressTooltip = ({ searchText }: AddressTooltipProps) => {
  const debouncedSearch = useMemo(
    () =>
      debounce((text: string) => {
        console.log('debounce ', text);
      }, 500),
    [],
  );

  useEffect(() => {
    if (searchText.length < 2) {
      debouncedSearch('');
    }
    if (searchText.length >= 2) {
      debouncedSearch(searchText);
    }
  });

  return (
    <View style={styles.tooltip}>
      <View style={styles.address}>
        <Typography.BodyMRegular>
          106 Boulevard Ney 75018 Paris
        </Typography.BodyMRegular>
      </View>
      <Spacer vertical={4} />
      <View style={styles.address}>
        <Typography.BodyMRegular>
          106 Boulevard Ney 75018 Paris
        </Typography.BodyMRegular>
      </View>
      <Spacer vertical={4} />
      <View style={styles.address}>
        <Typography.BodyMRegular>
          106 Boulevard Ney 75018 Paris
        </Typography.BodyMRegular>
      </View>
      <Spacer vertical={4} />
      <View style={styles.address}>
        <Typography.BodyMRegular>
          106 Boulevard Ney 75018 Paris
        </Typography.BodyMRegular>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tooltip: {
    position: 'absolute',
    left: 1,
    right: 1,
    bottom: -10,
    borderTopEndRadius: 10,
    borderTopStartRadius: 10,
    backgroundColor: '#ffffff',
    padding: 8,
    paddingBottom: 18,
  },
  address: {
    padding: 8,
  },
});
