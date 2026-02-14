import { assetUrl } from '../lib/assetPath.js'

export const PROJECTS = [
  {
    id: 'housing',
    image: assetUrl('assets/img/work-1.png'),
    title: 'Housing Program\nTransformation',
    link: '/housing.html',
    featured: true,
    height: 'h-[450px]',
  },
  {
    id: 'go-green',
    image: assetUrl('assets/img/work-3.png'),
    title: 'Go-Green Sustainability\nProgram',
    link: '/go-green.html',
    featured: false,
    height: 'h-[380px]',
  },
  {
    id: 'banking',
    image: assetUrl('assets/img/work-2.png'),
    title: 'Banking Digitalization\nProject',
    link: '/banking.html',
    featured: false,
    height: 'h-[380px]',
  },
  {
    id: 'coming-1',
    image: assetUrl('assets/img/under-construction.png'),
    featured: false,
    height: 'h-[380px]',
    empty: true,
  },
  {
    id: 'coming-2',
    image: assetUrl('assets/img/under-construction.png'),
    featured: false,
    height: 'h-[380px]',
    empty: true,
  },
]
