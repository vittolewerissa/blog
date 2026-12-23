import Link from 'next/link';

export default function Custom404() {
  return (
    <>
      <h1 className='page-title'>Page not found</h1>
      <p className='intro'>
        This page may have moved or been removed. Try the{' '}
        <Link href='/'>
          <a className='text-link'>homepage</a>
        </Link>{' '}
        or browse my{' '}
        <Link href='/projects'>
          <a className='text-link'>projects</a>
        </Link>
        .
      </p>
    </>
  );
}
