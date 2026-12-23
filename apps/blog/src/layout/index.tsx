import { useRouter } from 'next/router';
import Head from './Head';
import Navigation from './Navigation';
import Footer from './Footer';

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  const isHome = useRouter().pathname === '/';

  return (
    <div className='px-5 pt-8 sm:px-[clamp(1.25rem,3.4vw,3.25rem)] sm:pt-12'>
      <Head />
      <div className='mx-auto max-w-[600px]'>
        {!isHome && <Navigation />}
        <main id='main-content' className={isHome ? undefined : 'mt-10 sm:mt-14'}>
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
