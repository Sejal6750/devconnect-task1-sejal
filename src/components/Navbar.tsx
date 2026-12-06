import React from 'react';

export type SectionId = 'home' | 'about' | 'contact';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    section: SectionId
  ) => {
    event.preventDefault();
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-50 bg-cosmic-latte border-b border-dark-espresso/14">
      <div className="max-w-[1160px] mx-auto px-5 md:px-8">
        <nav
          aria-label="Primary Navigation"
          className="flex flex-wrap sm:flex-nowrap items-center justify-between min-h-[68px] md:min-h-[76px] py-2 sm:py-0 gap-4 sm:gap-8"
        >
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="font-serif text-[1.375rem] md:text-[1.625rem] font-bold tracking-[-0.01em] text-dark-espresso hover:text-deep-burgundy transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            DevConnect
          </a>

          <ul className="flex items-center list-none m-0 p-0 gap-6 md:gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative inline-block font-sans text-[0.875rem] md:text-[0.9375rem] font-medium tracking-[0.04em] py-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-deep-burgundy'
                        : 'text-dark-espresso hover:text-deep-burgundy'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 bottom-0 w-full h-[1.5px] bg-deep-burgundy transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};
