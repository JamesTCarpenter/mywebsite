import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Bio, projects, experiences } from '../../data/constants';
import { Inner, PrimaryButton, GhostButton, Reveal, ArrowUpRight } from '../ui/Section';
import Portrait from '../../images/portrait.jpg';

const Wrap = styled.section`
  padding: 96px 0 112px;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    inset: -20% -10% auto auto;
    width: 640px;
    height: 640px;
    background: radial-gradient(closest-side, ${({ theme }) => theme.accentSoft}, transparent);
    pointer-events: none;
  }
  @media (max-width: 768px) { padding: 56px 0 80px; }
`;

const Grid = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 64px;
  align-items: center;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 48px;
  }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(123, 211, 160, 0.5); }
  70% { box-shadow: 0 0 0 8px rgba(123, 211, 160, 0); }
  100% { box-shadow: 0 0 0 0 rgba(123, 211, 160, 0); }
`;

const Status = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  padding: 6px 14px 6px 10px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 999px;
  background: ${({ theme }) => theme.surface};
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.accent};
    animation: ${pulse} 2.4s infinite;
  }
`;

const Headline = styled.h1`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-weight: 400;
  font-size: clamp(48px, 7.4vw, 96px);
  line-height: 0.98;
  letter-spacing: -0.025em;
  margin: 28px 0 28px;
  em {
    font-style: italic;
    color: ${({ theme }) => theme.muted};
  }
`;

const Lede = styled.p`
  font-size: 18px;
  line-height: 1.65;
  color: ${({ theme }) => theme.muted};
  max-width: 56ch;
  @media (max-width: 640px) { font-size: 16px; }
`;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
`;

const Socials = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
  margin-top: 32px;
  a {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 14px;
    color: ${({ theme }) => theme.muted};
    transition: color 0.2s ease;
    &:hover { color: ${({ theme }) => theme.text}; }
  }
`;

const Figure = styled.figure`
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 400px;
  @media (max-width: 900px) {
    justify-self: start;
    max-width: 280px;
  }
`;

const Frame = styled.div`
  aspect-ratio: 4 / 5;
  border-radius: ${({ theme }) => theme.radiusLg};
  overflow: hidden;
  background: #000;
  border: 1px solid ${({ theme }) => theme.border};
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 40%;
    transform: scale(1.04);
  }
`;

const Stats = styled.dl`
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 96px;
  border-top: 1px solid ${({ theme }) => theme.border};
  @media (max-width: 760px) {
    grid-template-columns: repeat(2, 1fr);
    margin-top: 64px;
  }
`;

const Stat = styled.div`
  padding: 24px 24px 0 0;
  dt {
    font-size: 13px;
    color: ${({ theme }) => theme.subtle};
    margin-top: 4px;
  }
  dd {
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: 44px;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
`;

const firstYear = 2017;
const years = new Date().getFullYear() - firstYear;

const HeroSection = () => {
  const socials = [
    { label: 'GitHub', href: Bio.github },
    { label: 'LinkedIn', href: Bio.linkedin },
    { label: 'Behance', href: Bio.behance },
    { label: 'CodePen', href: Bio.codepen },
  ];

  return (
    <Wrap id="top">
      <Inner>
        <Grid>
          <div>
            <Reveal>
              <Status>Open to senior developer &amp; UI roles</Status>
            </Reveal>
            <Reveal delay={80}>
              <Headline>
                Senior developer <em>&amp;</em> UI designer, building calm, considered products.
              </Headline>
            </Reveal>
            <Reveal delay={160}>
              <Lede>
                I'm {Bio.name}, a developer and UI designer with {years}+ years' experience. I work
                across the stack, from React and TypeScript to PHP, Node.js and AWS, with front-end and
                design as my strongest suits. I've had a hand in the design of every platform I've built.
                Most recently I led front-end and UI at Gameplan HR, designing in Figma, building in React
                and React Native, and managing a small team. Before that I built for 20+ agency clients in
                charity and hospitality, and 40+ country sites for a global brand.
              </Lede>
              <Ctas>
                <PrimaryButton href="#work">View selected work</PrimaryButton>
                <GhostButton href={Bio.resume} target="_blank" rel="noreferrer">
                  Download résumé <ArrowUpRight />
                </GhostButton>
              </Ctas>
              <Socials>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer">{s.label} <ArrowUpRight size={12} /></a>
                  </li>
                ))}
              </Socials>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <Figure>
              <Frame>
                <img src={Portrait} alt={`Portrait of ${Bio.name}`} width="900" height="900" />
              </Frame>
            </Figure>
          </Reveal>
        </Grid>
        <Reveal delay={200}>
          <Stats>
            <Stat><dd>{years}+</dd><dt>Years in industry</dt></Stat>
            <Stat><dd>{projects.length}</dd><dt>Projects shipped</dt></Stat>
            <Stat><dd>{experiences.length}</dd><dt>Companies</dt></Stat>
            <Stat><dd>1st</dd><dt>BSc Computer Science</dt></Stat>
          </Stats>
        </Reveal>
      </Inner>
    </Wrap>
  );
};

export default HeroSection;
