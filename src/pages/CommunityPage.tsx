import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Groups from '@mui/icons-material/Groups';
import VideoCall from '@mui/icons-material/VideoCall';
import CheckCircle from '@mui/icons-material/CheckCircle';
import CalendarMonth from '@mui/icons-material/CalendarMonth';
import Person from '@mui/icons-material/Person';
import Forum from '@mui/icons-material/Forum';
import ArrowForward from '@mui/icons-material/ArrowForward';
import EmojiPeople from '@mui/icons-material/EmojiPeople';
import StarBorder from '@mui/icons-material/StarBorder';

type Page = 'home' | 'about' | 'community' | 'jobs' | 'resources' | 'contact';

interface CommunityPageProps {
  onNavigate: (page: Page) => void;
}

const workshops = [
  {
    title: 'Resume Masterclass',
    desc: 'Build a job-winning resume that passes ATS filters and impresses recruiters.',
    day: 'Every Monday',
    time: '7:00 PM IST',
    type: 'Beginner Friendly',
  },
  {
    title: 'AI Tools for Job Seekers',
    desc: 'Harness AI tools to accelerate your job search, prep smarter, and stand out.',
    day: 'Every Wednesday',
    time: '7:30 PM IST',
    type: 'All Levels',
  },
  {
    title: 'Mock Interview Bootcamp',
    desc: 'Practice real interview scenarios with peer reviewers and expert feedback.',
    day: 'Every Friday',
    time: '6:00 PM IST',
    type: 'Interactive',
  },
  {
    title: 'CE Youth Special Sessions',
    desc: 'Dedicated support for care-experienced youth — navigating careers from the ground up.',
    day: 'Bi-weekly Saturday',
    time: '4:00 PM IST',
    type: 'CE Focused',
  },
  {
    title: 'Career Clarity Workshop',
    desc: 'Unsure about your direction? This session helps you map your strengths to opportunities.',
    day: 'Monthly',
    time: '5:00 PM IST',
    type: 'Self-Discovery',
  },
  {
    title: 'Industry Insider Talks',
    desc: 'Professionals from tech, finance, healthcare, and more share real-world career journeys.',
    day: 'Monthly',
    time: '6:30 PM IST',
    type: 'Expert Talk',
  },
];

const benefits = [
  'Live workshops on Google Meet — attend from anywhere in India',
  'Access to a growing library of career resources and guides',
  'Peer accountability groups to keep you on track',
  'Direct access to mentors and industry professionals',
  'CE Youth dedicated support track with structured mentorship',
  'Resume reviews and mock interview practice',
  'AI-powered job matching and skill gap analysis',
  'Networking with students and professionals across India',
  'A safe, non-judgmental space to ask questions and grow',
];

const communityTypes = [
  {
    icon: <Person sx={{ fontSize: 30 }} />,
    label: 'Students',
    desc: 'Undergrad, postgrad, and fresh graduates navigating the jump from education to employment.',
    color: '#e3f2fd',
    iconColor: '#1565c0',
  },
  {
    icon: <EmojiPeople sx={{ fontSize: 30 }} />,
    label: 'Job Seekers',
    desc: 'Actively searching for your next opportunity? We have the tools, community, and guidance you need.',
    color: '#e8f5e9',
    iconColor: '#2e7d32',
  },
  {
    icon: <StarBorder sx={{ fontSize: 30 }} />,
    label: 'CE Youth',
    desc: 'Care-experienced young people building careers with dedicated, trauma-informed support.',
    color: '#fce4ec',
    iconColor: '#c62828',
  },
  {
    icon: <Forum sx={{ fontSize: 30 }} />,
    label: 'Mentors',
    desc: 'Professionals ready to give back — sharing experience, time, and guidance with the next generation.',
    color: '#fff8e1',
    iconColor: '#f57f17',
  },
];

export default function CommunityPage({ onNavigate }: CommunityPageProps) {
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
            icon={<Groups sx={{ fontSize: 14 }} />}
            label="The DreamSync Community"
            sx={{ bgcolor: 'rgba(244,161,29,0.2)', color: '#f7be5c', mb: 3, fontWeight: 600 }}
          />
          <Typography
            variant="h2"
            sx={{ color: '#fff', mb: 3, fontSize: { xs: '2rem', md: '2.75rem' } }}
          >
            You Don't Have to Figure It Out
            <Box component="span" sx={{ color: 'secondary.main' }}> Alone.</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255,255,255,0.78)',
              lineHeight: 1.9,
              fontSize: '1.05rem',
              maxWidth: 600,
              mx: 'auto',
              mb: 5,
            }}
          >
            DreamSync's community brings together students, career changers, care-experienced youth,
            and mentors under one roof. Weekly workshops, peer support, and real conversations — all
            on Google Meet. All free. All accessible.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            component="a"
            href="mailto:dreamsyncbangalore@gmail.com?subject=Join DreamSync Community"
            endIcon={<ArrowForward />}
            sx={{ fontWeight: 700, px: 5, py: 1.5, fontSize: '1rem' }}
          >
            Request to Join — Free
          </Button>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mt: 2 }}>
            Reach out to us directly — we'll onboard you personally.
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h2" sx={{ mb: 2 }}>
              Who Is This Community For?
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 520, mx: 'auto' }}>
              Whether you're starting out, starting over, or stepping up — there's a seat for you here.
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {communityTypes.map((ct) => (
              <Grid key={ct.label} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent sx={{ p: 3.5 }}>
                    <Avatar
                      sx={{
                        bgcolor: ct.color,
                        color: ct.iconColor,
                        width: 60,
                        height: 60,
                        mb: 2,
                        mx: 'auto',
                        borderRadius: 3,
                      }}
                    >
                      {ct.icon}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {ct.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                      {ct.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f0f4ff' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip
              icon={<VideoCall sx={{ fontSize: 14 }} />}
              label="Live Workshops on Google Meet"
              sx={{ bgcolor: 'primary.main', color: '#fff', mb: 3, fontWeight: 600 }}
            />
            <Typography variant="h2" sx={{ mb: 2 }}>
              Weekly Workshops — Attend from Anywhere
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 560, mx: 'auto' }}>
              Every session is hosted live on Google Meet. No recording required, no prior experience
              needed. Just show up, participate, and grow.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {workshops.map((ws) => (
              <Grid key={ws.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Chip
                      label={ws.type}
                      size="small"
                      sx={{ bgcolor: 'secondary.light', color: 'text.primary', mb: 2, fontWeight: 600 }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {ws.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2.5 }}>
                      {ws.desc}
                    </Typography>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <CalendarMonth sx={{ fontSize: 16, color: 'primary.main' }} />
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {ws.day} · {ws.time}
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip
                label="Community Benefits"
                sx={{ bgcolor: 'secondary.main', color: '#000', mb: 2, fontWeight: 600 }}
              />
              <Typography variant="h3" sx={{ mb: 3 }}>
                What You Get When You Join
              </Typography>
              <List disablePadding>
                {benefits.map((b) => (
                  <ListItem key={b} disableGutters sx={{ py: 0.75 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={b}
                      primaryTypographyProps={{ variant: 'body2', color: 'text.secondary', lineHeight: 1.6 }}
                    />
                  </ListItem>
                ))}
              </List>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  bgcolor: 'primary.main',
                  borderRadius: 4,
                  p: 5,
                  color: '#fff',
                  textAlign: 'center',
                }}
              >
                <VideoCall sx={{ fontSize: 56, color: 'secondary.main', mb: 2 }} />
                <Typography variant="h4" sx={{ color: '#fff', mb: 2 }}>
                  Join Us on Google Meet
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.8, mb: 4 }}
                >
                  All our live sessions are hosted on Google Meet — no downloads, no subscriptions.
                  Just a link, your curiosity, and a willingness to grow.
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  component="a"
                  href="mailto:dreamsyncbangalore@gmail.com?subject=Join DreamSync Community"
                  sx={{ fontWeight: 700, px: 4, py: 1.5, mb: 2 }}
                >
                  Get Onboarded Today
                </Button>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', mt: 1 }}>
                  Write to us at dreamsyncbangalore@gmail.com
                </Typography>
              </Box>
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
            Ready to Join?
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(0,0,0,0.65)', mb: 4, fontSize: '1.05rem' }}>
            Reach out to us and we'll personally onboard you into the DreamSync family.
            No applications, no interviews — just a warm welcome.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              component="a"
              href="mailto:dreamsyncbangalore@gmail.com?subject=Join DreamSync Community"
              sx={{
                bgcolor: 'primary.dark',
                color: '#fff',
                fontWeight: 700,
                px: 4,
                py: 1.5,
                '&:hover': { bgcolor: 'primary.main' },
              }}
            >
              Email Us to Join
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => onNavigate('contact')}
              sx={{
                borderColor: 'rgba(0,0,0,0.3)',
                color: '#0d1b2e',
                px: 4,
                py: 1.5,
                '&:hover': { borderColor: '#0d1b2e', bgcolor: 'rgba(0,0,0,0.05)' },
              }}
            >
              Contact Us
            </Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
