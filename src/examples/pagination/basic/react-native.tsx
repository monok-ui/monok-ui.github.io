import { useState } from 'react';
import { Text, View } from 'react-native';
import { Pagination, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [page, setPage] = useState(2);

  return (
    <View style={{ gap: 16, alignItems: 'center' }}>
      <Text style={{ color: tokens.colors.fgPrimary }}>
        Orders {(page - 1) * 20 + 1} to {Math.min(page * 20, 236)} of 236
      </Text>
      <Pagination totalItems={236} pageSize={20} page={page} onPageChange={setPage} />
    </View>
  );
}
