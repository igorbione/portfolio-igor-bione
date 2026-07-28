import { useState } from 'react'
import { useTranslation } from '../../i18n/LocaleContext'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MenuIcon, CloseIcon } from '../common/icons'

export function Navbar() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { href: '#sobre', label: t.nav.about },
    { href: '#projetos', label: t.nav.projects },
    { href: '#ensino', label: t.nav.teaching },
    { href: '#textos', label: t.nav.writing },
    { href: '#artigos', label: t.nav.articles },
    { href: '#contato', label: t.nav.contact },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-display text-lg font-bold text-ink">
          IB
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6 text-sm text-ink/80">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-teal">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
        </div>

        <button
          type="button"
          className="text-ink md:hidden"
          aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/5 px-6 pb-6 md:hidden">
          <ul className="flex flex-col gap-4 pt-4 text-ink/80">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  )
}
