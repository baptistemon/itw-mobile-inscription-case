import debounce from 'lodash.debounce';
import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { useSearchAddress } from '#modules/signup/view/useSearchAddress';
import { PressableWithFeedback } from '#shared/PressableWithFeedback/PressableWithFeedback';
import { Spacer } from '#shared/Spacer/Spacer';
import { Typography } from '#shared/Typography/Typography';

type AddressSuggestionsProps = {
  searchText: string;
  setSearchText: (text: string) => void;
};

export const AddressSuggestions = ({
  searchText,
  setSearchText,
}: AddressSuggestionsProps) => {
  const { refetch, data: addresses } = useSearchAddress(searchText);
  const debouncedSearch = useMemo(
    () =>
      debounce(async () => {
        await refetch();
      }, 500),
    [refetch],
  );

  useEffect(() => {
    if (searchText.length >= 2) {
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
            pressedBackgroundColor={'#EDEEFE'}
            onPress={() => setSearchText(address.label)}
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
    backgroundColor: '#ffffff',
    padding: 8,
    paddingBottom: 18,
  },
  address: {
    padding: 8,
    borderRadius: 10,
    width: '100%',
  },
});
