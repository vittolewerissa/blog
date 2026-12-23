import { companyMetadata } from '../../content/work/companies';

const workExperience = [
  {
    id: 'chi',
    period: '2025 — 2026',
    title: 'Senior Full Stack Engineer',
    company: 'CHI',
  },
  {
    id: 'tiptip',
    period: '2022 — 2025',
    title: 'Senior Front End Engineer',
    company: 'TipTip',
  },
  {
    id: 'phantom-network',
    period: '2022',
    title: 'Senior Front End Engineer',
    company: 'Phantom Network',
  },
  {
    id: 'gdis',
    period: '2019 — 2022',
    title: 'Lead Front End Engineer',
    company: 'GDIS',
  },
  {
    id: 'kodefox',
    period: '2016 — 2019',
    title: 'Software Engineer',
    company: 'KodeFox',
  },
];

const rowClass =
  'grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-0.5 py-4';

export default function FeaturedWork() {
  return (
    <section id='work' className='mt-12 sm:mt-14'>
      <h2 className='mb-3 font-display text-2xl font-medium tracking-tight'>
        Work experience
      </h2>
      <ul>
        {workExperience.map((job) => {
          const { website } = companyMetadata[job.id];
          const details = (
            <>
              <h3 className='text-[17px] font-medium transition-colors group-hover:text-terracotta group-hover:underline underline-offset-4'>
                {job.company}
              </h3>
              <span className='text-sm tabular-nums text-walnut'>
                {job.period}
              </span>
              <span className='col-span-2 text-[15px] text-walnut'>
                {job.title}
              </span>
            </>
          );

          return (
            <li key={job.id} className='border-b border-sand'>
              {website ? (
                <a
                  href={website}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`group ${rowClass}`}
                >
                  {details}
                </a>
              ) : (
                <div className={rowClass}>{details}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
