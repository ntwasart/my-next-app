// components/NavBar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
    const pathname = usePathname();

    const navItems = [
        { href: "/", label: "Home" },
        { href: "/to-do-list", label: "Todo List" },
        // { href: "/", label: "Partners" },
        { href: "/about", label: "About" },
    ];

    return (
        <nav className="bg-grey backdrop-blur-md border-b border-white/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    
                    {/* Logo/Brand */}
                    <div className="flex-shrink-0">
                        <span className="text-white font-bold text-xl">MyApp</span>
                    </div>
                    
                    {/* Navigation Buttons - Desktop */}
                    <div className="hidden md:flex items-center gap-3">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                className={`flex h-12 items-center justify-center gap-2 rounded-full border px-5 transition-colors md:w-[158px]
                                    ${pathname === item.href 
                                        ? 'border-white bg-white/20 text-white' 
                                        : 'border-black/[.08] dark:border-white hover:bg-white/[.2] text-white/80 hover:text-white'
                                    }`}
                                href={item.href}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                    
                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button className="text-white p-2">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}