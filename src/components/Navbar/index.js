import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Bio } from '../../data/constants';
import { Inner, ArrowUpRight } from '../ui/Section';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: ${({ theme }) => theme.navBg};
  backdrop-filter: saturate(180%) blur(16px);
  -webkit-backdrop-filter: saturate(180%) blur(16px);
  border-bottom: 1px solid ${({ $scrolled, theme }) => ($scrolled ? theme.border : 'transparent')};
  transition: border-color 0.3s ease;
`;

const Row = styled(Inner)`
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;

export const Wordmark = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 15px;
  letter-spacing: -0.01em;
`;

const DotsWrap = styled.span`
  display: inline-flex;
  span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({ theme }) => theme.accent};
    margin-left: -2px;
  }
`;

export const Dots = () => (
  <DotsWrap aria-hidden="true"><span /><span /><span /></DotsWrap>
);

const Links = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;
  @media (max-width: 760px) { display: none; }
`;

const NavLink = styled.a`
  font-size: 14px;
  color: ${({ theme }) => theme.muted};
  padding: 8px 12px;
  border-radius: 999px;
  transition: color 0.2s ease, background 0.2s ease;
  &:hover { color: ${({ theme }) => theme.text}; background: ${({ theme }) => theme.surface2}; }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const IconButton = styled.button`
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
  &:hover { background: ${({ theme }) => theme.surface2}; border-color: ${({ theme }) => theme.borderStrong}; }
`;

const MenuButton = styled(IconButton)`
  display: none;
  @media (max-width: 760px) { display: inline-flex; }
`;

const ResumeLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  transition: opacity 0.2s ease;
  &:hover { opacity: 0.85; }
  @media (max-width: 420px) { display: none; }
`;

const Sheet = styled.div`
  display: none;
  @media (max-width: 760px) {
    display: ${({ $open }) => ($open ? 'block' : 'none')};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    border-top: 1px solid ${({ theme }) => theme.border};
    border-bottom: 1px solid ${({ theme }) => theme.border};
    background: ${({ theme }) => theme.bg};
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.18);
  }
`;

const SheetLinks = styled(Inner)`
  display: flex;
  flex-direction: column;
  padding-top: 8px;
  padding-bottom: 24px;
  a {
    font-size: 22px;
    padding: 12px 0;
    border-bottom: 1px solid ${({ theme }) => theme.border};
  }
`;

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const BurgerIcon = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
    {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
  </svg>
);

const Navbar = ({ mode, onToggleMode }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Bar $scrolled={scrolled || open}>
      <Row>
        <Wordmark href="#top" aria-label="James Carpenter — home">
          <Dots />
          {Bio.name}
        </Wordmark>
        <Links aria-label="Primary">
          {links.map((l) => <NavLink key={l.href} href={l.href}>{l.label}</NavLink>)}
        </Links>
        <Actions>
          <IconButton
            type="button"
            onClick={onToggleMode}
            aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
          >
            {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
          </IconButton>
          <ResumeLink href={Bio.resume} target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight />
          </ResumeLink>
          <MenuButton
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <BurgerIcon open={open} />
          </MenuButton>
        </Actions>
      </Row>
      <Sheet $open={open}>
        <SheetLinks as="nav" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href={Bio.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Résumé ↗</a>
        </SheetLinks>
      </Sheet>
    </Bar>
  );
};

export default Navbar;
