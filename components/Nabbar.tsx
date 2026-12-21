"use client"
import {
  Popover,
  PopoverButton,
  PopoverPanel,
} from "@headlessui/react";
import { Code2, FolderKanban, House, Mail, Menu, UserRound } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { useActiveSection } from './hooks/useActiveSection';
import { useLocale, useTranslations } from 'next-intl';

const Navbar = () => {
    const text =  useTranslations("Navbar")
    const locale = useLocale()
    const activeSection = useActiveSection()

    const links = [
      { key: 'home', icon: House },
      { key: 'about', icon: UserRound },
      { key: 'skills', icon: Code2 },
      { key: 'projects', icon: FolderKanban },
      { key: 'contact', icon: Mail },
    ]

    return (
    <nav className="fixed top-0 z-50 w-full py-2 bg-background backdrop-blur-md border-b-2 border-primary/50">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <Popover className="relative md:hidden">
            {({ close }) => (
              <>
                <PopoverButton aria-label="Toggle navigation menu" className="cursor-pointer rounded-md p-2 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground">
                  <Menu className="size-6" />
                </PopoverButton>
                <PopoverPanel
                  transition
                  className="group/menu fixed left-0 right-0 top-[82px] z-50 grid grid-rows-[1fr] overflow-x-hidden border-b-2 border-primary/50 bg-secondary text-secondary-foreground shadow-lg transition-[grid-template-rows,opacity] duration-250 ease-out data-[closed]:grid-rows-[0fr] data-[closed]:opacity-0 motion-reduce:transition-none"
                >
                  <div className="min-h-0 overflow-y-auto p-2">
                    {links.map(({ key, icon: Icon }, index) => (
                      <a
                        key={key}
                        href={`#${key}`}
                        onClick={() => close()}
                        style={{ transitionDelay: `${index * 20}ms` }}
                        className={`block rounded-md px-3 py-2 text-base font-medium transition-[opacity,transform,background-color,color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground group-data-[closed]/menu:translate-y-1 group-data-[closed]/menu:opacity-0 motion-reduce:transition-none
                          ${activeSection === key ? 'bg-destructive text-primary-foreground' : 'text-card-foreground hover:bg-[#D5B8CE] hover:text-card-foreground'}`
                        }
                      >
                        <span className="inline-flex items-center gap-2">
                          <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          {text(key.charAt(0).toUpperCase() + key.slice(1))}
                        </span>
                      </a>
                    ))}
                  </div>
                </PopoverPanel>
              </>
            )}
          </Popover>
          <div className="flex shrink-0 items-center">
            <h1 className={` font-bold text-primary ${locale === "en" ? "text-5xl" : "text-[42px]"}`}>{text("icon")}</h1>
          </div>

          <div className="hidden md:ml-3 md:block lg:ml-6">
            <div className="flex gap-x-1 lg:gap-x-2">
              {links.map(({ key, icon: Icon }) => {
                return (
                  <a 
                  key={key}
                  href={`#${key}`}
                  className={`
                    ${ activeSection === key ? 'bg-destructive text-primary-foreground border-transparent' : 'text-card-foreground border-transparent [@media(hover:hover)]:hover:bg-secondary [@media(hover:hover)]:hover:text-secondary-foreground'}
                    inline-flex items-center gap-1 md:gap-1.5 whitespace-nowrap rounded-full border-b-2 px-2 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground lg:px-4 lg:text-sm
                    `}
                    >
                    <Icon className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    {text(key.charAt(0).toUpperCase() + key.slice(1))}
                  </a>
                )
              })}  
            </div>
          </div>
          <LanguageSwitcher></LanguageSwitcher>
        </div>
      </div>
    </nav>
    )
}

export default Navbar
















        // {open && (
        //     <div className="fixed inset-0 bg-black/50 z-30 sm:hidden" onClick={() => setOpen(false)}/>
        // )}
        
        



