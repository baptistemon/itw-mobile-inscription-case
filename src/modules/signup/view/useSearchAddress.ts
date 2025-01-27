import { useQuery } from '@tanstack/react-query';

import { adaptAddresses } from '#modules/signup/domain/adaptAddress';
import type { Address } from '#modules/signup/domain/Address';

export const useSearchAddress = (searchText: string) =>
  useQuery({
    enabled: false,
    queryKey: ['searchAddress', searchText],
    queryFn: async (): Promise<Address[]> => {
      const retrievedAddresses = await fetch(
        `https://api-adresse.data.gouv.fr/search?q=${searchText}&type=housenumber&limit=4`,
      );

      const data = await retrievedAddresses.json();

      if (data === null) {
        return [];
      }

      return adaptAddresses(data);
    },
  });
