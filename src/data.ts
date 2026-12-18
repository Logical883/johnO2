export const profile = {
  name: 'John Appiah',
  fullName: 'John Papa Amonoo Appiah',
  email: 'j0hndevspace@gmail.com',
  github: 'https://github.com/j0hn-o2',
  instagram: 'https://instagram.com/johnappiah.dev',
  x: 'https://x.com/johnappiah_dev',
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
]

export const projects = [
  {
    title: 'Mount Patrick Hotel',
    category: 'Full-stack web application',
    description:
      'A hotel management and reservation system built to replace manual guest and booking workflows for Mount Patrick Hotel in Kumasi.',
    features: ['Room availability and reservations', 'Reception operations and reporting', 'Secure, validated booking flows'],
    tags: ['TypeScript', 'Web application', 'Hospitality'],
    image: 'images/mount-patrick.webp',
    live: 'https://www.mountpatrickhotel.com/',
    code: 'https://github.com/j0hn-o2/mountpatrickhotel',
  },
  {
    title: 'Brail',
    category: 'AI academic support platform',
    description:
      'A personalized academic-support platform that helps KNUST students manage coursework, identify weak areas and plan study time.',
    features: ['Academic-focused AI chatbot', 'Timetable-aware study planning', 'Personalized course context'],
    tags: ['Next.js', 'PostgreSQL', 'Grok API'],
    image: 'images/brail.webp',
    live: 'https://brailknust.vercel.app/',
    code: 'https://github.com/j0hn-o2/brail',
  },
]

export const concept = {
  title: 'Menteego',
  category: 'Mentorship platform concept',
  description:
    'A platform connecting college students with mentors through discovery, mentorship requests, messaging and resources.',
  tags: ['React', 'Vite', 'PostgreSQL'],
}

export const builds = [
  {
    field: 'Digital signal processing',
    title: 'Adaptive Equalizer',
    description: 'LMS and RLS approaches to reduce multipath inter-symbol interference.',
  },
  {
    field: 'Embedded systems',
    title: 'Room Thermometer',
    description: 'MSP430 temperature monitor using an LM35 sensor, ADC, LCD, alerts and a KiCad PCB.',
  },
  {
    field: 'Digital systems',
    title: 'FPGA FIFO',
    description: 'A VHDL FIFO implementation exploring memory structures and hardware-oriented design.',
  },
]

export const skills = [
  {
    title: 'Software',
    items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML and CSS', 'Git and GitHub'],
    tone: 'bg-mist',
  },
  {
    title: 'Backend and data',
    items: ['Node.js', 'PostgreSQL', 'SQL', 'REST APIs', 'Database design', 'Authentication'],
    tone: 'bg-ink text-paper',
  },
  {
    title: 'AI development',
    items: ['AI API integration', 'Grok API', 'Prompt engineering', 'Context-aware AI', 'Academic software'],
    tone: 'bg-sage',
  },
  {
    title: 'Systems',
    items: ['C and C++', 'VHDL', 'Networking', 'Embedded systems', 'KiCad', 'Digital systems'],
    tone: 'bg-white',
  },
]

export const stack = ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'REST APIs', 'C', 'VHDL', 'KiCad']
