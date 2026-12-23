import { useState } from 'react';
import Image from 'next/image';
import { chiAppStore } from '../../content/work/companies';

const projects = [
  {
    name: 'CHI App',
    description:
      'Mobile event ticketing app for discovering events, purchasing tickets, and ordering food and drinks — all cashless with QR-based entry and in-app payments.',
    technologies: ['React Native', 'TypeScript'],
    demo: chiAppStore,
    image: '/chi-app.webp',
    status: 'active',
    company: 'CHI',
    featured: true,
  },
  {
    name: 'TipTip',
    description:
      'Creator economy platform for ticketing, content, memberships, and live streaming. Serves 2M+ users across 50+ cities with concerts from Green Day, Dream Theater, and Muse.',
    technologies: ['Next.js', 'TypeScript'],
    demo: 'https://tiptip.id/',
    image: '/tiptip-mockup.webp',
    status: 'active',
    company: 'TipTip',
    featured: true,
  },
  {
    name: 'CHI Backstage',
    description:
      'Back-office platform for event organizers to manage crew, tickets, vendors, and real-time event analytics.',
    technologies: ['React.js', 'TypeScript'],
    demo: 'https://chi.app/',
    image: '/chi-backstage-mockup.webp',
    status: 'active',
    company: 'CHI',
  },
  {
    name: 'TipTip Hub',
    description:
      'Platform for creators to manage events, digital products, and an affiliate system for audience growth.',
    technologies: ['Next.js', 'TypeScript'],
    demo: 'https://tiptip.id/',
    image: '/tiptip-hub-mockup.webp',
    status: 'active',
    company: 'TipTip',
  },
  {
    name: 'ProCost',
    description:
      'Budget management system for construction and manufacturing companies — cost tracking, allocation, and financial reporting.',
    technologies: ['React.js', 'GraphQL'],
    image: '/procost-mockup.webp',
    status: 'archived',
    company: 'GDIS',
  },
  {
    name: 'Vospay',
    description:
      "Fintech platform bridging multifinance customers with Indonesia's e-commerce ecosystem for seamless online transactions.",
    technologies: ['React.js'],
    demo: 'https://www.linkedin.com/company/vostropay-paramarta-nusantara/',
    publication:
      'https://swa.co.id/read/343209/vospay-hadirkan-opsi-pembiayaan-dari-berbagai-perusahaan',
    design: 'https://www.sixtytwo.co/works/vospay',
    image: '/vospay-mockup.webp',
    status: 'archived',
    company: 'KodeFox',
  },
];

function Project({ project }: { project: (typeof projects)[number] }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className={`border-b border-sand py-8 ${
        project.featured ? '' : 'sm:flex sm:gap-6'
      }`}
    >
      {!imageError && (
        <div
          className={`relative mb-5 aspect-[16/10] overflow-hidden rounded-lg bg-sand ${
            project.featured ? '' : 'sm:mb-0 sm:w-44 sm:shrink-0 sm:self-start'
          }`}
        >
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            layout='fill'
            objectFit='cover'
            sizes={project.featured ? '600px' : '(min-width: 640px) 176px, 100vw'}
            onError={() => setImageError(true)}
          />
        </div>
      )}
      <div>
        <div className='flex flex-wrap items-baseline justify-between gap-x-4'>
          <h2 className='font-display text-xl font-medium'>{project.name}</h2>
          <span className='text-sm text-walnut'>
            {project.company} · {project.status}
          </span>
        </div>
        <p className='mt-2 leading-relaxed'>{project.description}</p>
        <div className='mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-walnut'>
          <span className='mr-auto'>{project.technologies.join(' · ')}</span>
          {project.publication && (
            <a
              href={project.publication}
              target='_blank'
              rel='noopener noreferrer'
              className='text-link'
              aria-label={`Read article about ${project.name}`}
            >
              Read
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target='_blank'
              rel='noopener noreferrer'
              className='text-link'
              aria-label={`Visit ${project.name} website`}
            >
              Visit <span aria-hidden='true'>↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id='projects' aria-label='Selected projects'>
      {projects.map((project) => (
        <Project key={project.name} project={project} />
      ))}
    </section>
  );
}
