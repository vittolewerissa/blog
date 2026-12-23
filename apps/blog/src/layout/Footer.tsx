const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/vittolewerissa' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/vittolewerissa/' },
  { name: 'X', href: 'https://x.com/vittolewerissa' },
  { name: 'Email', href: 'mailto:rvlewerissa@gmail.com' },
];

export default function Footer() {
  return (
    <footer className='mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-10 text-sm text-walnut'>
      <div className='flex gap-5'>
        {socialLinks.map(({ name, href }) => (
          <a
            key={name}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel='noreferrer'
            className='text-link py-2'
          >
            {name}
          </a>
        ))}
      </div>
      <p>&copy; 2027 Vitto Lewerissa</p>
    </footer>
  );
}
