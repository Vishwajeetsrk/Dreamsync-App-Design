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
import Divider from '@mui/material/Divider';
import School from '@mui/icons-material/School';
import MenuBook from '@mui/icons-material/MenuBook';
import Description from '@mui/icons-material/Description';
import VideoLibrary from '@mui/icons-material/VideoLibrary';
import Psychology from '@mui/icons-material/Psychology';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Star from '@mui/icons-material/Star';
import AccessTime from '@mui/icons-material/AccessTime';
import Download from '@mui/icons-material/Download';
import PlayCircle from '@mui/icons-material/PlayCircle';

type Page = 'home' | 'about' | 'community' | 'jobs' | 'resources' | 'contact';

interface ResourcesPageProps {
  onNavigate: (page: Page) => void;
}

const categories = [
  {
    icon: <School sx={{ fontSize: 28 }} />,
    label: 'Free Courses',
    count: '30+',
    color: '#e3f2fd',
    iconColor: '#1565c0',
  },
  {
    icon: <MenuBook sx={{ fontSize: 28 }} />,
    label: 'Career Guides',
    count: '20+',
    color: '#e8f5e9',
    iconColor: '#2e7d32',
  },
  {
    icon: <Description sx={{ fontSize: 28 }} />,
    label: 'Templates',
    count: '15+',
    color: '#fff8e1',
    iconColor: '#f57f17',
  },
  {
    icon: <VideoLibrary sx={{ fontSize: 28 }} />,
    label: 'Workshop Replays',
    count: '25+',
    color: '#fce4ec',
    iconColor: '#c62828',
  },
  {
    icon: <Psychology sx={{ fontSize: 28 }} />,
    label: 'AI Tools & Tips',
    count: '10+',
    color: '#ede7f6',
    iconColor: '#4527a0',
  },
];

const featuredResources = [
  {
    type: 'Guide',
    typeIcon: <MenuBook sx={{ fontSize: 14 }} />,
    typeColor: '#e8f5e9',
    typeTextColor: '#2e7d32',
    title: 'The Complete Resume Handbook for Indian Job Seekers',
    desc: 'From structure and formatting to ATS optimisation — a step-by-step guide to building a resume that gets callbacks.',
    rating: '4.9',
    time: '45 min read',
    tag: 'Most Popular',
    tagColor: '#f4a11d',
    icon: <Description />,
    iconBg: '#e8f5e9',
    iconColor: '#2e7d32',
  },
  {
    type: 'Course',
    typeIcon: <School sx={{ fontSize: 14 }} />,
    typeColor: '#e3f2fd',
    typeTextColor: '#1565c0',
    title: 'Python for Beginners — Career-Focused Track',
    desc: 'Learn Python from scratch with practical exercises designed around real job requirements in data, automation, and analytics.',
    rating: '4.8',
    time: '8 hrs',
    tag: 'Skill Builder',
    tagColor: '#1565c0',
    icon: <School />,
    iconBg: '#e3f2fd',
    iconColor: '#1565c0',
  },
  {
    type: 'Template',
    typeIcon: <Description sx={{ fontSize: 14 }} />,
    typeColor: '#fff8e1',
    typeTextColor: '#f57f17',
    title: 'Cover Letter Templates — 10 Industry-Specific Formats',
    desc: 'Ready-to-edit cover letter templates for tech, marketing, finance, education, and more — with guidance notes for each.',
    rating: '4.7',
    time: 'Instant use',
    tag: 'Time Saver',
    tagColor: '#f57f17',
    icon: <Description />,
    iconBg: '#fff8e1',
    iconColor: '#f57f17',
  },
  {
    type: 'Guide',
    typeIcon: <MenuBook sx={{ fontSize: 14 }} />,
    typeColor: '#e8f5e9',
    typeTextColor: '#2e7d32',
    title: 'LinkedIn Profile Optimisation for Indian Professionals',
    desc: 'Turn your LinkedIn profile into a recruiter magnet with this comprehensive guide covering every section.',
    rating: '4.8',
    time: '30 min read',
    tag: 'High Impact',
    tagColor: '#c62828',
    icon: <MenuBook />,
    iconBg: '#e8f5e9',
    iconColor: '#2e7d32',
  },
  {
    type: 'AI Tools',
    typeIcon: <Psychology sx={{ fontSize: 14 }} />,
    typeColor: '#ede7f6',
    typeTextColor: '#4527a0',
    title: 'Top Free AI Tools for Your Job Search in 2025',
    desc: 'Discover 15+ free AI tools that can help you prep interviews, write cover letters, and research companies faster.',
    rating: '4.9',
    time: '20 min read',
    tag: 'Trending',
    tagColor: '#6a1b9a',
    icon: <Psychology />,
    iconBg: '#ede7f6',
    iconColor: '#4527a0',
  },
  {
    type: 'Workshop',
    typeIcon: <VideoLibrary sx={{ fontSize: 14 }} />,
    typeColor: '#fce4ec',
    typeTextColor: '#c62828',
    title: 'Mock Interview Masterclass — Replay',
    desc: 'Watch a full mock interview session with real-time feedback and expert commentary on what works and what doesn\'t.',
    rating: '4.6',
    time: '1.5 hrs',
    tag: 'Community Fav',
    tagColor: '#00695c',
    icon: <PlayCircle />,
    iconBg: '#fce4ec',
    iconColor: '#c62828',
  },
];

const ceResources = [
  'Understanding Your Rights as a Care Leaver in India',
  'Financial Literacy for Care-Experienced Youth',
  'Building Your Professional Identity from Scratch',
  'Housing and Stability While Job Searching',
  'Navigating Workplace Mental Health',
  'Mentorship Matching — CE Youth Priority Track',
];

export default function ResourcesPage({ onNavigate }: ResourcesPageProps) {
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
            icon={<School sx={{ fontSize: 14 }} />}
            label="Free Career Resources"
            sx={{ bgcolor: 'rgba(244,161,29,0.2)', color: '#f7be5c', mb: 3, fontWeight: 600 }}
          />
          <Typography
            variant="h2"
            sx={{ color: '#fff', mb: 3, fontSize: { xs: '2rem', md: '2.75rem' } }}
          >
            Everything You Need to Grow —
            <Box component="span" sx={{ color: 'secondary.main' }}> All Free.</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255,255,255,0.78)',
              lineHeight: 1.9,
              fontSize: '1.05rem',
              maxWidth: 580,
              mx: 'auto',
            }}
          >
            Courses, guides, templates, workshop replays, and AI tool roundups — curated for Indian
            job seekers and students who want to grow without paying a premium. Quality resources
            should never be locked behind a paywall.
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={2} justifyContent="center">
            {categories.map((cat) => (
              <Grid key={cat.label} size={{ xs: 6, sm: 4, md: 'auto' }}>
                <Card
                  sx={{
                    textAlign: 'center',
                    cursor: 'pointer',
                    px: 2,
                    minWidth: { md: 150 },
                  }}
                >
                  <CardContent sx={{ p: 2.5, pb: '20px !important' }}>
                    <Avatar
                      sx={{
                        bgcolor: cat.color,
                        color: cat.iconColor,
                        width: 48,
                        height: 48,
                        mx: 'auto',
                        mb: 1.5,
                        borderRadius: 2,
                      }}
                    >
                      {cat.icon}
                    </Avatar>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.25 }}>
                      {cat.label}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {cat.count}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: '#f8faff' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 6 }}>
            <Typography variant="h3" sx={{ mb: 1 }}>
              Featured Resources
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              Handpicked by our team and rated by the community
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {featuredResources.map((res) => (
              <Grid key={res.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Avatar
                        sx={{ bgcolor: res.iconBg, color: res.iconColor, width: 44, height: 44, borderRadius: 2 }}
                      >
                        {res.icon}
                      </Avatar>
                      <Chip
                        label={res.tag}
                        size="small"
                        sx={{ bgcolor: res.tagColor + '20', color: res.tagColor, fontWeight: 700 }}
                      />
                    </Stack>
                    <Chip
                      icon={res.typeIcon}
                      label={res.type}
                      size="small"
                      sx={{ bgcolor: res.typeColor, color: res.typeTextColor, fontWeight: 600, mb: 1.5, width: 'fit-content' }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, lineHeight: 1.35, flex: 1 }}>
                      {res.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2.5 }}>
                      {res.desc}
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={1.5}>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <Star sx={{ fontSize: 14, color: '#f4a11d' }} />
                          <Typography variant="caption" sx={{ fontWeight: 700 }}>{res.rating}</Typography>
                        </Stack>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>{res.time}</Typography>
                        </Stack>
                      </Stack>
                      <Button
                        variant="text"
                        size="small"
                        endIcon={res.type === 'Template' ? <Download /> : <ArrowForward />}
                        onClick={() => onNavigate('community')}
                        sx={{ fontWeight: 600, fontSize: '0.8rem' }}
                      >
                        {res.type === 'Template' ? 'Download' : 'Access Free'}
                      </Button>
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
              <Box
                sx={{
                  bgcolor: '#c62828',
                  borderRadius: 4,
                  p: 4,
                  color: '#fff',
                }}
              >
                <Chip
                  label="CE Youth Resources"
                  sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', mb: 3, fontWeight: 600 }}
                />
                <Typography variant="h4" sx={{ color: '#fff', mb: 2 }}>
                  Dedicated Resources for Care-Experienced Youth
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.82)', lineHeight: 1.9, mb: 3 }}>
                  We know your journey looks different. That's why we've created a dedicated resource
                  track designed specifically for care-experienced young people — covering everything
                  from rights and finances to career building and mental health.
                </Typography>
                <Stack spacing={1.5}>
                  {ceResources.map((r) => (
                    <Typography key={r} variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box component="span" sx={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', bgcolor: '#f7be5c', flexShrink: 0 }} />
                      {r}
                    </Typography>
                  ))}
                </Stack>
                <Button
                  variant="contained"
                  sx={{ mt: 3, bgcolor: '#fff', color: '#c62828', fontWeight: 700, '&:hover': { bgcolor: '#f5f5f5' } }}
                  onClick={() => onNavigate('community')}
                >
                  Access CE Resources
                </Button>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip
                label="Why It's All Free"
                sx={{ bgcolor: 'secondary.main', color: '#000', mb: 2, fontWeight: 600 }}
              />
              <Typography variant="h3" sx={{ mb: 2.5 }}>
                No Paywalls. No Premium Tiers.
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 3 }}>
                At DreamSync, we fundamentally believe that access to quality career guidance should
                not be determined by how much you can afford. Every resource on our platform is free —
                not free with conditions, not free for a limited time, but genuinely free.
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 4 }}>
                We're funded by impact, not by subscriptions. Our sustainability comes from
                partnerships, not from charging the very people we're trying to help.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={() => onNavigate('community')}
                endIcon={<ArrowForward />}
                sx={{ fontWeight: 700 }}
              >
                Join to Access Everything
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          py: { xs: 8, md: 10 },
          background: 'linear-gradient(135deg, #0d2447 0%, #1a3a6b 100%)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ color: '#fff', mb: 2 }}>
            Want to Contribute a Resource?
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.75)', mb: 4, lineHeight: 1.8 }}>
            If you're an educator, professional, or creator with something valuable to share with our
            community, we'd love to hear from you. Let's grow this library together.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={() => onNavigate('contact')}
            endIcon={<ArrowForward />}
            sx={{ fontWeight: 700, px: 4, py: 1.5 }}
          >
            Reach Out to Us
          </Button>
        </Container>
      </Box>
    </Box>
  );
}
