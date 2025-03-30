import { Box, Button, Card, InputBase, Popover, Stack, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import React from 'react';

const SearchBar = () => {
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'search-popover' : undefined;

  return (
    <>
      <Card
        sx={{ margin: 'auto', width: '100%', maxWidth: 400, minHeight: 54, display: 'flex' }}
        elevation={0}
      >
        <Stack
          flexDirection="row"
          alignItems="center"
          sx={{
            px: 1.5,
            flex: 1,
          }}
          onClick={(e) => {
            handleClick(e);
            setTimeout(() => {
              inputRef.current?.focus();
            }, 100);
          }}
        >
          <SearchIcon fontSize="large" />
          <Stack
            sx={{
              px: 1.5,
              flexGrow: 1,
            }}
          >
            <Typography variant="caption" sx={{ mt: 1 }} color="textSecondary">
              Where to?
            </Typography>
            {open && (
              <InputBase
                inputRef={inputRef}
                sx={{ flex: 1, minHeight: 28 }}
                placeholder="Search..."
              />
            )}
            {!open && (
              <Typography variant="subtitle1" fontWeight={700} sx={{ minHeight: 28 }}>
                Dubai UAE
              </Typography>
            )}
          </Stack>
          <Box
            sx={{
              width: 40,
              height: 40,
              //background: 'red',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'bittersweet.main',
              color: 'white',
            }}
          >
            <SearchIcon color="inherit" />
          </Box>
        </Stack>
      </Card>
      <Popover
        id={id}
        disableAutoFocus={true}
        disableEnforceFocus={true}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: -8,
          horizontal: 'center',
        }}
      >
        <Stack sx={{ minWidth: 400 }}>
          <Typography variant="h6" sx={{ borderBottom: '1px solid #D5D5D5', p: 2 }}>
            Choose City
          </Typography>
          <Stack></Stack>
          <Stack
            sx={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              borderTop: '1px solid #D5D5D5',
              px: 1,
              py: 2,
            }}
          >
            <Button variant="text" sx={{ textDecoration: 'underline' }}>
              Reset All
            </Button>
            <Button variant="contained" color="bittersweet">
              Choose
            </Button>
          </Stack>
        </Stack>
      </Popover>
    </>
  );
};

export default SearchBar;
