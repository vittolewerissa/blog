import Link from 'next/link';
import Projects from '../components/LandingPage/Projects';

export default function ProjectsPage() {
  return (
    <>
      <h1 className='page-title'>Projects</h1>
      <p className='intro'>
        Products I’ve built or contributed to, from early prototypes to
        platforms for live events and digital commerce.
      </p>
      <Projects />
      <Link href='/projects/archive'>
        <a className='text-link mt-8 inline-block'>View full archive</a>
      </Link>
    </>
  );
}
