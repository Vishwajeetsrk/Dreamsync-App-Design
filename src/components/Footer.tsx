import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Instagram from '@mui/icons-material/Instagram';
import Twitter from '@mui/icons-material/Twitter';
import LinkedIn from '@mui/icons-material/LinkedIn';
import Email from '@mui/icons-material/Email';

type Page = 'home' | 'about' | 'community' | 'jobs' | 'resources' | 'contact';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const quickLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Community', page: 'community' },
  { label: 'Job Board', page: 'jobs' },
  { label: 'Resources', page: 'resources' },
  { label: 'Contact', page: 'contact' },
];

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.dark',
        color: 'primary.contrastText',
        pt: 8,
        pb: 4,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 3 }}>
              <Box
                component="img"
                src="/DreamSynclogo.png"
                alt="DreamSync"
                sx={{
                  height: 48,
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)',
                  mb: 2,
                }}
              />
              <Typography
                variant="body2"
                sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: 300 }}
              >
                AI-powered career intelligence and community platform helping students, job seekers,
                and care-experienced youth find their path with clarity and confidence.
              </Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <IconButton
                component="a"
                href="https://www.instagram.com/dream_sync_hub"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#fff' } }}
                size="small"
              >
                <Instagram />
              </IconButton>
              <IconButton
                component="a"
                href="https://x.com/ADreamsync"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#fff' } }}
                size="small"
              >
                <Twitter />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.linkedin.com/company/dreamsync-community/"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#fff' } }}
                size="small"
              >
                <LinkedIn />
              </IconButton>
              <IconButton
                component="a"
                href="mailto:dreamsyncbangalore@gmail.com"
                sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#fff' } }}
                size="small"
              >
                <Email />
              </IconButton>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography
              variant="overline"
              sx={{ color: 'secondary.light', letterSpacing: '0.1em', mb: 2, display: 'block' }}
            >
              Quick Links
            </Typography>
            <Stack spacing={1}>
              {quickLinks.map(({ label, page }) => (
                <Link
                  key={page}
                  component="button"
                  onClick={() => handleNav(page)}
                  underline="hover"
                  sx={{
                    color: 'rgba(255,255,255,0.75)',
                    fontSize: '0.875rem',
                    textAlign: 'left',
                    '&:hover': { color: '#fff' },
                    cursor: 'pointer',
                  }}
                >
                  {label}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="overline"
              sx={{ color: 'secondary.light', letterSpacing: '0.1em', mb: 2, display: 'block' }}
            >
              Programs
            </Typography>
            <Stack spacing={1}>
              {[
                'AI Career Guidance',
                'CE Youth Support',
                'Skill Development',
                'Mock Interviews',
                'Resume Building',
                'Mentorship Sessions',
              ].map((item) => (
                <Typography
                  key={item}
                  variant="body2"
                  sx={{ color: 'rgba(255,255,255,0.75)' }}
                >
                  {item}
                </Typography>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <Typography
              variant="overline"
              sx={{ color: 'secondary.light', letterSpacing: '0.1em', mb: 2, display: 'block' }}
            >
              Contact Us
            </Typography>
            <Stack spacing={1.5}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.75rem', mb: 0.5 }}>
                  Email
                </Typography>
                <Link
                  href="mailto:dreamsyncbangalore@gmail.com"
                  underline="hover"
                  sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.875rem' }}
                >
                  dreamsyncbangalore@gmail.com
                </Link>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.75rem', mb: 0.5 }}>
                  Based In
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                  Bangalore, India
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.75rem', mb: 0.5 }}>
                  Serving
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                  India (primary) — Global
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', my: 4 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'center', sm: 'flex-start' },
            gap: 1,
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
            © {new Date().getFullYear()} DreamSync. All rights reserved.
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
            Built with purpose — for every dreamer.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
