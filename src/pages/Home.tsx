import { Helmet } from 'react-helmet-async';
import { Box, Container, Stack, Typography } from '@mui/material';
import Slider, { Settings } from '@ant-design/react-slick';
import {
  FeatureOfferListQueryOption,
  useFeaturedOfferList,
} from '../queries/useFeaturedOfferList.ts';
import { useLoaderData } from 'react-router-dom';
import { getQueryClient } from '../utils/queryClient.ts';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export async function loader() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(FeatureOfferListQueryOption);
  return { dehydratedState: dehydrate(queryClient) };
}

const Home = () => {
  const { dehydratedState } = useLoaderData() as Awaited<ReturnType<typeof loader>>;

  return (
    <HydrationBoundary state={dehydratedState}>
      <HomeContent />
    </HydrationBoundary>
  );
};

const HomeContent = () => {
  const todos = useFeaturedOfferList();

  const settingsHandpickedCollections: Settings = {
    dots: false,
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    // nextArrow: <NextArrow/>,
    //prevArrow: <PrevArrow/>,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const settingsToursCollections: Settings = {
    dots: false,
    infinite: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    // nextArrow: <NextArrow/>,
    //prevArrow: <PrevArrow/>,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Home - MUI + VITE</title>
      </Helmet>
      <Box
        component="section"
        sx={{
          position: 'relative',
          pt: 14,
          pb: 12,
          height: 880,
          maxHeight: '100vh',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            backgroundSize: 'cover',
            backgroundPosition: 'center 100%',
            backgroundImage:
              'url(https://travellerpassapp.com/images/citybanner/Dubai_Web_App_Banner.webp)',
          }}
        />
        <Container maxWidth="lg">
          <Typography
            variant="h1"
            component="span"
            fontWeight={600}
            sx={{ position: 'absolute', mt: 8, color: '#fff' }}
          >
            Get ready for
            <br />
            global adventures
          </Typography>
        </Container>
      </Box>
      <Container>
        <Typography variant="h2" fontWeight={600} sx={{ pt: 10, pb: 6 }}>
          Something
          <br />
          for you
        </Typography>
        <Box
          sx={{
            overflow: 'hidden',
            width: '100%',
            '& .slick-list': {
              mx: -2,
            },
            '& .slick-track': {
              display: 'flex !important',
              '& .slick-slide': {
                height: 'auto',
                px: 2,
                '& > div': {
                  height: '100%',
                },
              },
            },
            '& .slick-arrow': {
              border: '1px solid #fff',
              width: 24,
              height: 24,
              borderRadius: 24,
              position: 'absolute',
              display: 'flex !important',
              alignItems: 'center',
              justifyContent: 'center',
              svg: {
                fill: '#fff',
              },

              '&::before': {
                display: 'none',
              },

              '&.slick-disabled': {
                border: '1px solid rgba(255, 255, 255, 0.23)',
                color: 'rgba(255, 255, 255, 0.23)',

                svg: {
                  fill: 'rgba(255, 255, 255, 0.23)',
                },
              },
              '&.slick-next': {
                right: 0,
                left: 'auto',
                top: -40,
              },
              '&.slick-prev': {
                right: 40,
                left: 'auto',
                top: -40,
              },
            },
          }}
        >
          <Slider {...settingsHandpickedCollections}>
            {[...new Array(5).keys()].map((i) => {
              return (
                <Box
                  key={i}
                  sx={{
                    width: '100%',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <Box
                    sx={{
                      pt: '130%',
                      position: 'relative',
                      borderRadius: 2,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      component="img"
                      src="https://travellerpassapp.com/images/raynabannerdeal/raynacardbanner16871740181633415596.webp"
                      sx={{
                        top: 0,
                        width: '100%',
                        height: '100%',
                        position: 'absolute',
                      }}
                    />
                  </Box>
                  <Stack
                    sx={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      top: 0,
                      left: 0,
                      p: 4,
                      color: 'white',
                    }}
                  >
                    <Typography variant="h4" color="inherit" fontWeight={500}>
                      Adrenaline Rush
                    </Typography>
                  </Stack>
                </Box>
              );
            })}
          </Slider>
        </Box>
      </Container>

      <Container>
        <Typography variant="h2" fontWeight={600} sx={{ pt: 8, pb: 4 }}>
          Attractions
        </Typography>
        <Box
          sx={{
            overflow: 'hidden',
            width: '100%',
            '& .slick-list': {
              mx: -2,
            },
            '& .slick-track': {
              display: 'flex !important',
              '& .slick-slide': {
                height: 'auto',
                px: 2,
                '& > div': {
                  height: '100%',
                },
              },
            },
            '& .slick-arrow': {
              border: '1px solid #fff',
              width: 24,
              height: 24,
              borderRadius: 24,
              position: 'absolute',
              display: 'flex !important',
              alignItems: 'center',
              justifyContent: 'center',
              svg: {
                fill: '#fff',
              },

              '&::before': {
                display: 'none',
              },

              '&.slick-disabled': {
                border: '1px solid rgba(255, 255, 255, 0.23)',
                color: 'rgba(255, 255, 255, 0.23)',

                svg: {
                  fill: 'rgba(255, 255, 255, 0.23)',
                },
              },
              '&.slick-next': {
                right: 0,
                left: 'auto',
                top: -40,
              },
              '&.slick-prev': {
                right: 40,
                left: 'auto',
                top: -40,
              },
            },
          }}
        >
          <Slider {...settingsToursCollections}>
            {[...new Array(5).keys()].map((i) => {
              return (
                <Box
                  key={i}
                  sx={{
                    width: '100%',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <Box
                    sx={{
                      pt: '90%',
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: 2,
                    }}
                  >
                    <Box
                      component="img"
                      src="https://travellerpassapp.com/images/raynabannerdeal/raynacardbanner16871740181633415596.webp"
                      sx={{
                        top: 0,
                        width: '100%',
                        height: '100%',
                        position: 'absolute',
                      }}
                    />
                  </Box>
                  <Stack
                    sx={{
                      mt: 1.5,
                      width: '100%',
                    }}
                  >
                    <Typography variant="h6" fontWeight={600}>
                      Adrenaline Rush
                    </Typography>

                    <Typography component="span" variant="subtitle1" color="textSecondary">
                      From{' '}
                      <Typography variant="h6" fontWeight={600}>
                        AED 30
                      </Typography>
                    </Typography>
                  </Stack>
                </Box>
              );
            })}
          </Slider>
        </Box>
      </Container>
    </>
  );
};

export default Home;
