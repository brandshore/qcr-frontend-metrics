'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Papers', href: '/papers' },
  { name: 'Analytics', href: '/analytics' },
  { name: 'Dashboard', href: '/dashboard' }
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center">
            <span className="font-semibold text-2xl text-red-500">QCR Metrics</span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'px-4 py-2 rounded-md text-sm font-medium transition-all',
                    isActive
                      ? 'bg-[#FF6B6B] text-white'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1 bg-transparent border-none cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className={cn(
              "block w-6 h-0.5 bg-[#FF6B6B] transition-all duration-300",
              isOpen && "rotate-45 translate-y-1.5"
            )} />
            <span className={cn(
              "block w-6 h-0.5 bg-[#FF6B6B] transition-all duration-300",
              isOpen && "opacity-0"
            )} />
            <span className={cn(
              "block w-6 h-0.5 bg-[#FF6B6B] transition-all duration-300",
              isOpen && "-rotate-45 -translate-y-1.5"
            )} />
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'block px-3 py-2 rounded-md text-base font-medium transition-colors',
                    isActive
                      ? 'bg-[#FF6B6B] text-white'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </header>
  )
}