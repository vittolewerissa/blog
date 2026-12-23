import { GetStaticProps } from 'next';
import Link from 'next/link';
import { getAllCompanies, Company } from '../../utils/workContent';

type Props = {
  companies: Company[];
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  const companies = getAllCompanies();

  return {
    props: {
      companies,
    },
  };
};

export default function WorkIndex({ companies }: Props) {
  return (
    <>
      <h1 className='page-title'>Work</h1>
      <ul className='mt-4'>
        {companies.map((company) => (
          <li key={company.id} className='border-b border-sand py-6'>
            <Link href={`/work/${company.id}`}>
              <a className='group block'>
                <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
                  <h2 className='font-display text-xl font-medium group-hover:text-terracotta group-hover:underline underline-offset-4'>
                    {company.displayName}
                  </h2>
                  <span className='text-sm capitalize tabular-nums text-walnut'>
                    {company.period.toLowerCase()}
                  </span>
                </div>
                <p className='mt-2 leading-relaxed text-walnut'>
                  {company.description}
                </p>
              </a>
            </Link>
          </li>
        ))}
      </ul>
      {companies.length === 0 && <p className='intro'>No case studies yet.</p>}
    </>
  );
}
