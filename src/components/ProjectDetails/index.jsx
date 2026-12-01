import React from 'react';
import styled from 'styled-components';
import { Modal } from '@mui/material';
import { Tags, Tag, Eyebrow, PrimaryButton, ArrowUpRight } from '../ui/Section';
import { hostname } from '../Projects/utils';

const Scroller = styled.div`
  position: fixed;
  inset: 0;
  overflow-y: auto;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 48px 16px;
  outline: none;
  @media (max-width: 640px) { padding: 16px 12px; }
`;

const Panel = styled.div`
  position: relative;
  width: 100%;
  max-width: 880px;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.radiusLg};
  overflow: hidden;
  font-family: ${({ theme }) => theme.fontSans};
  box-shadow: 0 40px 120px rgba(0, 0, 0, 0.35);
`;

const Close = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 1;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.navBg};
  backdrop-filter: blur(8px);
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const Hero = styled.div`
  background: ${({ theme }) => theme.surface2};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  img { width: 100%; height: auto; }
`;

const Content = styled.div`
  padding: 36px 40px 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  @media (max-width: 640px) { padding: 24px 20px 28px; }
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-weight: 400;
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.05;
  letter-spacing: -0.015em;
  margin-top: 8px;
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 17px;
  line-height: 1.7;
  max-width: 64ch;
`;

const ProjectDetails = ({ openModal, setOpenModal }) => {
  const project = openModal?.project;
  const close = () => setOpenModal({ state: false, project: null });
  if (!project) return null;
  const site = hostname(project.github);

  return (
    <Modal
      open
      onClose={close}
      aria-labelledby="project-title"
      slotProps={{ backdrop: { sx: { backgroundColor: 'rgba(5,5,6,0.7)', backdropFilter: 'blur(6px)' } } }}
    >
      <Scroller onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <Panel role="document">
          <Close type="button" onClick={close} aria-label="Close project details">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Close>
          {project.image && <Hero><img src={project.image} alt={`${project.title} screenshot`} /></Hero>}
          <Content>
            <div>
              <Eyebrow>{project.date}</Eyebrow>
              <Title id="project-title">{project.title}</Title>
            </div>
            <Desc>{project.description}</Desc>
            {project.tags?.length > 0 && (
              <Tags>{project.tags.map((t) => <Tag key={t}>{t}</Tag>)}</Tags>
            )}
            {site && (
              <div>
                <PrimaryButton href={project.github} target="_blank" rel="noreferrer">
                  Visit {site} <ArrowUpRight />
                </PrimaryButton>
              </div>
            )}
          </Content>
        </Panel>
      </Scroller>
    </Modal>
  );
};

export default ProjectDetails;
