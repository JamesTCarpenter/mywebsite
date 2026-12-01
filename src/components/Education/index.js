import React from 'react';
import styled from 'styled-components';
import { education } from '../../data/constants';
import { Section, Inner, SectionHeader, Reveal, Eyebrow } from '../ui/Section';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;

const Card = styled.article`
  height: 100%;
  padding: 28px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.surface};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Degree = styled.h3`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-weight: 400;
  font-size: 28px;
  line-height: 1.15;
  letter-spacing: -0.01em;
`;

const School = styled.p`
  font-weight: 500;
`;

const Grade = styled.span`
  align-self: flex-start;
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  color: ${({ theme }) => theme.accent};
  background: ${({ theme }) => theme.accentSoft};
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 15px;
`;

const Education = () => (
  <Section id="education">
    <Inner>
      <SectionHeader index="05" label="Education" title="Education" />
      <Grid>
        {education.map((e, i) => (
          <Reveal key={e.id} delay={i * 80}>
            <Card>
              <Eyebrow>{e.date}</Eyebrow>
              <Degree>{e.degree}</Degree>
              <School>{e.school}</School>
              {e.grade && <Grade>{e.grade}</Grade>}
              <Desc>{e.desc}</Desc>
            </Card>
          </Reveal>
        ))}
      </Grid>
    </Inner>
  </Section>
);

export default Education;
