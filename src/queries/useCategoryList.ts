import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { dycApi } from '../api/dycClient.ts';

export const GET_CATEGORY_LIST_QUERY_KEY = 'getCategoryList';

export const CategoryListQueryOption: UseQueryOptions<Record<string, any>[]> = {
  queryKey: [GET_CATEGORY_LIST_QUERY_KEY],
  queryFn: async () => {
    const { data } = await dycApi.post('/deal/categoryListDiscover', {
      iCountryID: '10',
      iCityID: '8',
    });
    return data;
  },
  retry: false,
  staleTime: Infinity,
  gcTime: Infinity,
};

export const useCategoryList = () => {
  return useQuery(CategoryListQueryOption);
};
