import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  getAllCompanies,
  getArticlesByCompany,
  Company,
  WorkArticle,
} from '../../../utils/workContent';

type Props = {
  company: Company;
  articles: WorkArticle[];
};

export const getStaticPaths: GetStaticPaths = async () => {
  const companies = getAllCompanies();

  return {
    paths: companies.map((company) => ({
      params: { company: company.id },
    })),
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const companyId = params?.company as string;
  const companies = getAllCompanies();
  const company = companies.find((c) => c.id === companyId);

  if (!company) {
    return {
      notFound: true,
    };
  }

  const articles = getArticlesByCompany(companyId);

  return {
    props: {
      company,
      articles,
    },
    revalidate: 60,
  };
};

export default function CompanyWork({ company, articles }: Props) {
  const router = useRouter();
  return (
    <>
      <button
        type='button'
        onClick={() => {
          if (window.history.state?.idx > 0) {
            router.back();
          } else {
            router.push('/work');
          }
        }}
        className='text-link text-sm text-walnut'
      >
        ← Back
      </button>

      <header className='mt-6'>
        <h1 className='page-title'>{company.displayName}</h1>
        <p className='mt-2 text-sm capitalize tabular-nums text-walnut'>
          {company.period.toLowerCase()}
        </p>
      </header>
      <div className='intro space-y-4'>
        <p>{company.description}</p>
        {company.role && <p>{company.role}</p>}
        {company.technologies && (
          <p className='text-walnut text-[15px]'>
            {company.technologies.join(' · ')}
          </p>
        )}
        {company.website && (
          <p>
            <a
              href={company.website}
              target='_blank'
              rel='noopener noreferrer'
              className='text-link'
            >
              Visit {company.displayName} <span aria-hidden='true'>↗</span>
            </a>
          </p>
        )}
      </div>

      <section className='mt-12'>
        <h2 className='font-display text-2xl font-medium tracking-tight'>
          Case studies
        </h2>
        {articles.length > 0 ? (
          <ul>
            {articles.map((article) => (
              <li key={article.slug} className='border-b border-sand py-5'>
                <Link href={`/work/${company.id}/${article.slug}`}>
                  <a className='group block'>
                    <h3 className='text-lg font-medium group-hover:text-terracotta group-hover:underline underline-offset-4'>
                      {article.title}
                    </h3>
                    <p className='mt-1 text-walnut'>{article.description}</p>
                    <p className='mt-2 text-sm text-walnut'>
                      <time dateTime={article.date}>
                        {new Date(article.date).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                      {' · '}
                      {article.readingTime.text}
                    </p>
                  </a>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className='mt-3 text-walnut'>
            No case studies yet for {company.displayName}.
          </p>
        )}
      </section>
    </>
  );
}
