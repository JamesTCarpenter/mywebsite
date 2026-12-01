import React, { useEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';

export const Inner = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 0 32px;
  @media (max-width: 640px) { padding: 0 16px; }
`;

export const Section = styled.section`
  padding: 128px 0;
  border-top: 1px solid ${({ theme }) => theme.border};
  scroll-margin-top: 64px;
  @media (max-width: 768px) { padding: 88px 0; }
`;

export const Eyebrow = styled.span`
  font-family: ${({ theme }) => theme.fontMono};
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.subtle};
`;

const HeaderGrid = styled.header`
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 32px;
  align-items: end;
  margin-bottom: 64px;
  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 40px;
  }
`;

export const DisplayTitle = styled.h2`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-weight: 400;
  font-size: clamp(40px, 6vw, 72px);
  line-height: 1;
  letter-spacing: -0.02em;
  margin-top: 12px;
`;

const HeaderDesc = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 17px;
  max-width: 52ch;
  justify-self: end;
  @media (max-width: 860px) { justify-self: start; }
`;

export const SectionHeader = ({ index, label, title, desc }) => (
  <Reveal>
    <HeaderGrid>
      <div>
        <Eyebrow>{index} — {label}</Eyebrow>
        <DisplayTitle>{title}</DisplayTitle>
      </div>
      {desc && <HeaderDesc>{desc}</HeaderDesc>}
    </HeaderGrid>
  </Reveal>
);

export const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  font-size: 12px;
  line-height: 1;
  padding: 6px 10px;
  border-radius: 999px;
  color: ${({ theme }) => theme.muted};
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  white-space: nowrap;
`;

export const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.2s ${({ theme }) => theme.ease}, background 0.2s ease, border-color 0.2s ease;
  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(0); }
`;

export const PrimaryButton = styled.a`
  ${buttonBase};
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  border: 1px solid ${({ theme }) => theme.text};
`;

export const GhostButton = styled.a`
  ${buttonBase};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.borderStrong};
  &:hover { border-color: ${({ theme }) => theme.text}; }
`;

const RevealBox = styled.div`
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.8s ${({ theme }) => theme.ease}, transform 0.8s ${({ theme }) => theme.ease};
  transition-delay: ${({ $delay }) => $delay}ms;
  &.is-visible { opacity: 1; transform: none; }
  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
  }
`;

export const Reveal = ({ children, delay = 0, as }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <RevealBox ref={ref} as={as} $delay={delay} className={visible ? 'is-visible' : ''}>
      {children}
    </RevealBox>
  );
};

export const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
