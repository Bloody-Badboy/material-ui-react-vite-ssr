import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { dycApi } from '../api/dycClient.ts';

export const GET_COUNTRY_CITY_LIST_QUERY_KEY = 'getCountryCityList';

export const CurrencyListQueryOption: UseQueryOptions<Record<string, any>[]> = {
  queryKey: [GET_COUNTRY_CITY_LIST_QUERY_KEY],
  queryFn: async () => {
    const { data } = await dycApi.get('/deal/currencyList');
    return data;
  },
  retry: false,
  staleTime: Infinity,
  gcTime: Infinity,
};

export const useCurrencyList = () => {
  return useQuery(CurrencyListQueryOption);
};
