import Link from 'next/link';

export default function WritingsPage() {
  return (
    <>
      <h1 className='page-title'>Writings</h1>
      <p className='intro'>
        I’m working on my first essays about frontend engineering and what
        I’ve learned building software. In the meantime, you can explore my{' '}
        <Link href='/projects'>
          <a className='text-link'>projects</a>
        </Link>
        .
      </p>
    </>
  );
}
