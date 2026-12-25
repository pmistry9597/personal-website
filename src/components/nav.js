import { useEffect, useState } from 'react';
import {
  Box,
  Divider,
  IconButton,
  Link,
  SwipeableDrawer,
  Toolbar,
  useMediaQuery,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import LinkComponent from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/timeline', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
];

const brandSx = {
  color: 'inherit',
  textDecoration: 'none',
  fontFamily: '"Orbitron", sans-serif',
  fontWeight: 700,
  fontSize: '1.25rem',
  letterSpacing: '0.1em',
  cursor: 'pointer',
};

const navLinkSx = (isActive, mobile = false) => ({
  display: mobile ? 'flex' : 'block',
  alignItems: 'center',
  minHeight: mobile ? 48 : undefined,
  color: isActive ? '#22d3ee' : '#94a3b8',
  textDecoration: 'none',
  textTransform: 'uppercase',
  fontSize: mobile ? '1rem' : '0.85rem',
  fontWeight: 500,
  border: `1px solid ${isActive ? 'rgba(34, 211, 238, 0.5)' : 'rgba(148, 163, 184, 0.3)'}`,
  borderRadius: 2,
  px: mobile ? 2 : 1.5,
  py: mobile ? 1.5 : 0.5,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  '&:hover': {
    borderColor: 'rgba(34, 211, 238, 0.6)',
  },
});

function NavLink({ href, children, ...props }) {
  return (
    <LinkComponent href={href} passHref legacyBehavior>
      <Link {...props}>{children}</Link>
    </LinkComponent>
  );
}

export default function Nav({ pathname }) {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width:900px)');
  const closeDrawer = () => setOpen(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isDesktop) setOpen(false);
  }, [isDesktop]);

  return (
    <>
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          background: 'rgba(10, 14, 23, 0.8)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(35, 48, 74, 0.6)',
        }}
      >
        <Toolbar
          sx={{
            px: { xs: 2, md: 4 },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <NavLink href="/" aria-label="Preet home" sx={brandSx}>
            PREET
          </NavLink>

          <Box
            component="nav"
            aria-label="Primary navigation"
            sx={{
              display: { xs: 'none', md: 'flex' },
              flexGrow: 1,
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: 2,
            }}
          >
            {navItems.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <NavLink
                  key={href}
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  sx={navLinkSx(isActive)}
                >
                  {label}
                </NavLink>
              );
            })}
          </Box>

          <IconButton
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setOpen(true)}
            edge="end"
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'inherit' }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Box>

      <SwipeableDrawer
        disableSwipeToOpen
        anchor="right"
        open={open}
        onOpen={() => setOpen(true)}
        onClose={closeDrawer}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          id: 'mobile-navigation-drawer',
          sx: {
            width: 'min(85vw, 320px)',
            maxWidth: '100%',
            color: '#e8eaf2',
            background: 'rgba(10, 14, 23, 0.98)',
            backgroundImage: 'none',
            borderLeft: '1px solid rgba(35, 48, 74, 0.8)',
          },
        }}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        <Box
          component="nav"
          aria-label="Mobile navigation"
          sx={{ display: 'flex', flexDirection: 'column', height: '100%', p: 2 }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <NavLink
              href="/"
              aria-label="Preet home"
              onClick={closeDrawer}
              sx={brandSx}
            >
              PREET
            </NavLink>
            <IconButton
              aria-label="Close navigation menu"
              onClick={closeDrawer}
              edge="end"
              sx={{ color: 'inherit' }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider sx={{ borderColor: 'rgba(35, 48, 74, 0.8)', mb: 2 }} />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {navItems.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <NavLink
                  key={href}
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeDrawer}
                  sx={navLinkSx(isActive, true)}
                >
                  {label}
                </NavLink>
              );
            })}
          </Box>
        </Box>
      </SwipeableDrawer>
    </>
  );
}
