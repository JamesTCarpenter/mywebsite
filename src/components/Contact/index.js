import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import emailjs from '@emailjs/browser';
import { Bio } from '../../data/constants';
import { Section, Inner, Eyebrow, DisplayTitle, Reveal, ArrowUpRight } from '../ui/Section';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const BigTitle = styled(DisplayTitle)`
  font-size: clamp(48px, 7vw, 88px);
  em { font-style: italic; color: ${({ theme }) => theme.muted}; }
`;

const Lede = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 17px;
  max-width: 44ch;
  margin-top: 24px;
`;

const Links = styled.ul`
  list-style: none;
  margin-top: 40px;
  border-top: 1px solid ${({ theme }) => theme.border};
  a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
    border-bottom: 1px solid ${({ theme }) => theme.border};
    font-size: 17px;
    transition: padding 0.3s ${({ theme }) => theme.ease}, color 0.2s ease;
    &:hover { padding-left: 8px; color: ${({ theme }) => theme.accent}; }
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 32px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.radiusLg};
  background: ${({ theme }) => theme.surface};
  @media (max-width: 640px) { padding: 20px; }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  @media (max-width: 520px) { grid-template-columns: 1fr; }
`;

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.muted};
  input, textarea {
    font-size: 15px;
    font-weight: 400;
    color: ${({ theme }) => theme.text};
    background: ${({ theme }) => theme.bg};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 10px;
    padding: 12px 14px;
    outline: none;
    resize: vertical;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    &::placeholder { color: ${({ theme }) => theme.subtle}; }
    &:focus {
      border-color: ${({ theme }) => theme.accent};
      box-shadow: 0 0 0 3px ${({ theme }) => theme.accentSoft};
    }
  }
`;

const Submit = styled.button`
  height: 48px;
  border-radius: 999px;
  border: none;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  transition: opacity 0.2s ease;
  &:hover { opacity: 0.88; }
  &:disabled { opacity: 0.5; cursor: progress; }
`;

const StatusMsg = styled.p`
  font-size: 14px;
  color: ${({ $error, theme }) => ($error ? '#E5484D' : theme.accent)};
`;

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    emailjs
      .sendForm('service_c6pvrtm', 'template_ocb6u3r', form.current, '_xrsTGJBlFKgmheD_')
      .then(() => {
        setStatus('sent');
        form.current.reset();
      })
      .catch(() => setStatus('error'));
  };

  return (
    <Section id="contact">
      <Inner>
        <Grid>
          <Reveal>
            <Eyebrow>06 — Contact</Eyebrow>
            <BigTitle>Let's build something <em>good.</em></BigTitle>
            <Lede>
              I'm currently open to senior front-end and UI engineering roles. The quickest way to reach me is
              the form or LinkedIn. I usually reply within a day.
            </Lede>
            <Links>
              <li><a href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a></li>
              <li><a href={Bio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a></li>
              <li><a href={Bio.behance} target="_blank" rel="noreferrer">Behance <ArrowUpRight /></a></li>
              <li><a href={Bio.resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRight /></a></li>
            </Links>
          </Reveal>
          <Reveal delay={120}>
            <Form ref={form} onSubmit={handleSubmit}>
              <Row>
                <Field>Name<input name="from_name" placeholder="Jane Smith" autoComplete="name" required /></Field>
                <Field>Email<input name="from_email" type="email" placeholder="jane@company.com" autoComplete="email" required /></Field>
              </Row>
              <Field>Subject<input name="subject" placeholder="Senior front-end role at…" /></Field>
              <Field>Message<textarea name="message" rows="6" placeholder="Tell me a little about the role or project." required /></Field>
              <Submit type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </Submit>
              <div aria-live="polite">
                {status === 'sent' && <StatusMsg>Thanks — your message is on its way.</StatusMsg>}
                {status === 'error' && <StatusMsg $error>Something went wrong. Please try LinkedIn instead.</StatusMsg>}
              </div>
            </Form>
          </Reveal>
        </Grid>
      </Inner>
    </Section>
  );
};

export default Contact;
