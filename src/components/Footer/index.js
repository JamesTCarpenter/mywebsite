import React from 'react';
import styled from 'styled-components';
import { Bio } from '../../data/constants';
import { Inner } from '../ui/Section';
import { Wordmark, Dots } from '../Navbar';

const Wrap = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.border};
  padding: 40px 0;
`;

const Row = styled(Inner)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
`;

const Small = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.subtle};
`;

const Links = styled.ul`
  list-style: none;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  a {
    font-size: 14px;
    color: ${({ theme }) => theme.muted};
    &:hover { color: ${({ theme }) => theme.text}; }
  }
`;

const Footer = () => (
  <Wrap>
    <Row>
      <Wordmark href="#top"><Dots />{Bio.name}</Wordmark>
      <Links>
        <li><a href={Bio.github} target="_blank" rel="noreferrer">GitHub</a></li>
        <li><a href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        <li><a href={Bio.behance} target="_blank" rel="noreferrer">Behance</a></li>
        <li><a href={Bio.codepen} target="_blank" rel="noreferrer">CodePen</a></li>
      </Links>
      <Small>© {new Date().getFullYear()} {Bio.name}. Designed &amp; built by hand.</Small>
    </Row>
  </Wrap>
);

export default Footer;
