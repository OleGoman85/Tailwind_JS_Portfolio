import { nanoid } from 'nanoid'
import { FaHtml5, FaJs, FaReact } from 'react-icons/fa'
import { SiTypescript, SiCplusplus } from 'react-icons/si'
import { FaFlutter, FaC } from 'react-icons/fa6'

export const links = [
  { id: nanoid(), href: '#home', text: 'home' },
  { id: nanoid(), href: '#skills', text: 'skills' },
  { id: nanoid(), href: '#about', text: 'about' },
  { id: nanoid(), href: '#projects', text: 'projects' },
]

export const skills = [

  {
    id: nanoid(),
    title: 'HTML&CSS',
    icon: <FaHtml5 className="h-16 w-16 text-emerald-500" />,
    text: 'Good understanding of HTML and CSS. I create clean, responsive layouts and work confidently with modern UI structure.',
  },
  {
    id: nanoid(),
    title: 'JavaScript',
    icon: <FaJs className="h-16 w-16 text-emerald-500" />,
    text: 'Solid knowledge of JavaScript for building interactive web features, handling logic, and working with APIs.',
  },
  {
    id: nanoid(),
    title: 'React',
    icon: <FaReact className="h-16 w-16 text-emerald-500" />,
    text: 'Experience with React for building modern front-end applications using components, hooks, and basic state management.',
  },
  {
    id: nanoid(),
    title: 'TypeScript',
    icon: <SiTypescript className="h-16 w-16 text-emerald-500" />,
    text: 'Using TypeScript in React projects for better code structure, type safety, and cleaner development workflow.',
  },
  {
    id: nanoid(),
    title: 'C',
    icon: <FaC className="h-16 w-16 text-emerald-500" />,
    text: 'Strong foundation in C from HIVE Helsinki, working with memory management, pointers, and low-level logic.',
  },
  {
    id: nanoid(),
    title: 'C++',
    icon: <SiCplusplus className="h-16 w-16 text-emerald-500" />,
    text: 'Experience with C++ including OOP, classes, inheritance, and STL as part of system programming projects.',
  },
  {
    id: nanoid(),
    title: 'Flutter',
    icon: <FaFlutter className="h-16 w-16 text-emerald-500" />,
    text: 'Developing cross-platform mobile applications with Flutter, focusing on UI, navigation, and basic state management.',
  },
]


export const projects = [
  {
    id: nanoid(),
    img: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
    linkedin: 'https://www.linkedin.com/in/oleg-goman-aa3ba075/',
    github: 'https://github.com/OleGoman85',
    title: 'first project',
    text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Asperiores aperiam porro impedit tenetur quo hic omnis doloribus dolores enim deleniti.',
  },
  {
    id: nanoid(),
    img: 'https://images.pexels.com/photos/2148222/pexels-photo-2148222.jpeg?auto=compress&cs=tinysrgb&w=800',
    linkedin: 'https://www.linkedin.com/in/oleg-goman-aa3ba075/',
    github: 'https://github.com/OleGoman85',
    title: 'second project',
    text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Asperiores aperiam porro impedit tenetur quo hic omnis doloribus dolores enim deleniti.',
  },
  {
    id: nanoid(),
    img: 'https://images.pexels.com/photos/12883026/pexels-photo-12883026.jpeg?auto=compress&cs=tinysrgb&w=800',
    linkedin: 'https://www.linkedin.com/in/oleg-goman-aa3ba075/',
    github: 'https://github.com/OleGoman85',
    title: 'third project',
    text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Asperiores aperiam porro impedit tenetur quo hic omnis doloribus dolores enim deleniti.',
  },
]
