import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { dycApi } from '../api/dycClient.ts';

export const GET_FEATURED_LIST_QUERY_KEY = 'getFeatureOfferList';

export const FeatureOfferListQueryOption: UseQueryOptions<Record<string, any>> = {
  queryKey: [GET_FEATURED_LIST_QUERY_KEY],
  queryFn: async () => {
    const { data } = await dycApi.post('/deal/discoverFeaturedOfferList', {
      iCountryID: '10',
      iCityID: '8',
      vCityName: 'Dubai',
      dCurrentLat: '25.204849',
      dCurrentLong: '55.270782',
      Language: 'en',
    });
    return data;
  },
  select: (data) => {
    return data.DATA;
  },
  retry: false,
};

export const useFeaturedOfferList = () => {
  return useQuery(FeatureOfferListQueryOption);
};
