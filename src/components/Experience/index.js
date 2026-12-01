import React from 'react';
import styled from 'styled-components';
import { experiences } from '../../data/constants';
import { Section, Inner, SectionHeader, Reveal, Tags, Tag } from '../ui/Section';

const List = styled.ol`
  list-style: none;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const Item = styled.li`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 40px;
  padding: 40px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 32px 0;
  }
`;

const When = styled.div`
  font-family: ${({ theme }) => theme.fontMono};
  font-size: 13px;
  color: ${({ theme }) => theme.subtle};
  padding-top: 6px;
`;

const Head = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
`;

const Logo = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  object-fit: contain;
  background: #fff;
  border: 1px solid ${({ theme }) => theme.border};
  padding: 4px;
  flex-shrink: 0;
`;

const Role = styled.h3`
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
`;

const Company = styled.p`
  font-size: 15px;
  color: ${({ theme }) => theme.muted};
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.muted};
  max-width: 68ch;
  margin-bottom: 20px;
`;

const Current = styled.span`
  font-size: 11px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 999px;
  color: ${({ theme }) => theme.accent};
  background: ${({ theme }) => theme.accentSoft};
  margin-left: 8px;
  vertical-align: middle;
`;

const Experience = () => (
  <Section id="experience">
    <Inner>
      <SectionHeader
        index="03"
        label="Experience"
        title="Where I've worked"
        desc="From enterprise Salesforce work to leading front-end and UI on a growing HR platform, with a computer science degree completed alongside full-time work."
      />
      <List>
        {experiences.map((e) => (
          <Reveal as="li" key={e.id}>
            <Item as="div">
              <When>{e.date.replace(/\s+-\s+/, ' — ').replace(/\s{2,}/g, ' ')}</When>
              <div>
                <Head>
                  {e.img && <Logo src={e.img} alt="" loading="lazy" />}
                  <div>
                    <Role>
                      {e.role}
                      {/present/i.test(e.date) && <Current>Current</Current>}
                    </Role>
                    <Company>{e.company}</Company>
                  </div>
                </Head>
                <Desc>{e.desc}</Desc>
                {e.skills?.length > 0 && (
                  <Tags>{e.skills.map((s) => <Tag key={s}>{s}</Tag>)}</Tags>
                )}
              </div>
            </Item>
          </Reveal>
        ))}
      </List>
    </Inner>
  </Section>
);

export default Experience;
