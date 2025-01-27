import debounce from 'lodash.debounce';
import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Address } from '#modules/signup/domain/Address';
import { useSearchAddress } from '#modules/signup/view/useSearchAddress';
import { colors } from '#shared/theme/colors';
import { PressableWithFeedback } from '#shared/view/PressableWithFeedback/PressableWithFeedback';
import { Spacer } from '#shared/view/Spacer/Spacer';
import { Typography } from '#shared/view/Typography/Typography';

type AddressSuggestionsProps = {
  searchAddress: Address;
  setSearchAddress: (adress: Address) => void;
};

export const AddressSuggestions = ({
  searchAddress,
  setSearchAddress,
}: AddressSuggestionsProps) => {
  const { refetch, data: addresses } = useSearchAddress(searchAddress.label);
  const debouncedSearch = useMemo(
    () =>
      debounce(async () => {
        await refetch();
      }, 500),
    [refetch],
  );

  useEffect(() => {
    if (searchAddress.label.length >= 2) {
      void debouncedSearch();
    }
  });

  if (!addresses || addresses?.length === 0) {
    return null;
  }

  return (
    <View style={styles.tooltip}>
      {addresses.map((address, index) => (
        <React.Fragment key={address.label}>
          <PressableWithFeedback
            style={styles.address}
            pressedBackgroundColor={colors.tertiary}
            onPress={() => setSearchAddress(address)}
          >
            <Typography.BodyMRegular numberOfLines={1}>
              {address.label}
            </Typography.BodyMRegular>
          </PressableWithFeedback>
          {index < addresses?.length ? <Spacer vertical={4} /> : null}
        </React.Fragment>
      ))}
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
    backgroundColor: colors.white,
    padding: 8,
    paddingBottom: 18,
  },
  address: {
    padding: 8,
    borderRadius: 10,
    width: '100%',
  },
});
