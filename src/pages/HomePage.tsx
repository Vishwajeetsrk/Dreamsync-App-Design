import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import AutoAwesome from '@mui/icons-material/AutoAwesome';
import Groups from '@mui/icons-material/Groups';
import School from '@mui/icons-material/School';
import Work from '@mui/icons-material/Work';
import Psychology from '@mui/icons-material/Psychology';
import ArrowForward from '@mui/icons-material/ArrowForward';
import CheckCircle from '@mui/icons-material/CheckCircle';
import EmojiObjects from '@mui/icons-material/EmojiObjects';
import Handshake from '@mui/icons-material/Handshake';

type Page = 'home' | 'about' | 'community' | 'jobs' | 'resources' | 'contact';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const features = [
  {
    icon: <Psychology sx={{ fontSize: 36 }} />,
    title: 'AI Career Intelligence',
    desc: 'Personalised career path analysis powered by AI — get job-fit scores, skill gap insights, and curated opportunities matched to your unique profile.',
    color: '#e3f2fd',
    iconColor: '#1565c0',
  },
  {
    icon: <Groups sx={{ fontSize: 36 }} />,
    title: 'Peer Community',
    desc: 'Connect with students, alumni, and professionals who understand your journey. Join live workshops, accountability groups, and mentorship circles.',
    color: '#e8f5e9',
    iconColor: '#2e7d32',
  },
  {
    icon: <School sx={{ fontSize: 36 }} />,
    title: 'Skill Development',
    desc: 'Access curated free courses, certification guides, and hands-on learning tracks aligned to in-demand job roles across industries.',
    color: '#fff8e1',
    iconColor: '#f57f17',
  },
  {
    icon: <Work sx={{ fontSize: 36 }} />,
    title: 'Job-Ready Support',
    desc: 'Resume review, mock interviews, cover letter templates, and live job listings — everything you need to land your first or next opportunity.',
    color: '#fce4ec',
    iconColor: '#c62828',
  },
  {
    icon: <Handshake sx={{ fontSize: 36 }} />,
    title: 'CE Youth Program',
    desc: 'Dedicated support for care-experienced youth — navigating systems, building stability, and transitioning into meaningful careers with structured mentorship.',
    color: '#ede7f6',
    iconColor: '#4527a0',
  },
  {
    icon: <EmojiObjects sx={{ fontSize: 36 }} />,
    title: 'Workshops & Events',
    desc: 'Weekly live sessions on Google Meet covering interview prep, industry trends, mental health at work, and career strategy — all completely free.',
    color: '#e0f7fa',
    iconColor: '#006064',
  },
];

const stats = [
  { value: '1,200+', label: 'Community Members' },
  { value: '80+', label: 'Free Resources' },
  { value: '25+', label: 'Workshops Hosted' },
  { value: '6', label: 'Expert Team Members' },
];

const testimonials = [
  {
    name: 'Priya S.',
    role: 'Final Year Student, Bangalore',
    text: 'DreamSync helped me identify exactly which skills I was missing and pointed me to free resources to fill those gaps. Within 3 months, I had my first internship offer.',
    avatar: 'PS',
  },
  {
    name: 'Rohan M.',
    role: 'Career Changer, Pune',
    text: 'The community workshops are unlike anything else. Real conversations, real guidance — not generic advice. I finally feel like I have a plan.',
    avatar: 'RM',
  },
  {
    name: 'Divya K.',
    role: 'Care-Experienced Youth, Chennai',
    text: 'The CE Youth Program gave me more than career guidance. It gave me confidence and a community that genuinely cares about where I end up.',
    avatar: 'DK',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <Box>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0d2447 0%, #1a3a6b 50%, #2d5fa8 100%)',
          color: '#fff',
          pt: { xs: 10, md: 14 },
          pb: { xs: 10, md: 14 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              'radial-gradient(circle at 20% 80%, rgba(244,161,29,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 40%)',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Chip
                icon={<AutoAwesome sx={{ fontSize: 14 }} />}
                label="AI-Powered Career Intelligence"
                sx={{
                  bgcolor: 'rgba(244,161,29,0.2)',
                  color: '#f7be5c',
                  border: '1px solid rgba(244,161,29,0.3)',
                  mb: 3,
                  fontWeight: 600,
                  fontSize: '0.8rem',
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.25rem', sm: '3rem', md: '3.75rem' },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  mb: 3,
                  color: '#fff',
                }}
              >
                Where Every Dream
                <Box component="span" sx={{ color: 'secondary.main', display: 'block' }}>
                  Gets Direction.
                </Box>
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  color: 'rgba(255,255,255,0.82)',
                  mb: 4,
                  maxWidth: 540,
                  fontSize: { xs: '1rem', md: '1.125rem' },
                  lineHeight: 1.75,
                }}
              >
                DreamSync is India's AI-powered career intelligence and community platform built for
                students, job seekers, and care-experienced youth. Discover your path. Build your skills.
                Belong to a community that grows together.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  onClick={() => onNavigate('community')}
                  endIcon={<ArrowForward />}
                  sx={{ fontWeight: 700, px: 4, py: 1.5, fontSize: '1rem' }}
                >
                  Join the Community — Free
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => onNavigate('about')}
                  sx={{
                    color: '#fff',
                    borderColor: 'rgba(255,255,255,0.5)',
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
                  }}
                >
                  Learn Our Story
                </Button>
              </Stack>

              <Stack direction="row" spacing={3} sx={{ mt: 5, flexWrap: 'wrap', gap: 1 }}>
                {['No fees. Ever.', 'Open to all backgrounds', 'India-first. Global vision.'].map(
                  (item) => (
                    <Stack key={item} direction="row" alignItems="center" spacing={0.75}>
                      <CheckCircle sx={{ fontSize: 16, color: 'secondary.main' }} />
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
                        {item}
                      </Typography>
                    </Stack>
                  )
                )}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box
                sx={{
                  bgcolor: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 4,
                  p: 3,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Typography variant="overline" sx={{ color: 'secondary.light', mb: 2, display: 'block' }}>
                  Your AI Career Match
                </Typography>
                {[
                  { label: 'Profile Strength', value: '87%', color: '#4caf50' },
                  { label: 'Job-Fit Score', value: '92%', color: '#f4a11d' },
                  { label: 'Skill Gap Filled', value: '74%', color: '#2196f3' },
                ].map((item) => (
                  <Box key={item.label} sx={{ mb: 2.5 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                        {item.label}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700 }}>
                        {item.value}
                      </Typography>
                    </Stack>
                    <Box
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        sx={{
                          height: '100%',
                          width: item.value,
                          bgcolor: item.color,
                          borderRadius: 3,
                        }}
                      />
                    </Box>
                  </Box>
                ))}
                <Box
                  sx={{
                    mt: 3,
                    p: 2,
                    bgcolor: 'rgba(244,161,29,0.12)',
                    borderRadius: 2,
                    border: '1px solid rgba(244,161,29,0.2)',
                  }}
                >
                  <Typography variant="body2" sx={{ color: '#f7be5c', fontWeight: 600, mb: 0.5 }}>
                    AI Recommendation
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                    Complete your Python certification to unlock 14 new job matches in data analytics.
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ bgcolor: 'primary.main', py: 5 }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} justifyContent="center">
            {stats.map((stat) => (
              <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="h3"
                    sx={{ color: 'secondary.main', fontWeight: 800, mb: 0.5 }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip
              label="What We Offer"
              sx={{ bgcolor: 'primary.light', color: '#fff', mb: 2, fontWeight: 600 }}
            />
            <Typography variant="h2" sx={{ mb: 2, color: 'text.primary' }}>
              Everything You Need to Move Forward
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto', lineHeight: 1.8 }}
            >
              From AI-powered career analysis to live mentorship — DreamSync gives you the tools,
              community, and clarity to take your next step with confidence.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {features.map((feature) => (
              <Grid key={feature.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  sx={{
                    height: '100%',
                    p: 1,
                    cursor: 'default',
                    '&:hover': { transform: 'translateY(-4px)' },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Avatar
                      sx={{
                        bgcolor: feature.color,
                        color: feature.iconColor,
                        width: 60,
                        height: 60,
                        mb: 2.5,
                        borderRadius: 3,
                      }}
                    >
                      {feature.icon}
                    </Avatar>
                    <Typography variant="h5" sx={{ mb: 1.5, fontWeight: 700 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                      {feature.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          py: { xs: 8, md: 12 },
          background: 'linear-gradient(135deg, #f8faff 0%, #e3f2fd 100%)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h2" sx={{ mb: 2 }}>
              Voices from Our Community
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 520, mx: 'auto' }}>
              Real people. Real journeys. Real results.
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {testimonials.map((t) => (
              <Grid key={t.name} size={{ xs: 12, md: 4 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography
                      variant="body1"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.8,
                        mb: 3,
                        fontStyle: 'italic',
                      }}
                    >
                      "{t.text}"
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 700, fontSize: '0.875rem' }}>
                        {t.avatar}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {t.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {t.role}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          py: { xs: 10, md: 14 },
          background: 'linear-gradient(135deg, #0d2447 0%, #1a3a6b 100%)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              color: '#fff',
              mb: 2,
              fontSize: { xs: '1.875rem', md: '2.5rem' },
            }}
          >
            Your Career Journey Starts Here.
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'rgba(255,255,255,0.75)', mb: 5, fontSize: '1.1rem', lineHeight: 1.8 }}
          >
            Join thousands of dreamers across India who are taking control of their career with the
            right tools, community, and AI-powered guidance — all for free.
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => onNavigate('community')}
              endIcon={<ArrowForward />}
              sx={{ fontWeight: 700, px: 5, py: 1.5, fontSize: '1rem' }}
            >
              Join DreamSync — Free
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => onNavigate('resources')}
              sx={{
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.4)',
                px: 5,
                py: 1.5,
                fontSize: '1rem',
                '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
              }}
            >
              Explore Resources
            </Button>
          </Stack>
          <Typography
            variant="body2"
            sx={{ color: 'rgba(255,255,255,0.45)', mt: 4 }}
          >
            No registration fees. No premium walls. Just people helping people grow.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
