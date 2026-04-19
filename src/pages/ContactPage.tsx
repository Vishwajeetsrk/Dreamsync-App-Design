import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Email from '@mui/icons-material/Email';
import Instagram from '@mui/icons-material/Instagram';
import Twitter from '@mui/icons-material/Twitter';
import LinkedIn from '@mui/icons-material/LinkedIn';
import LocationOn from '@mui/icons-material/LocationOn';
import Forum from '@mui/icons-material/Forum';
import Handshake from '@mui/icons-material/Handshake';
import VolunteerActivism from '@mui/icons-material/VolunteerActivism';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { useState } from 'react';

const contactReasons = [
  'Join the Community',
  'Partnership / Collaboration',
  'Volunteer / Mentor',
  'Media / Press Inquiry',
  'Resource Contribution',
  'General Question',
  'Other',
];

const socialLinks = [
  {
    icon: <Instagram />,
    label: 'Instagram',
    handle: '@dream_sync_hub',
    url: 'https://www.instagram.com/dream_sync_hub',
    color: '#e1306c',
    bg: '#fce4ec',
  },
  {
    icon: <Twitter />,
    label: 'Twitter / X',
    handle: '@ADreamsync',
    url: 'https://x.com/ADreamsync',
    color: '#000000',
    bg: '#f5f5f5',
  },
  {
    icon: <LinkedIn />,
    label: 'LinkedIn',
    handle: 'dreamsync-community',
    url: 'https://www.linkedin.com/company/dreamsync-community/',
    color: '#0077b5',
    bg: '#e8f4fd',
  },
  {
    icon: <Email />,
    label: 'Email',
    handle: 'dreamsyncbangalore@gmail.com',
    url: 'mailto:dreamsyncbangalore@gmail.com',
    color: '#1a3a6b',
    bg: '#e3f2fd',
  },
];

const contactTypes = [
  {
    icon: <Forum sx={{ fontSize: 30 }} />,
    title: 'Join the Community',
    desc: 'Ready to be part of DreamSync? Drop us a message and we\'ll personally onboard you.',
    cta: 'Write to Us',
    email: 'dreamsyncbangalore@gmail.com?subject=Join DreamSync Community',
    color: '#e3f2fd',
    iconColor: '#1565c0',
  },
  {
    icon: <Handshake sx={{ fontSize: 30 }} />,
    title: 'Partner With Us',
    desc: 'Organisation, NGO, or company aligned with our mission? Let\'s explore how we can collaborate.',
    cta: 'Explore Partnership',
    email: 'dreamsyncbangalore@gmail.com?subject=Partnership Inquiry',
    color: '#e8f5e9',
    iconColor: '#2e7d32',
  },
  {
    icon: <VolunteerActivism sx={{ fontSize: 30 }} />,
    title: 'Volunteer or Mentor',
    desc: 'A professional ready to give back? Join our mentor pool or volunteer your time to our community.',
    cta: 'Become a Mentor',
    email: 'dreamsyncbangalore@gmail.com?subject=Volunteer/Mentor Interest',
    color: '#fff8e1',
    iconColor: '#f57f17',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${formData.reason || 'General'}] Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nReason: ${formData.reason}\n\n${formData.message}`
    );
    window.open(`mailto:dreamsyncbangalore@gmail.com?subject=${subject}&body=${body}`, '_blank');
    setSubmitted(true);
  };

  return (
    <Box>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0d2447 0%, #1a3a6b 100%)',
          color: '#fff',
          py: { xs: 10, md: 14 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Chip
            icon={<Email sx={{ fontSize: 14 }} />}
            label="Get in Touch"
            sx={{ bgcolor: 'rgba(244,161,29,0.2)', color: '#f7be5c', mb: 3, fontWeight: 600 }}
          />
          <Typography
            variant="h2"
            sx={{ color: '#fff', mb: 3, fontSize: { xs: '2rem', md: '2.75rem' } }}
          >
            We'd Love to Hear From You
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255,255,255,0.78)',
              lineHeight: 1.9,
              fontSize: '1.05rem',
              maxWidth: 540,
              mx: 'auto',
            }}
          >
            Whether you're joining our community, exploring a partnership, or simply have a question —
            our team is here and genuinely happy to connect. We respond to every message personally.
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f0f4ff' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {contactTypes.map((ct) => (
              <Grid key={ct.title} size={{ xs: 12, md: 4 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3.5 }}>
                    <Avatar
                      sx={{
                        bgcolor: ct.color,
                        color: ct.iconColor,
                        width: 56,
                        height: 56,
                        mb: 2,
                        borderRadius: 3,
                      }}
                    >
                      {ct.icon}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {ct.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2.5 }}>
                      {ct.desc}
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      component="a"
                      href={`mailto:${ct.email}`}
                      endIcon={<ArrowForward />}
                      sx={{ fontWeight: 600 }}
                    >
                      {ct.cta}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip
                label="Send a Message"
                sx={{ bgcolor: 'primary.main', color: '#fff', mb: 2, fontWeight: 600 }}
              />
              <Typography variant="h3" sx={{ mb: 1.5 }}>
                Write to Us Directly
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 4 }}>
                Fill in the form and it will open your email client with all the details pre-filled.
                We reply to every message within 24–48 hours.
              </Typography>

              {submitted ? (
                <Card sx={{ bgcolor: '#e8f5e9', borderRadius: 3 }}>
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="h5" sx={{ color: '#2e7d32', fontWeight: 700, mb: 1 }}>
                      Message Prepared!
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#2e7d32' }}>
                      Your email client should have opened with your message. We look forward to connecting with you.
                    </Typography>
                    <Button
                      variant="outlined"
                      sx={{ mt: 2, borderColor: '#2e7d32', color: '#2e7d32' }}
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Box component="form" onSubmit={handleSubmit}>
                  <Stack spacing={2.5}>
                    <TextField
                      label="Your Name"
                      fullWidth
                      required
                      value={formData.name}
                      onChange={handleChange('name')}
                    />
                    <TextField
                      label="Your Email"
                      type="email"
                      fullWidth
                      required
                      value={formData.email}
                      onChange={handleChange('email')}
                    />
                    <TextField
                      label="Reason for Reaching Out"
                      select
                      fullWidth
                      value={formData.reason}
                      onChange={handleChange('reason')}
                    >
                      {contactReasons.map((r) => (
                        <MenuItem key={r} value={r}>
                          {r}
                        </MenuItem>
                      ))}
                    </TextField>
                    <TextField
                      label="Your Message"
                      multiline
                      rows={5}
                      fullWidth
                      required
                      value={formData.message}
                      onChange={handleChange('message')}
                      placeholder="Tell us how we can help or what you'd like to explore..."
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      size="large"
                      endIcon={<ArrowForward />}
                      sx={{ fontWeight: 700, py: 1.5 }}
                    >
                      Send Message
                    </Button>
                  </Stack>
                </Box>
              )}
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Chip
                label="Find Us Online"
                sx={{ bgcolor: 'secondary.main', color: '#000', mb: 2, fontWeight: 600 }}
              />
              <Typography variant="h3" sx={{ mb: 1.5 }}>
                Connect on Social
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 4 }}>
                Follow us for daily career tips, workshop announcements, community stories, and
                job opportunities — wherever you spend your time online.
              </Typography>

              <Stack spacing={2} sx={{ mb: 5 }}>
                {socialLinks.map((s) => (
                  <Card
                    key={s.label}
                    component="a"
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      textDecoration: 'none',
                      display: 'block',
                      '&:hover': { transform: 'translateX(4px)' },
                    }}
                  >
                    <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: s.bg, color: s.color, width: 44, height: 44 }}>
                        {s.icon}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                          {s.label}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {s.handle}
                        </Typography>
                      </Box>
                      <ArrowForward sx={{ color: 'text.secondary', fontSize: 18 }} />
                    </CardContent>
                  </Card>
                ))}
              </Stack>

              <Card sx={{ bgcolor: 'primary.main', color: '#fff', borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <LocationOn sx={{ color: 'secondary.main', mt: 0.25 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#fff', mb: 0.5 }}>
                        Based in Bangalore, India
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
                        While our team is headquartered in Bangalore, our community spans all
                        of India — and we're growing globally. We're always reachable online.
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          py: { xs: 8, md: 10 },
          background: 'linear-gradient(135deg, #f4a11d 0%, #f7be5c 100%)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ color: '#0d1b2e', mb: 2 }}>
            Still Wondering If DreamSync Is for You?
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(0,0,0,0.65)', mb: 4, fontSize: '1.05rem', lineHeight: 1.8 }}>
            The answer is almost certainly yes. Our community is open to all — students, career changers,
            CE youth, and professionals who want to give back. Just reach out.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component="a"
            href="mailto:dreamsyncbangalore@gmail.com?subject=I want to join DreamSync"
            sx={{
              bgcolor: '#0d2447',
              color: '#fff',
              fontWeight: 700,
              px: 5,
              py: 1.5,
              '&:hover': { bgcolor: '#1a3a6b' },
            }}
          >
            Email Us — We'll Get Back to You
          </Button>
        </Container>
      </Box>
    </Box>
  );
}
