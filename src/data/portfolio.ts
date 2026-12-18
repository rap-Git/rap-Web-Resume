export interface PortfolioProject {
  number: string
  category: 'feed' | 'browser' | 'qa'
  label: string
  title: string
  description: string
  tags: string[]
  workflow: string
}

export const filters = [
  { id: 'all', label: 'All (4)' },
  { id: 'feed', label: 'Feed & AdTech' },
  { id: 'browser', label: 'Browser Tooling' },
  { id: 'qa', label: 'QA & Validation' },
]

export const projects: PortfolioProject[] = [
  {
    number: '01', category: 'feed', label: 'FEED AUTOMATION', title: 'Amazon Automation Feed Builder',
    description: 'Automated feed creation for The Trade Desk (TTD) and Amazon DSP (ADSP), replacing manual spreadsheet assembly with structured, repeatable generation.',
    tags: ['JavaScript', 'TTD', 'Amazon DSP'],
    workflow: 'Ingests campaign creative specs → maps platform schema rules for TTD & ADSP → outputs validated, ready-to-traffic ad feeds.',
  },
  {
    number: '02', category: 'feed', label: 'MONITORING', title: 'DCL Automation',
    description: 'Built a tracker that monitors active and inactive ad variants and records status changes over time, giving creative teams an auditable history without manual checks.',
    tags: ['Status Tracking', 'JavaScript', 'Ad Variants'],
    workflow: 'Polls variant states → diffs active vs. inactive flags → logs timestamped status transitions for campaign QA.',
  },
  {
    number: '03', category: 'browser', label: 'CHROME EXTENSION', title: 'Perfect Pixel',
    description: "Developed an internal Chrome extension to compare live web layouts against design references after the team's existing tool moved to a paid subscription model.",
    tags: ['Chrome API', 'HTML / CSS', 'Visual QA'],
    workflow: 'Overlays reference mockups directly in-browser with opacity & alignment controls—eliminating recurring SaaS licensing costs.',
  },
  {
    number: '04', category: 'qa', label: 'ASSET VALIDATION', title: 'Feed Checker',
    description: 'Built a validation tool to verify total pixel counts, audit image and video file sizes, and flag prohibited special characters in creative feeds before launch.',
    tags: ['Vanilla JS', 'Media Audit', 'Feed QA'],
    workflow: 'Parses feed rows → measures pixel dimensions & asset byte weights → flags encoding/character anomalies prior to trafficking.',
  },
]

export const skills = ['Vanilla JavaScript', 'Unity', 'C#', 'C++', 'Autodesk Maya', 'Adobe Premiere Pro', 'HTML', 'CSS']

export const certifications = [
  { name: 'CCNA: Introduction to Networks', date: '2021' },
  { name: 'IT Specialist – Databases', date: '2021' },
  { name: 'CCNA: Certified MAYA User', date: 'CERTIFIED' },
  { name: 'NDG Linux Essentials', date: '2021' },
  { name: 'CCNAv7: Switching, Routing, and Wireless Essentials', date: '2023' },
]
