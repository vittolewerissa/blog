import Link from 'next/link';
import {
  KodefoxProjectsWithoutImage,
  KodefoxProjects,
  GDISProjects,
  CHIProjects,
  OtherProjectsWithoutImage,
} from '../../components/Work/data';

type TableProject = {
  year: string;
  name: string;
  madeAt: string;
  builtWith: string[];
  link?: string;
  href?: string;
};

export default function ProjectsArchivePage() {
  const allProjects: TableProject[] = [
    ...CHIProjects.map((project) => ({
      year: project.date.dateFrom.split(' ')[1] || project.date.dateFrom,
      name: project.name,
      madeAt: 'CHI',
      builtWith: project.technologyUsed,
      link: project.href ? extractDomain(project.href) : undefined,
      href: project.href || undefined,
    })),
    ...GDISProjects.map((project) => ({
      year: project.date.dateFrom.split(' ')[1] || project.date.dateFrom,
      name: project.name,
      madeAt: 'GDIS',
      builtWith: project.technologyUsed,
      link: project.href ? extractDomain(project.href) : undefined,
      href: project.href || undefined,
    })),
    ...KodefoxProjects.map((project) => ({
      year: project.date.dateFrom.split(' ')[1] || project.date.dateFrom,
      name: project.name,
      madeAt: 'KodeFox',
      builtWith: project.technologyUsed,
      link: project.href ? extractDomain(project.href) : undefined,
      href: project.href || undefined,
    })),
    ...KodefoxProjectsWithoutImage.map((project) => ({
      year: project.date.dateFrom.split(' ')[1] || project.date.dateFrom,
      name: project.name,
      madeAt: 'KodeFox',
      builtWith: project.technologyUsed,
      link: project.href ? extractDomain(project.href) : undefined,
      href: project.href || undefined,
    })),
    ...OtherProjectsWithoutImage.map((project) => ({
      year: project.date.dateFrom.split(' ')[1] || project.date.dateFrom,
      name: project.name,
      madeAt: project.name,
      builtWith: project.technologyUsed,
      link: project.href ? extractDomain(project.href) : undefined,
      href: project.href || undefined,
    })),
  ].sort((a, b) => parseInt(b.year, 10) - parseInt(a.year, 10));

  return (
    <>
      <Link href='/projects'>
        <a className='text-link text-sm text-walnut'>← Back to projects</a>
      </Link>
      <h1 className='page-title mt-6'>Projects archive</h1>
      <table className='mt-8 w-full table-fixed text-left'>
        <caption className='sr-only'>
          Projects by year, company, technologies, and links
        </caption>
        <thead className='text-sm text-walnut'>
          <tr className='border-b border-sand'>
            <th scope='col' className='w-14 pb-3 font-medium sm:w-20'>
              Year
            </th>
            <th scope='col' className='pb-3 font-medium'>
              Project
            </th>
            <th scope='col' className='w-12 pb-3 text-right font-medium sm:w-48'>
              Link
            </th>
          </tr>
        </thead>
        <tbody>
          {allProjects.map((project) => (
            <tr
              key={`${project.name}-${project.madeAt}-${project.year}`}
              className='border-b border-sand align-baseline'
            >
              <td className='py-4 text-sm tabular-nums text-walnut'>
                {project.year}
              </td>
              <td className='py-4 pr-2 break-words'>
                <span className='font-medium'>{project.name}</span>
                <p className='mt-1 text-sm text-walnut'>
                  {[project.madeAt, ...project.builtWith].join(' · ')}
                </p>
              </td>
              <td className='py-4 text-right text-sm text-walnut break-words'>
                {project.href && project.link ? (
                  <a
                    href={project.href.startsWith('http') ? project.href : `https://${project.href}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-link'
                    aria-label={`Open ${project.name} (${project.link})`}
                  >
                    <span className='hidden sm:inline'>{project.link}</span>
                    <span className='sm:hidden'>Visit</span>
                  </a>
                ) : (
                  '—'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function extractDomain(url: string): string {
  if (!url) return '';
  try {
    const domain = new URL(url.startsWith('http') ? url : `https://${url}`)
      .hostname;
    return domain.replace('www.', '');
  } catch {
    return url;
  }
}
