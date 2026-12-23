import { GetStaticPaths, GetStaticProps } from 'next';
import { serialize } from 'next-mdx-remote/serialize';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  getAllCompanies,
  getArticleSlugs,
  getArticleBySlug,
  Company,
} from '../../../utils/workContent';
import CodeHighlighter from '../../../components/CodeHighlighter';

const Sandpack = dynamic(() => import('../../../components/Sandpack'), {
  ssr: false,
});

// MDX Image component with next/image optimization
const MDXImage = ({ src, alt, ...props }: { src?: string; alt?: string; [key: string]: unknown }) => {
  if (!src) return null;
  
  // Check if it's an external URL
  const isExternal = src.startsWith('http://') || src.startsWith('https://');
  
  if (isExternal) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt || ''} {...props} loading='lazy' />;
  }
  
  // For local images, use Next.js Image with fill layout
  return (
    <div className='relative w-full aspect-video my-6'>
      <Image
        src={src}
        alt={alt || ''}
        layout='fill'
        objectFit='contain'
        className='rounded-lg'
        loading='lazy'
      />
    </div>
  );
};

type Props = {
  company: Company;
  article: {
    slug: string;
    title: string;
    date: string;
    description: string;
    content: MDXRemoteSerializeResult;
    readingTime: {
      text: string;
    };
  };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const companies = getAllCompanies();
  const paths: Array<{ params: { company: string; slug: string } }> = [];

  companies.forEach((company) => {
    const slugs = getArticleSlugs(company.id);
    slugs.forEach((slug) => {
      paths.push({
        params: {
          company: company.id,
          slug,
        },
      });
    });
  });

  return {
    paths,
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const companyId = params?.company as string;
  const slug = params?.slug as string;

  const companies = getAllCompanies();
  const company = companies.find((c) => c.id === companyId);

  if (!company) {
    return {
      notFound: true,
    };
  }

  const articleData = getArticleBySlug(companyId, slug);

  if (!articleData) {
    return {
      notFound: true,
    };
  }

  const content = await serialize(articleData.content);

  return {
    props: {
      company,
      article: {
        slug: articleData.slug,
        title: articleData.title,
        date: articleData.date,
        description: articleData.description,
        content,
        readingTime: articleData.readingTime,
      },
    },
    revalidate: 60,
  };
};

export default function WorkArticle({ company, article }: Props) {
  const dateString = new Date(article.date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <Link href={`/work/${company.id}`}>
        <a className='text-link text-sm text-walnut'>
          ← Back to {company.displayName}
        </a>
      </Link>
      <header className='mt-6 mb-10'>
        <h1 className='page-title'>{article.title}</h1>
        <p className='mt-4 text-sm text-walnut'>
          Vitto Lewerissa · <time dateTime={article.date}>{dateString}</time>
          {' · '}
          {article.readingTime.text}
        </p>
      </header>
      <article className='prose prose-amber max-w-none text-espresso prose-headings:font-display prose-headings:text-espresso prose-strong:text-espresso prose-a:text-terracotta hover:prose-a:text-terracotta-light prose-code:text-espresso prose-code:bg-warm-white prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:border prose-code:border-sand/60 prose-pre:bg-warm-white prose-pre:text-espresso prose-pre:border prose-pre:border-sand/70 prose-pre:rounded-xl prose-pre:p-4 prose-pre:shadow-[0_8px_24px_-18px_rgba(44,36,32,0.28)] prose-pre:overflow-x-auto'>
        <MDXRemote
          {...article.content}
          components={{ Sandpack, code: CodeHighlighter, img: MDXImage }}
          lazy
        />
      </article>
    </>
  );
}
