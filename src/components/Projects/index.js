import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { projects } from '../../data/constants';
import { Section, Inner, SectionHeader } from '../ui/Section';
import ProjectCard from '../Cards/ProjectCards';
import { inCategory } from './utils';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'hospitality', label: 'Hospitality' },
  { value: 'charity', label: 'Charity' },
  { value: 'other', label: 'Product & other' },
];

const Toolbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 32px;
  flex-wrap: wrap;
`;

const Segmented = styled.div`
  display: inline-flex;
  padding: 4px;
  gap: 2px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`;

const Seg = styled.button`
  border: none;
  cursor: pointer;
  white-space: nowrap;
  font-size: 14px;
  padding: 8px 14px;
  border-radius: 999px;
  color: ${({ $active, theme }) => ($active ? theme.bg : theme.muted)};
  background: ${({ $active, theme }) => ($active ? theme.text : 'transparent')};
  transition: background 0.2s ease, color 0.2s ease;
  &:hover { color: ${({ $active, theme }) => ($active ? theme.bg : theme.text)}; }
  span { opacity: 0.55; margin-left: 6px; font-variant-numeric: tabular-nums; }
`;

const Count = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.subtle};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  @media (max-width: 1000px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 620px) { grid-template-columns: 1fr; }
`;

const PAGE_SIZE = 6;

const Pager = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  margin-top: 40px;
  flex-wrap: wrap;
`;

const PageBtn = styled.button`
  min-width: 40px;
  height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  border: 1px solid ${({ $active, theme }) => ($active ? theme.text : theme.border)};
  background: ${({ $active, theme }) => ($active ? theme.text : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.bg : theme.text)};
  transition: border-color 0.2s ease, background 0.2s ease;
  &:hover:not(:disabled) { border-color: ${({ theme }) => theme.text}; }
  &:disabled { opacity: 0.35; cursor: default; }
`;

const Projects = ({ onOpen }) => {
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const topRef = useRef(null);
  const filtered = projects.filter((p) => inCategory(p, filter));
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const changeFilter = (value) => {
    setFilter(value);
    setPage(1);
  };

  const goTo = (n) => {
    setPage(n);
    const node = topRef.current;
    if (node && node.getBoundingClientRect().top < 0) {
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Section id="projects">
      <Inner>
        <SectionHeader
          index="02"
          label="Archive"
          title="All projects"
          desc="Everything I've shipped, from product platforms to agency builds for charities, cultural venues and hospitality brands."
        />
        <Toolbar ref={topRef} style={{ scrollMarginTop: 88 }}>
          <Segmented role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <Seg
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                $active={filter === f.value}
                onClick={() => changeFilter(f.value)}
              >
                {f.label}
                <span>{projects.filter((p) => inCategory(p, f.value)).length}</span>
              </Seg>
            ))}
          </Segmented>
          <Count aria-live="polite">
            {filtered.length === 0
              ? 'No projects'
              : `${start + 1}–${start + visible.length} of ${filtered.length}`}
          </Count>
        </Toolbar>
        <Grid>
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={onOpen} />
          ))}
        </Grid>
        {pageCount > 1 && (
          <Pager aria-label="Projects pages">
            <PageBtn type="button" onClick={() => goTo(current - 1)} disabled={current === 1} aria-label="Previous page">←</PageBtn>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <PageBtn
                key={n}
                type="button"
                $active={n === current}
                aria-current={n === current ? 'page' : undefined}
                onClick={() => goTo(n)}
              >
                {n}
              </PageBtn>
            ))}
            <PageBtn type="button" onClick={() => goTo(current + 1)} disabled={current === pageCount} aria-label="Next page">→</PageBtn>
          </Pager>
        )}
      </Inner>
    </Section>
  );
};

export default Projects;
