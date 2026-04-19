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
import InputAdornment from '@mui/material/InputAdornment';
import Work from '@mui/icons-material/Work';
import Search from '@mui/icons-material/Search';
import LocationOn from '@mui/icons-material/LocationOn';
import AccessTime from '@mui/icons-material/AccessTime';
import TrendingUp from '@mui/icons-material/TrendingUp';
import Psychology from '@mui/icons-material/Psychology';
import ArrowForward from '@mui/icons-material/ArrowForward';
import BusinessCenter from '@mui/icons-material/BusinessCenter';
import School from '@mui/icons-material/School';

type Page = 'home' | 'about' | 'community' | 'jobs' | 'resources' | 'contact';

interface JobsPageProps {
  onNavigate: (page: Page) => void;
}

const featuredJobs = [
  {
    title: 'Data Analyst (Entry Level)',
    company: 'Tech Startup, Bangalore',
    location: 'Bangalore / Hybrid',
    type: 'Full-time',
    exp: 'Fresher – 1 Year',
    tags: ['Python', 'SQL', 'Excel'],
    match: '94%',
    color: '#e3f2fd',
    iconColor: '#1565c0',
  },
  {
    title: 'Content Writer',
    company: 'EdTech Platform, Remote',
    location: 'Remote (India)',
    type: 'Full-time',
    exp: 'Fresher – 2 Years',
    tags: ['Writing', 'SEO', 'Research'],
    match: '88%',
    color: '#e8f5e9',
    iconColor: '#2e7d32',
  },
  {
    title: 'Customer Success Associate',
    company: 'SaaS Company, Pune',
    location: 'Pune / Remote',
    type: 'Full-time',
    exp: 'Fresher – 1 Year',
    tags: ['Communication', 'CRM', 'Support'],
    match: '91%',
    color: '#fff8e1',
    iconColor: '#f57f17',
  },
  {
    title: 'UI/UX Designer (Intern)',
    company: 'Design Agency, Mumbai',
    location: 'Mumbai / Remote',
    type: 'Internship',
    exp: 'Student / Fresher',
    tags: ['Figma', 'Adobe XD', 'Research'],
    match: '85%',
    color: '#fce4ec',
    iconColor: '#c62828',
  },
  {
    title: 'HR Coordinator',
    company: 'MNC, Hyderabad',
    location: 'Hyderabad',
    type: 'Full-time',
    exp: '0–2 Years',
    tags: ['Recruitment', 'Excel', 'Communication'],
    match: '79%',
    color: '#ede7f6',
    iconColor: '#4527a0',
  },
  {
    title: 'Sales Development Rep',
    company: 'B2B SaaS, Delhi NCR',
    location: 'Delhi NCR / Hybrid',
    type: 'Full-time',
    exp: 'Fresher – 1 Year',
    tags: ['Sales', 'Cold Calling', 'CRM'],
    match: '82%',
    color: '#e0f7fa',
    iconColor: '#006064',
  },
];

const categories = [
  { label: 'Technology', count: '340+ Jobs', icon: <Psychology /> },
  { label: 'Marketing', count: '180+ Jobs', icon: <TrendingUp /> },
  { label: 'Education', count: '120+ Jobs', icon: <School /> },
  { label: 'Business', count: '200+ Jobs', icon: <BusinessCenter /> },
];

const aiFeatures = [
  {
    title: 'Smart Job Matching',
    desc: 'Our AI analyses your skills, experience, and aspirations to surface the most relevant opportunities — saving you hours of searching.',
  },
  {
    title: 'Skill Gap Alerts',
    desc: 'Instantly see which skills are needed for roles you want. We then link you to free resources to close those gaps quickly.',
  },
  {
    title: 'Application Tips',
    desc: 'For each job, get AI-generated tips on how to tailor your resume and cover letter to maximise your chances.',
  },
];

export default function JobsPage({ onNavigate }: JobsPageProps) {
  return (
    <Box>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0d2447 0%, #1a3a6b 100%)',
          color: '#fff',
          py: { xs: 10, md: 14 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Chip
                icon={<Work sx={{ fontSize: 14 }} />}
                label="AI-Powered Job Board"
                sx={{ bgcolor: 'rgba(244,161,29,0.2)', color: '#f7be5c', mb: 3, fontWeight: 600 }}
              />
              <Typography
                variant="h2"
                sx={{ color: '#fff', mb: 3, fontSize: { xs: '2rem', md: '2.75rem' } }}
              >
                Find Jobs That Actually
                <Box component="span" sx={{ color: 'secondary.main' }}> Fit You.</Box>
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.9, mb: 4, maxWidth: 520 }}
              >
                DreamSync's job board is built for entry-level candidates, freshers, and career
                changers. Every listing comes with an AI match score so you know exactly where to
                focus your energy.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
                    Search Jobs
                  </Typography>
                  <Stack spacing={2}>
                    <TextField
                      placeholder="Job title, skill, or keyword"
                      size="small"
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search sx={{ color: 'text.secondary' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <TextField
                      placeholder="Location or Remote"
                      size="small"
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LocationOn sx={{ color: 'text.secondary' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      size="large"
                      sx={{ fontWeight: 700 }}
                    >
                      Search Jobs
                    </Button>
                  </Stack>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 1.5 }}>
                    Join the community to unlock personalised AI job matching.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 5 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
              <Box>
                <Typography variant="h3" sx={{ mb: 1 }}>
                  Featured Opportunities
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Curated for freshers, students, and early professionals
                </Typography>
              </Box>
              <Chip
                label="AI Match Scores Shown"
                sx={{ bgcolor: 'secondary.light', fontWeight: 600 }}
              />
            </Stack>
          </Box>

          <Grid container spacing={3}>
            {featuredJobs.map((job) => (
              <Grid key={job.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                      <Avatar
                        sx={{
                          bgcolor: job.color,
                          color: job.iconColor,
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                        }}
                      >
                        <Work />
                      </Avatar>
                      <Chip
                        label={`${job.match} Match`}
                        size="small"
                        sx={{ bgcolor: '#e8f5e9', color: '#2e7d32', fontWeight: 700 }}
                      />
                    </Stack>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, lineHeight: 1.3 }}>
                      {job.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, fontWeight: 500 }}>
                      {job.company}
                    </Typography>

                    <Stack spacing={0.75} sx={{ mb: 2.5 }}>
                      <Stack direction="row" alignItems="center" spacing={0.75}>
                        <LocationOn sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>{job.location}</Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={0.75}>
                        <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>{job.type} · {job.exp}</Typography>
                      </Stack>
                    </Stack>

                    <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap sx={{ mb: 2.5 }}>
                      {job.tags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem' }}
                        />
                      ))}
                    </Stack>

                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      size="small"
                      onClick={() => onNavigate('community')}
                      endIcon={<ArrowForward />}
                      sx={{ fontWeight: 600 }}
                    >
                      View & Apply
                    </Button>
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
              label="Browse by Category"
              sx={{ bgcolor: 'primary.main', color: '#fff', mb: 2, fontWeight: 600 }}
            />
            <Typography variant="h3" sx={{ mb: 2 }}>
              Explore Job Categories
            </Typography>
          </Box>
          <Grid container spacing={3} justifyContent="center">
            {categories.map((cat) => (
              <Grid key={cat.label} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ textAlign: 'center', cursor: 'pointer' }}>
                  <CardContent sx={{ p: 4 }}>
                    <Avatar
                      sx={{ bgcolor: 'primary.main', color: '#fff', width: 56, height: 56, mx: 'auto', mb: 2, borderRadius: 3 }}
                    >
                      {cat.icon}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {cat.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {cat.count}
                    </Typography>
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
                icon={<Psychology sx={{ fontSize: 14 }} />}
                label="AI Career Intelligence"
                sx={{ bgcolor: 'secondary.main', color: '#000', mb: 2, fontWeight: 600 }}
              />
              <Typography variant="h3" sx={{ mb: 3 }}>
                Not Just a Job Board.
                <br />An Intelligence Engine.
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 4 }}>
                While traditional job boards show you listings, DreamSync's AI understands you — your
                skills, aspirations, and gaps — and surfaces opportunities that actually match where
                you are and where you want to go.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={() => onNavigate('community')}
                endIcon={<ArrowForward />}
                sx={{ fontWeight: 700 }}
              >
                Join to Unlock AI Matching
              </Button>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack spacing={3}>
                {aiFeatures.map((f, i) => (
                  <Card key={f.title}>
                    <CardContent sx={{ p: 3, display: 'flex', gap: 2 }}>
                      <Avatar
                        sx={{ bgcolor: 'primary.main', color: '#fff', width: 40, height: 40, flexShrink: 0 }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: 800 }}>
                          {i + 1}
                        </Typography>
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                          {f.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                          {f.desc}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
