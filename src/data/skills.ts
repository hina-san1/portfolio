import { Monitor, Server, Sparkles, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import html5 from '../assets/logos/html5.svg'
import css3 from '../assets/logos/css3.svg'
import javascript from '../assets/logos/javascript.svg'
import tailwindcss from '../assets/logos/tailwindcss.svg'
import reactjs from '../assets/logos/reactjs.svg'
import angularjs from '../assets/logos/angularjs.svg'
import nodejs from '../assets/logos/nodejs.svg'
import express from '../assets/logos/express.svg'
import dotnet from '../assets/logos/dotnet.svg'
import postgresql from '../assets/logos/postgresql.svg'
import mysql from '../assets/logos/mysql.svg'
import supabase from '../assets/logos/supabase.svg'
import prisma from '../assets/logos/prisma.svg'
import heidisql from '../assets/logos/heidisql.png'
import git from '../assets/logos/git.svg'
import github from '../assets/logos/github.svg'
import vscode from '../assets/logos/vscode.svg'
import visualStudio from '../assets/logos/visual-studio.svg'
import antigravity from '../assets/logos/antigravity.svg'
import claudeCode from '../assets/logos/claude-code.svg'
import gemini from '../assets/logos/gemini.svg'
import openai from '../assets/logos/openai.svg'

export type Skill = {
  name: string
  logo: string
  invertInDark?: boolean
}

type SkillCategory = {
  title: string
  description: string
  icon: LucideIcon
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Front-End',
    description: 'Responsive, polished user interfaces',
    icon: Monitor,
    skills: [
      { name: 'HTML5', logo: html5 },
      { name: 'CSS3', logo: css3 },
      { name: 'JavaScript', logo: javascript },
      { name: 'Tailwind CSS', logo: tailwindcss },
      { name: 'React.js', logo: reactjs },
      { name: 'AngularJS', logo: angularjs },
    ],
  },
  {
    title: 'Back-End',
    description: 'APIs, server-side logic and databases',
    icon: Server,
    skills: [
      { name: 'Node.js', logo: nodejs },
      { name: 'Express.js', logo: express, invertInDark: true },
      { name: 'ASP.NET', logo: dotnet },
      { name: 'PostgreSQL', logo: postgresql },
      { name: 'MySQL', logo: mysql },
      { name: 'Supabase', logo: supabase },
      { name: 'Prisma ORM', logo: prisma },
      { name: 'HeidiSQL', logo: heidisql },
    ],
  },
  {
    title: 'Developer Tools',
    description: 'My everyday development workflow',
    icon: Wrench,
    skills: [
      { name: 'Git', logo: git },
      { name: 'GitHub', logo: github, invertInDark: true },
      { name: 'VS Code', logo: vscode },
      { name: 'Visual Studio', logo: visualStudio },
      { name: 'Google Antigravity', logo: antigravity },
    ],
  },
  {
    title: 'AI-Assisted Development',
    description: 'Building faster with AI agents',
    icon: Sparkles,
    skills: [
      { name: 'Claude Code', logo: claudeCode },
      { name: 'Gemini', logo: gemini },
      { name: 'ChatGPT', logo: openai, invertInDark: true },
    ],
  },
]
