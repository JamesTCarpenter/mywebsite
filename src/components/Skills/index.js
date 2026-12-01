import React from 'react';
import styled from 'styled-components';
import { skills } from '../../data/constants';
import { Section, Inner, SectionHeader, Reveal } from '../ui/Section';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid ${({ theme }) => theme.border};
  @media (max-width: 960px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 520px) { grid-template-columns: 1fr; }
`;

const Col = styled.div`
  padding: 28px 24px 28px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  @media (max-width: 520px) { padding-right: 0; }
`;

const ColTitle = styled.h3`
  font-family: ${({ theme }) => theme.fontMono};
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.subtle};
  margin-bottom: 16px;
`;

const Items = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 15px;
  }
  img {
    width: 16px;
    height: 16px;
    object-fit: contain;
    filter: grayscale(1);
    opacity: 0.7;
    transition: filter 0.2s ease, opacity 0.2s ease;
  }
  li:hover img { filter: none; opacity: 1; }
`;

const Skills = () => (
  <Section id="skills">
    <Inner>
      <SectionHeader
        index="04"
        label="Toolkit"
        title="Skills & tools"
        desc="The languages, frameworks and design tools I reach for day to day, across product engineering, CMS builds and interface design."
      />
      <Reveal>
        <Grid>
          {skills.map((group) => (
            <Col key={group.title}>
              <ColTitle>{group.title}</ColTitle>
              <Items>
                {group.skills.map((s) => (
                  <li key={s.name}>
                    {s.image && <img src={s.image} alt="" loading="lazy" />}
                    {s.name}
                  </li>
                ))}
              </Items>
            </Col>
          ))}
        </Grid>
      </Reveal>
    </Inner>
  </Section>
);

export default Skills;
