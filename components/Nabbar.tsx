"use client"
import {
  Popover,
  PopoverButton,
  PopoverPanel,
} from "@headlessui/react";
import { Menu } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { useActiveSection } from './hooks/useActiveSection';
import { useLocale, useTranslations } from 'next-intl';

const Navbar = () => {
    const text =  useTranslations("Navbar")
    const locale = useLocale()
    const activeSection = useActiveSection()

    const links = ['home' , 'about' , 'skills' ,'projects' , 'contact' ]

    return (
    <nav className="fixed top-0 z-50 w-full py-2 bg-background backdrop-blur-md border-b-2 border-primary/50">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <Popover className="relative sm:hidden">
            {({ close }) => (
              <>
                <PopoverButton className="p-2 focus-visible:outline-0 cursor-pointer">
                  <Menu className="size-6" />
                </PopoverButton>
                <PopoverPanel className="fixed left-0 right-0 top-[84px] bg-card shadow-lg border-b-2 border-primary/50">
                  <div className="p-2">
                    {links.map((link) => (
                      <a
                        key={link}
                        href={`#${link}`}
                        onClick={() => close()}
                          className={`
                          ${ activeSection === link ? 'bg-card-foreground text-background-secondary' : 'text-gray-300 hover:bg-white/5 hover:text-white'}
                          block rounded-md px-3 py-2 text-base font-medium focus-visible:outline-0`
                        }
                      >
                        {text(link.charAt(0).toUpperCase() + link.slice(1))}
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

          <div className="hidden sm:ml-6 sm:block">
            <div className="flex space-x-4">
              {links.map((link) => {
                return (
                  <a 
                  key={link}
                  href={`#${link}`}
                  className={`
                    ${ activeSection === link ? 'text-primary border-primary' : 'text-gray-300 hover:text-primary border-transparent'}
                    px-2 py-0.5 text-sm font-medium border-b-2 transition focus-visible:outline-0
                    `}
                    >
                    {text(link.charAt(0).toUpperCase() + link.slice(1))}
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
        
        



