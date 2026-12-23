import Link from 'next/link';
import { useRouter } from 'next/router';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Work', href: '/work' },
  { name: 'Projects', href: '/projects' },
  { name: 'Writings', href: '/writings' },
];

export default function Navigation() {
  const { pathname } = useRouter();

  return (
    <>
      <a href='#main-content' className='sr-only focus:not-sr-only'>
        Skip to content
      </a>
      <nav aria-label='Global' className='flex flex-wrap gap-x-5 sm:gap-x-7 text-[15px]'>
        {navigation.map(({ name, href }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link key={href} href={href}>
              <a
                aria-current={pathname === href ? 'page' : undefined}
                className={`py-2 transition-colors hover:text-terracotta ${
                  active
                    ? 'text-espresso underline decoration-terracotta underline-offset-8'
                    : 'text-walnut'
                }`}
              >
                {name}
              </a>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
