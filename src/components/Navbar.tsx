import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import Menu from '@mui/icons-material/Menu';
import Close from '@mui/icons-material/Close';

type Page = 'home' | 'about' | 'community' | 'jobs' | 'resources' | 'contact';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Community', page: 'community' },
  { label: 'Jobs', page: 'jobs' },
  { label: 'Resources', page: 'resources' },
  { label: 'Contact', page: 'contact' },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 20 });

  const handleNav = (page: Page) => {
    onNavigate(page);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 2 : 0}
        sx={{
          bgcolor: scrolled ? 'background.paper' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'all 0.3s ease',
          borderBottom: scrolled ? '1px solid' : 'none',
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ px: { xs: 2, md: 4 }, height: 72 }}>
          <Box
            component="button"
            onClick={() => handleNav('home')}
            sx={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              p: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            <Box
              component="img"
              src="/DreamSynclogo.png"
              alt="DreamSync"
              sx={{ height: 44, objectFit: 'contain' }}
            />
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
            {navLinks.map(({ label, page }) => (
              <Button
                key={page}
                onClick={() => handleNav(page)}
                sx={{
                  color: scrolled ? 'text.primary' : 'primary.dark',
                  fontWeight: currentPage === page ? 700 : 500,
                  fontSize: '0.9rem',
                  borderBottom: currentPage === page ? '2px solid' : '2px solid transparent',
                  borderColor: currentPage === page ? 'secondary.main' : 'transparent',
                  borderRadius: 0,
                  pb: '4px',
                  px: 1.5,
                  '&:hover': {
                    bgcolor: 'transparent',
                    color: 'primary.main',
                  },
                }}
              >
                {label}
              </Button>
            ))}
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleNav('community')}
              sx={{ ml: 2, borderRadius: 2 }}
            >
              Join Free
            </Button>
          </Box>

          <IconButton
            sx={{ display: { xs: 'flex', md: 'none' }, color: 'primary.dark' }}
            onClick={() => setDrawerOpen(true)}
          >
            <Menu />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 2, pb: 1 }}>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <List>
            {navLinks.map(({ label, page }) => (
              <ListItem key={page} disablePadding>
                <ListItemButton
                  onClick={() => handleNav(page)}
                  selected={currentPage === page}
                  sx={{
                    px: 3,
                    py: 1.5,
                    '&.Mui-selected': {
                      bgcolor: 'primary.light',
                      color: 'primary.contrastText',
                    },
                  }}
                >
                  <ListItemText
                    primary={label}
                    primaryTypographyProps={{ fontWeight: currentPage === page ? 700 : 500 }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem sx={{ px: 3, pt: 2 }}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={() => handleNav('community')}
              >
                Join Free
              </Button>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      <Toolbar sx={{ height: 72 }} />
    </>
  );
}
