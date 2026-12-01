import React from 'react';
import styled from 'styled-components';
import { yearRange } from '../Projects/utils';

const Card = styled.button`
  display: flex;
  flex-direction: column;
  text-align: left;
  width: 100%;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.surface};
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.25s ease, transform 0.4s ${({ theme }) => theme.ease};
  &:hover {
    border-color: ${({ theme }) => theme.borderStrong};
    transform: translateY(-3px);
  }
  &:hover img { transform: scale(1.04); }
`;

const Thumb = styled.div`
  aspect-ratio: 2 / 1;
  overflow: hidden;
  background: ${({ theme }) => theme.surface2};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.7s ${({ theme }) => theme.ease};
  }
`;

const Body = styled.div`
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
`;

const Year = styled.span`
  font-family: ${({ theme }) => theme.fontMono};
  font-size: 12px;
  color: ${({ theme }) => theme.subtle};
  white-space: nowrap;
`;

const Stack = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ProjectCard = ({ project, onOpen }) => (
  <Card type="button" onClick={() => onOpen(project)} aria-label={`Open details for ${project.title}`}>
    <Thumb>{project.image && <img src={project.image} alt="" loading="lazy" />}</Thumb>
    <Body>
      <Top>
        <Title>{project.title}</Title>
        <Year>{yearRange(project.date)}</Year>
      </Top>
      {project.tags?.length > 0 && <Stack>{project.tags.slice(0, 4).join(' · ')}</Stack>}
    </Body>
  </Card>
);

export default ProjectCard;
