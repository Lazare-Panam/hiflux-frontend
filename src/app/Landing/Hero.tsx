'use client';

import Link from 'next/link';
import { Box, Typography, Stack, Button } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SpeedOutlinedIcon from '@mui/icons-material/SpeedOutlined';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import SellOutlinedIcon from '@mui/icons-material/SellOutlined';
import { CATEGORIES } from '../products/data/categories';
import { HEADER_HEIGHT, HEADING_FONT } from '../Common/Navbar/constants';

// Shown behind the film while it loads (matches its dark navy edges).
const HERO_BG = '#03080e';

const RADIUS = '3px';
const TAB_LINE = '#2E9BE6';
const LINE = 'rgba(0,0,0,0.08)';

const TRUST_ITEMS = [
  // Wording from the Oct 2026 marketing plan (banner edit).
  { label: 'Prices Online For Standard Items', Icon: SellOutlinedIcon },
  { label: 'Quotes For Projects', Icon: SpeedOutlinedIcon },
  { label: 'Documentation With Every Order', Icon: VerifiedOutlinedIcon },
  { label: 'Rated To 150,000 PSI', Icon: BoltOutlinedIcon },
];

function TrustStrip() {
  return (
    <Box sx={{ bgcolor: '#fff', borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
      <Box
        sx={{
          maxWidth: '1280px',
          mx: 'auto',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
        }}
      >
        {TRUST_ITEMS.map(({ label, Icon }, i) => (
          <Box
            key={label}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              py: 1.75,
              px: 1.5,
              color: 'primary.main',
              fontFamily: HEADING_FONT,
              fontSize: { xs: '0.85rem', md: '0.98rem' },
              fontWeight: 600,
              letterSpacing: '0.01em',
              textAlign: 'center',
              borderLeft: { md: i === 0 ? 'none' : `1px solid ${LINE}` },
              borderTop: { xs: i >= 2 ? `1px solid ${LINE}` : 'none', md: 'none' },
            }}
          >
            <Icon sx={{ fontSize: 20, flexShrink: 0 }} />
            {label}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

// Category names as text tabs along the bottom of the film, each with a line
// underneath; hovering fills the tab with translucent Hiflux blue.
function CategoryTabs() {
  return (
    <Box
      component="nav"
      aria-label="Product categories"
      sx={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: 1600,
        mx: 'auto',
        mt: { xs: 2, md: 5 },
        px: { xs: 2, md: 3 },
        display: 'grid',
        // Phones: tidy 2-column grid; tablets 4; desktop all in one row.
        gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)', md: `repeat(${CATEGORIES.length}, 1fr)` },
        columnGap: { xs: 1.5, md: 2 },
        rowGap: { xs: 0.25, md: 2 },
      }}
    >
      {CATEGORIES.map((c, i) => (
        <Box
          key={c.href}
          component={Link}
          href={c.href}
          sx={{
            // Odd one out on the 2-column phone grid spans the full row.
            gridColumn: { xs: i === CATEGORIES.length - 1 && CATEGORIES.length % 2 === 1 ? '1 / -1' : 'auto', sm: 'auto' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            minHeight: { xs: 40, md: 86 },
            px: 1.5,
            pt: { xs: 0.5, md: 1.5 },
            pb: { xs: 0.75, md: 1.75 },
            textDecoration: 'none',
            fontFamily: HEADING_FONT,
            fontWeight: 600,
            fontSize: { xs: '0.85rem', md: '0.95rem', xl: '1.02rem' },
            lineHeight: 1.2,
            letterSpacing: '0.01em',
            color: 'rgba(255,255,255,0.9)',
            textShadow: '0 1px 8px rgba(0,0,0,0.45)',
            // Saturated Hiflux blue so the lines read as blue on the dark film.
            borderBottom: { xs: `2px solid ${TAB_LINE}`, md: `4px solid ${TAB_LINE}` },
            borderRadius: '4px 4px 0 0',
            transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
            '&:hover, &:focus-visible': {
              outline: 'none',
              bgcolor: 'rgba(0,114,188,0.72)',
              borderColor: 'primary.main',
              color: '#fff',
            },
          }}
        >
          {c.label}
        </Box>
      ))}
    </Box>
  );
}

const buttonSx = {
  px: 4,
  py: 1.2,
  fontFamily: HEADING_FONT,
  fontWeight: 600,
  fontSize: '1rem',
  letterSpacing: '0.01em',
  borderRadius: RADIUS,
} as const;

export default function Hero() {
  return (
    <>
      {/* Film hero: headline + description at the top, the valve film in the
          middle, calls to action and category tabs at the bottom. */}
      <Box
        component="section"
        aria-label="Introduction"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: HERO_BG,
          display: 'flex',
          flexDirection: 'column',
          // Pulled up behind the clear, sticky header so the film runs under it.
          mt: `-${HEADER_HEIGHT}px`,
          pt: `${HEADER_HEIGHT}px`,
          minHeight: { md: 'max(820px, calc(100vh - 36px))' },
          pb: { xs: 2.5, md: 5 },
        }}
      >
        {/* Film: fills the whole hero on every screen size, behind the
            header, the headline, the buttons and the tabs. */}
        <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Box
            component="video"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
            // Product film without burned-in caption (audio track removed).
            src="https://pblol2.blob.core.windows.net/hiflux/hiflux-hero.mp4"
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              // Keep the lower part (valve) in view under the headline.
              objectPosition: 'center 70%',
            }}
          />
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 0,
              // Light shade only where text sits (top) and behind the tabs (bottom).
              background: {
                xs: 'linear-gradient(180deg, rgba(4,20,31,0.5) 0%, rgba(4,20,31,0.3) 40%, rgba(4,20,31,0.1) 60%, rgba(4,20,31,0.6) 100%)',
                md: [
                  // Soft dark glow behind the headline block only.
                  'radial-gradient(ellipse 48% 26% at 50% 24%, rgba(4,20,31,0.55) 0%, rgba(4,20,31,0) 100%)',
                  'linear-gradient(180deg, rgba(4,20,31,0.55) 0%, rgba(4,20,31,0.2) 32%, rgba(4,20,31,0.08) 55%, rgba(4,20,31,0.5) 100%)',
                ].join(', '),
              },
            }}
          />
        </Box>

        {/* Headline + description (the page's H1) */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            maxWidth: 1100,
            mx: 'auto',
            px: 2,
            pt: { xs: 3, md: 5 },
            textAlign: 'center',
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontFamily: HEADING_FONT,
              fontWeight: 800,
              fontSize: { xs: '1.75rem', sm: '2.3rem', md: '2.9rem' },
              lineHeight: 1.12,
              letterSpacing: '-0.01em',
              color: '#fff',
              textShadow: '0 2px 4px rgba(0,0,0,0.35), 0 4px 24px rgba(0,0,0,0.55)',
            }}
          >
            HIFLUX High-Pressure Valves &amp; Fittings,{' '}
            <Box component="span" sx={{ color: '#8FD0FF' }}>
              Supplied In The UK &amp; EU By An Authorised Distributor
            </Box>
          </Typography>
          <Typography
            sx={{
              mt: 2,
              mx: 'auto',
              maxWidth: 820,
              fontFamily: HEADING_FONT,
              fontWeight: 500,
              fontSize: { xs: '1rem', md: '1.15rem' },
              lineHeight: 1.6,
              color: '#fff',
              textShadow: '0 1px 3px rgba(0,0,0,0.6), 0 2px 14px rgba(0,0,0,0.6)',
            }}
          >
            Needle, check, ball and air operated valves, cone and thread fittings, tubing and regulators
            rated to 150,000 psi, with genuine HIFLUX product and manufacturer documentation on every
            order. Standard items are priced online; projects are quoted on request.
          </Typography>
        </Box>

        {/* Spacer: the valve shows between the text and the buttons */}
        <Box sx={{ flex: 1, minHeight: { xs: 240, md: 280 } }} />

        <Stack
          direction="row"
          spacing={{ xs: 1.25, md: 2 }}
          sx={{ position: 'relative', zIndex: 1, px: 2, justifyContent: 'center' }}
        >
          <Button
            component={Link}
            href="/shop"
            variant="contained"
            disableElevation
            endIcon={<ChevronRightIcon />}
            sx={{ ...buttonSx, px: { xs: 2, md: 5 }, py: { xs: 1.1, md: 1.4 }, fontSize: { xs: '0.95rem', md: '1.05rem' }, flex: { xs: 1, md: 'none' }, boxShadow: '0 8px 24px rgba(0,0,0,0.25)' }}
          >
            Shop the range
          </Button>
          <Button
            component={Link}
            href="/contact"
            variant="outlined"
            sx={{
              ...buttonSx,
              px: { xs: 2, md: 5 },
              py: { xs: 1.1, md: 1.4 },
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              flex: { xs: 1, md: 'none' },
              borderWidth: '1.5px',
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.85)',
              // Dark glass so it stays readable over the bright metal.
              bgcolor: 'rgba(4,20,31,0.55)',
              backdropFilter: 'blur(4px)',
              '&:hover': { borderWidth: '1.5px', borderColor: '#fff', bgcolor: 'rgba(4,20,31,0.75)' },
            }}
          >
            Request a quote
          </Button>
        </Stack>

        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <CategoryTabs />
        </Box>
      </Box>

      <TrustStrip />
    </>
  );
}
