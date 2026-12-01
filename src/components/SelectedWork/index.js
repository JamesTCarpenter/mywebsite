import React from 'react';
import styled from 'styled-components';
import { projects } from '../../data/constants';
import { Section, Inner, SectionHeader, Reveal, Tags, Tag, ArrowUpRight, Eyebrow } from '../ui/Section';
import { inCategory, yearRange, hostname } from '../Projects/utils';

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 96px;
  @media (max-width: 768px) { gap: 64px; }
`;

const Row = styled.article`
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 56px;
  align-items: center;
  &:nth-child(even) > :first-child { order: 2; }
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 24px;
    &:nth-child(even) > :first-child { order: 0; }
  }
`;

const Media = styled.button`
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.radiusLg};
  background: ${({ theme }) => theme.surface2};
  overflow: hidden;
  cursor: pointer;
  aspect-ratio: 2 / 1;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.9s ${({ theme }) => theme.ease};
  }
  &:hover img { transform: scale(1.03); }
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Meta = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;

const Title = styled.h3`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-weight: 400;
  font-size: clamp(32px, 4vw, 44px);
  line-height: 1.05;
  letter-spacing: -0.015em;
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.muted};
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 8px;
  font-size: 14px;
  font-weight: 500;
  a, button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    padding: 0 0 2px;
    cursor: pointer;
    border-bottom: 1px solid ${({ theme }) => theme.borderStrong};
    transition: border-color 0.2s ease;
    &:hover { border-color: ${({ theme }) => theme.text}; }
  }
`;

const SelectedWork = ({ onOpen }) => {
  const featured = projects.filter((p) => inCategory(p, 'featured'));

  return (
    <Section id="work">
      <Inner>
        <SectionHeader
          index="01"
          label="Selected work"
          title="Selected work"
          desc="A few projects I'm proudest of — product work I've led end to end, and agency builds where I owned the front end from design hand-off to launch."
        />
        <List>
          {featured.map((p, i) => (
            <Reveal key={p.id}>
              <Row>
                <Media type="button" onClick={() => onOpen(p)} aria-label={`Open details for ${p.title}`}>
                  {p.image && <img src={p.image} alt="" loading="lazy" />}
                </Media>
                <Body>
                  <Meta>
                    <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
                    <Eyebrow>{yearRange(p.date)}</Eyebrow>
                  </Meta>
                  <Title>{p.title}</Title>
                  <Desc>{p.description}</Desc>
                  <Tags>{p.tags?.slice(0, 6).map((t) => <Tag key={t}>{t}</Tag>)}</Tags>
                  <LinkRow>
                    <button type="button" onClick={() => onOpen(p)}>Read more</button>
                    {p.github && hostname(p.github) && (
                      <a href={p.github} target="_blank" rel="noreferrer">
                        {hostname(p.github)} <ArrowUpRight />
                      </a>
                    )}
                  </LinkRow>
                </Body>
              </Row>
            </Reveal>
          ))}
        </List>
      </Inner>
    </Section>
  );
};

export default SelectedWork;
