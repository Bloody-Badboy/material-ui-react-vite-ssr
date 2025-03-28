import { FC } from 'react';

import { Outlet, useNavigate, useNavigation } from 'react-router-dom';
import { AppBar, Box, Container, styled, Toolbar } from '@mui/material';
import SearchBar from '../components/SearchBar';
import AppIconWithText from '../icons/AppIconWithText.tsx';

const pages = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Todos', path: '/todos' },
];

const AppBarStyle = styled(AppBar)(({ theme: _ }) => ({
  minHeight: 64,
  boxShadow: 'none',
  background: 'none',
  borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
  position: 'absolute',
  zIndex: 3,
}));

const EmptyLayout: FC<{}> = () => {
  const navigate = useNavigate();
  const { state } = useNavigation();

  console.log(state);

  return (
    <div>
      <AppBarStyle position="static" elevation={0}>
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <AppIconWithText sx={{ height: 36, width: 110 }} />
            <Box
              sx={{
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                height: '100%',
                top: {
                  xs: 80,
                  md: 0,
                },
              }}
            >
              <SearchBar />
            </Box>
          </Toolbar>
        </Container>
      </AppBarStyle>
      <Outlet />
    </div>
  );
};

export default EmptyLayout;
