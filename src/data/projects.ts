import type { Skill } from './skills.ts'
import reactjs from '../assets/logos/reactjs.svg'
import tailwindcss from '../assets/logos/tailwindcss.svg'
import nodejs from '../assets/logos/nodejs.svg'
import express from '../assets/logos/express.svg'
import postgresql from '../assets/logos/postgresql.svg'
import prisma from '../assets/logos/prisma.svg'
import gemini from '../assets/logos/gemini.svg'
import dotnet from '../assets/logos/dotnet.svg'
import angularjs from '../assets/logos/angularjs.svg'
import mysql from '../assets/logos/mysql.svg'
import chartjs from '../assets/logos/chartjs.svg'
import civicHome from '../assets/projects/civicalert/01-home.webp'
import civicReportPhoto from '../assets/projects/civicalert/02-report-photo.webp'
import civicReportLocation from '../assets/projects/civicalert/03-report-location.webp'
import civicAiSuggestion from '../assets/projects/civicalert/04-ai-suggestion.webp'
import civicMyReports from '../assets/projects/civicalert/05-my-reports.webp'
import civicAdminReports from '../assets/projects/civicalert/06-admin-reports.webp'
import coffeeHome from '../assets/projects/coffeecat/01-home.webp'
import coffeeMenu from '../assets/projects/coffeecat/02-menu.webp'
import coffeeCart from '../assets/projects/coffeecat/03-cart.webp'
import coffeeMyOrders from '../assets/projects/coffeecat/04-my-orders.webp'
import coffeeAdminOrders from '../assets/projects/coffeecat/05-admin-orders.webp'

type Screen = {
  image: string
  title: string
  role: 'Resident' | 'Customer' | 'Admin'
  caption: string
}

export type Project = {
  title: string
  category: string
  year: number
  badge: string
  description: string
  features: string[]
  tech: Skill[]
  domain: string
  liveUrl: string
  codeUrl?: string
  screens: Screen[]
}

export const projects: Project[] = [
  {
    title: 'CivicAlert',
    category: 'Capstone Project',
    year: 2026,
    badge: 'Sole developer · 4-member team',
    description:
      'A GPS-driven platform where residents report damaged roads, broken streetlights and other community issues with photos and their location — while admins track every report on a live map and analytics dashboard.',
    features: [
      'Geo-fenced GPS maps for residents and admins',
      'AI photo-based report suggestions with auto face-blurring',
      'Analytics dashboard with status-based map pins',
    ],
    tech: [
      { name: 'React', logo: reactjs },
      { name: 'Tailwind CSS', logo: tailwindcss },
      { name: 'Node.js', logo: nodejs },
      { name: 'Express', logo: express, invertInDark: true },
      { name: 'PostgreSQL', logo: postgresql },
      { name: 'Prisma', logo: prisma },
      { name: 'Gemini API', logo: gemini },
    ],
    domain: 'civicalert.online',
    liveUrl: 'https://civicalert.online',
    screens: [
      {
        image: civicHome,
        title: 'Start a new report',
        role: 'Resident',
        caption: 'The landing page where residents start a new report.',
      },
      {
        image: civicReportPhoto,
        title: 'Add a photo',
        role: 'Resident',
        caption:
          'Faces and plate numbers are blurred on the device before the photo is checked or uploaded.',
      },
      {
        image: civicReportLocation,
        title: 'Pin the issue on the map',
        role: 'Resident',
        caption:
          "Residents choose the issue type, then search an address or use their current location on the barangay's geo-fenced map.",
      },
      {
        image: civicAiSuggestion,
        title: 'Get AI suggestions',
        role: 'Resident',
        caption:
          'AI reads the photo and suggests a category and description to accept or dismiss.',
      },
      {
        image: civicMyReports,
        title: 'Track your reports',
        role: 'Resident',
        caption:
          'Residents track the status of every report, with search and filters.',
      },
      {
        image: civicAdminReports,
        title: 'Manage community reports',
        role: 'Admin',
        caption:
          'Admins review reports for their barangay, filter them and export to PDF.',
      },
    ],
  },
  {
    title: 'Coffee Cat',
    category: 'Course Project',
    year: 2026,
    badge: 'Customer & admin portals',
    description:
      'A coffee ordering and management system — customers browse the menu by category and check out with automatic tax and totals, while admins manage orders from a dashboard with stat cards, data tables and charts.',
    features: [
      'Menu filtering by category (Iced, Hot, Matcha)',
      'Cart with automatic tax and total',
      'Admin dashboard with stat cards, tables and charts',
    ],
    tech: [
      { name: 'ASP.NET MVC', logo: dotnet },
      { name: 'AngularJS', logo: angularjs },
      { name: 'Tailwind CSS', logo: tailwindcss },
      { name: 'MySQL', logo: mysql },
      { name: 'Chart.js', logo: chartjs },
    ],
    domain: 'coffeecat.runasp.net',
    liveUrl: 'https://coffeecat.runasp.net/CoffeeCat/Home',
    screens: [
      {
        image: coffeeHome,
        title: 'Visit the shop',
        role: 'Customer',
        caption: 'The landing page, with a direct path to ordering.',
      },
      {
        image: coffeeMenu,
        title: 'Browse the menu',
        role: 'Customer',
        caption: 'Customers browse drinks and filter them by category.',
      },
      {
        image: coffeeCart,
        title: 'Review the cart',
        role: 'Customer',
        caption: 'The cart calculates 12% tax and the total automatically.',
      },
      {
        image: coffeeMyOrders,
        title: 'Track your orders',
        role: 'Customer',
        caption: "Customers see each order's items, total, status and date.",
      },
      {
        image: coffeeAdminOrders,
        title: 'Manage incoming orders',
        role: 'Admin',
        caption: 'Admins approve, decline and complete incoming orders.',
      },
    ],
  },
]
