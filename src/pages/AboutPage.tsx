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
import Divider from '@mui/material/Divider';
import LinkedIn from '@mui/icons-material/LinkedIn';
import Visibility from '@mui/icons-material/Visibility';
import Flag from '@mui/icons-material/Flag';
import Favorite from '@mui/icons-material/Favorite';

type Page = 'home' | 'about' | 'community' | 'jobs' | 'resources' | 'contact';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

const team = [
  {
    name: 'Anand Biniya',
    role: 'Leadership',
    bio: 'Visionary leader driving the mission of DreamSync with a passion for social impact and career equity. Anand brings strategic direction and community leadership to everything DreamSync does.',
    linkedin: 'https://www.linkedin.com/in/anandbin/',
    initials: 'AB',
    color: '#1565c0',
  },
  {
    name: 'Ayush Bajpai',
    role: 'Operations',
    bio: 'Keeps the DreamSync engine running — from partnerships and processes to community onboarding. Ayush ensures every member gets a seamless, high-quality experience from day one.',
    linkedin: 'https://www.linkedin.com/in/ayush-bajpai25/',
    initials: 'AY',
    color: '#2e7d32',
  },
  {
    name: 'Vishwajeet',
    role: 'CE Training',
    bio: 'Designs and delivers specialised training programs for care-experienced youth. Vishwajeet is committed to creating safe, structured pathways that empower CE youth to thrive in the workforce.',
    linkedin: 'https://www.linkedin.com/in/vishwajeetsrk/',
    initials: 'VJ',
    color: '#c62828',
  },
  {
    name: 'Chaitanya Khaleja',
    role: 'Programme',
    bio: 'Architects DreamSync\'s flagship programmes — from workshop design to curriculum development. Chaitanya ensures every event and resource delivers real, measurable value to members.',
    linkedin: 'https://www.linkedin.com/in/chaitanya-khaleja-975502255/',
    initials: 'CK',
    color: '#6a1b9a',
  },
  {
    name: 'Nisha Das',
    role: 'Resources',
    bio: 'Curates and manages DreamSync\'s growing library of free learning materials, guides, and tools. Nisha is dedicated to making quality career resources accessible to everyone, regardless of background.',
    linkedin: 'https://www.linkedin.com/in/nisha-das-ab9bb5246/',
    initials: 'ND',
    color: '#e65100',
  },
  {
    name: 'Hrithik Kumar',
    role: 'Project Management',
    bio: 'Brings structure and momentum to DreamSync\'s initiatives. Hrithik ensures that projects are delivered on time, teams are aligned, and every community member\'s voice is heard and acted upon.',
    linkedin: 'https://www.linkedin.com/in/kumar-hrithik/',
    initials: 'HK',
    color: '#00695c',
  },
];

const values = [
  {
    icon: <Visibility sx={{ fontSize: 32 }} />,
    title: 'Radical Transparency',
    desc: 'We operate openly — sharing our learnings, mistakes, and milestones with our community. No gatekeeping, no fine print.',
  },
  {
    icon: <Favorite sx={{ fontSize: 32 }} />,
    title: 'People Over Metrics',
    desc: 'Every decision we make is centred on genuine human impact — not vanity numbers. One life changed matters more than a thousand followers.',
  },
  {
    icon: <Flag sx={{ fontSize: 32 }} />,
    title: 'Access as a Right',
    desc: 'Career guidance, mentorship, and quality resources should not be a privilege. We make everything free, without compromise.',
  },
];

const milestones = [
  { year: '2023', event: 'DreamSync founded in Bangalore with a mission to democratise career access.' },
  { year: 'Early 2024', event: 'First community cohort launched — 100+ members within the first month.' },
  { year: 'Mid 2024', event: 'CE Youth Programme launched; partnerships formed with welfare organisations.' },
  { year: 'Late 2024', event: 'Crossed 1,000 active community members; 20+ workshops hosted.' },
  { year: '2025', event: 'AI career intelligence tools launched; expanding to national reach.' },
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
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
            label="Our Story"
            sx={{ bgcolor: 'rgba(244,161,29,0.2)', color: '#f7be5c', mb: 3, fontWeight: 600 }}
          />
          <Typography
            variant="h2"
            sx={{ color: '#fff', mb: 3, fontSize: { xs: '2rem', md: '2.75rem' } }}
          >
            Built for Dreamers,
            <Box component="span" sx={{ color: 'secondary.main' }}> by Dreamers</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.9, fontSize: '1.05rem', maxWidth: 620, mx: 'auto' }}
          >
            DreamSync was born from a simple but urgent belief: every young person — regardless of
            background, circumstance, or resources — deserves a clear path to a meaningful career.
            We started in Bangalore. We're growing across India. And we're just getting started.
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip
                label="Mission"
                sx={{ bgcolor: 'primary.main', color: '#fff', mb: 2, fontWeight: 600 }}
              />
              <Typography variant="h3" sx={{ mb: 2.5 }}>
                Our Mission
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 3 }}>
                To democratise career intelligence by combining the power of AI with genuine human
                connection — so that every student, job seeker, and care-experienced young person has
                the tools, community, and confidence to move forward.
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
                We don't believe in paywalls, gatekeeping, or one-size-fits-all advice. DreamSync is
                built on the principle that access to quality career support is a right — not a privilege.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  bgcolor: 'primary.main',
                  borderRadius: 4,
                  p: 4,
                  color: '#fff',
                }}
              >
                <Chip
                  label="Vision"
                  sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', mb: 3, fontWeight: 600 }}
                />
                <Typography variant="h4" sx={{ mb: 2, color: '#fff' }}>
                  Our Vision
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: 'rgba(255,255,255,0.82)', lineHeight: 1.9, mb: 3 }}
                >
                  A world where your background never limits your career. Where AI and community
                  work together to surface opportunities you never knew existed — and give you the
                  support to seize them.
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.82)', lineHeight: 1.9 }}>
                  India-first. Youth-first. Impact-first. Scaling globally with the same soul we
                  started with in Bangalore.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f0f4ff' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h2" sx={{ mb: 2 }}>What We Stand For</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 520, mx: 'auto' }}>
              Three principles guide every decision we make at DreamSync.
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {values.map((v) => (
              <Grid key={v.title} size={{ xs: 12, md: 4 }}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent sx={{ p: 4 }}>
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        color: '#fff',
                        width: 64,
                        height: 64,
                        mb: 2.5,
                        mx: 'auto',
                        borderRadius: 3,
                      }}
                    >
                      {v.icon}
                    </Avatar>
                    <Typography variant="h5" sx={{ mb: 1.5, fontWeight: 700 }}>
                      {v.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                      {v.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip
              label="Our Journey"
              sx={{ bgcolor: 'secondary.main', color: '#000', mb: 2, fontWeight: 600 }}
            />
            <Typography variant="h2" sx={{ mb: 2 }}>How We Got Here</Typography>
          </Box>
          <Stack spacing={0}>
            {milestones.map((m, i) => (
              <Box key={m.year} sx={{ display: 'flex', gap: 3 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 48 }}>
                  <Avatar
                    sx={{
                      bgcolor: 'primary.main',
                      width: 40,
                      height: 40,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    {i + 1}
                  </Avatar>
                  {i < milestones.length - 1 && (
                    <Box sx={{ width: 2, flex: 1, bgcolor: 'divider', my: 1 }} />
                  )}
                </Box>
                <Box sx={{ pb: 4 }}>
                  <Chip
                    label={m.year}
                    size="small"
                    sx={{ bgcolor: 'secondary.light', color: 'text.primary', mb: 1, fontWeight: 600 }}
                  />
                  <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                    {m.event}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f0f4ff' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip
              label="Meet the Team"
              sx={{ bgcolor: 'primary.main', color: '#fff', mb: 2, fontWeight: 600 }}
            />
            <Typography variant="h2" sx={{ mb: 2 }}>
              The People Behind DreamSync
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 580, mx: 'auto' }}>
              A passionate team of professionals, educators, and community builders united by a
              shared conviction — that no dream should go unrealised because of a lack of guidance.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {team.map((member) => (
              <Grid key={member.name} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3.5 }}>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2.5 }}>
                      <Avatar
                        sx={{
                          bgcolor: member.color,
                          color: '#fff',
                          width: 52,
                          height: 52,
                          fontWeight: 700,
                          fontSize: '1rem',
                        }}
                      >
                        {member.initials}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                          {member.name}
                        </Typography>
                        <Chip
                          label={member.role}
                          size="small"
                          sx={{
                            bgcolor: member.color + '18',
                            color: member.color,
                            fontWeight: 600,
                            fontSize: '0.7rem',
                            mt: 0.5,
                          }}
                        />
                      </Box>
                    </Stack>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2.5 }}>
                      {member.bio}
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<LinkedIn />}
                      component="a"
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ borderColor: '#0077b5', color: '#0077b5', '&:hover': { borderColor: '#005885', bgcolor: '#e8f4fd' } }}
                    >
                      LinkedIn
                    </Button>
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
          background: 'linear-gradient(135deg, #0d2447 0%, #1a3a6b 100%)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ color: '#fff', mb: 2 }}>
            Want to Be Part of the Story?
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'rgba(255,255,255,0.75)', mb: 5, fontSize: '1.05rem', lineHeight: 1.8 }}
          >
            Whether you're a student, a professional ready to mentor, or an organisation aligned
            with our mission — there's a place for you in the DreamSync community.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => onNavigate('community')}
              sx={{ fontWeight: 700, px: 4, py: 1.5 }}
            >
              Join Our Community
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => onNavigate('contact')}
              sx={{
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.4)',
                px: 4,
                py: 1.5,
                '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
              }}
            >
              Partner With Us
            </Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
