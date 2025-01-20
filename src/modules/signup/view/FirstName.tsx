import { StyleSheet, View } from 'react-native';

import { Header } from '#shared/Header/Header';

export const FirstName = () => {
  return (
    <View style={styles.page}>
      <Header step={1} />
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
});
