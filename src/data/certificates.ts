import metaFrontEnd from '../assets/certificates/meta-front-end.webp'
import boardInfinityApi from '../assets/certificates/board-infinity-api-integration.webp'
import notreDameEthics from '../assets/certificates/notre-dame-ethics-of-technology.webp'
import infosecCissp from '../assets/certificates/infosec-cissp-domain-5.webp'
import googleAi from '../assets/certificates/google-ai-fundamentals.webp'
import certiportNetworkSecurity from '../assets/certificates/certiport-network-security.webp'
import certiportDatabases from '../assets/certificates/certiport-databases.webp'

export type Certificate = {
  title: string
  issuer: string
  platform: string
  // ISO dates (YYYY-MM-DD) so they sort and format reliably
  date: string
  validUntil?: string
  credentialId?: string
  verifyUrl: string
  image: string
}

export const certificates: Certificate[] = [
  {
    title: 'Introduction to Front-End Development',
    issuer: 'Meta',
    platform: 'Coursera',
    date: '2026-07-14',
    verifyUrl: 'https://coursera.org/verify/686ILPC8R8GK',
    image: metaFrontEnd,
  },
  {
    title: 'API Integration – End to End Web Development',
    issuer: 'Board Infinity',
    platform: 'Coursera',
    date: '2026-07-11',
    verifyUrl: 'https://coursera.org/verify/CWKDQKYRU07H',
    image: boardInfinityApi,
  },
  {
    title: 'Ethics of Technology',
    issuer: 'University of Notre Dame',
    platform: 'Coursera',
    date: '2026-07-09',
    verifyUrl: 'https://coursera.org/verify/QYRN5BD7W1Q3',
    image: notreDameEthics,
  },
  {
    title: 'CISSP Domain 5: Identity and Access Management',
    issuer: 'Infosec',
    platform: 'Coursera',
    date: '2026-06-30',
    verifyUrl: 'https://coursera.org/verify/TN0483LYTK7R',
    image: infosecCissp,
  },
  {
    title: 'AI Fundamentals',
    issuer: 'Google',
    platform: 'Coursera',
    date: '2026-06-26',
    verifyUrl: 'https://coursera.org/verify/A7SFN7FKHXN7',
    image: googleAi,
  },
  {
    title: 'IT Specialist – Network Security',
    issuer: 'Certiport',
    platform: 'Pearson',
    date: '2026-05-08',
    validUntil: '2031-05-08',
    credentialId: 'R3Br-4wUd',
    verifyUrl: 'https://verify.certiport.com/',
    image: certiportNetworkSecurity,
  },
  {
    title: 'IT Specialist – Databases',
    issuer: 'Certiport',
    platform: 'Pearson',
    date: '2025-05-14',
    credentialId: 'wMwTc-FaGW',
    verifyUrl: 'https://verify.certiport.com/',
    image: certiportDatabases,
  },
]
