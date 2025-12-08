import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { SignIn, Calendar } from 'phosphor-react';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavbarProps {
    onBookingClick?: () => void;
}

export function Navbar({ onBookingClick }: NavbarProps) {
    const { auth } = usePage<SharedData>().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Services', href: '#services' },
        { name: 'About', href: '#about' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
            <style>{`
                .nav-link {
                    position: relative;
                    transition: color 0.3s ease;
                }
                
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: currentColor;
                    transition: width 0.3s ease;
                    transform-origin: left;
                }
                
                .nav-link:hover::after {
                    width: 100%;
                }
            `}</style>
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <img
                        src={isScrolled ? "/images/logo/emblem.png" : "/images/logo/emblem-white.png"}
                        alt="J4Win Massage"
                        className="h-auto w-15"
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`nav-link text-sm font-medium transition-colors ${isScrolled ? 'text-[#1e293b]/70 hover:text-[#1e293b]' : 'text-white/90 hover:text-white'}`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Desktop Actions */}
                <div className="hidden items-center gap-4 lg:flex">
                    {auth.user ? (
                        <Link href={dashboard()}>
                            <Button size="sm" className={isScrolled ? 'border-[#1e293b]/20 text-[#1e293b]' : 'border-white/30 text-white hover:bg-white/10'}>
                                Dashboard
                            </Button>
                        </Link>
                    ) : (
                        <Link href={login()} className={isScrolled ? 'text-[#1e293b]' : 'text-white'}>
                            <SignIn className="h-5 w-5" />
                        </Link>
                    )}
                    <Button
                        onClick={onBookingClick}
                        size="icon"
                        className={isScrolled ? 'text-[#1e293b]' : 'text-[#1e293b]'}
                    >
                        <Calendar className="h-5 w-5" />
                    </Button>
                </div>

                {/* Mobile Menu */}
                <div className="flex items-center gap-2 lg:hidden">
                    <Button
                        onClick={onBookingClick}
                        size="icon"
                        className={isScrolled ? 'text-[#1e293b]' : 'text-[#1e293b]'}
                    >
                        <Calendar className="h-5 w-5" />
                    </Button>
                    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                        <SheetTrigger asChild>
                            <Button size="icon" className={isScrolled ? 'text-[#1e293b]' : 'text-white'}>
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px]">
                            <div className="mt-8 flex flex-col gap-6">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="nav-link text-lg font-medium text-[#1e293b]/70 transition-colors hover:text-[#1e293b]"
                                    >
                                        {link.name}
                                    </a>
                                ))}
                                <div className="mt-4 border-t pt-4">
                                    {auth.user ? (
                                        <Link href={dashboard()}>
                                            <div className="w-full rounded-lg border border-input bg-background px-4 py-2 text-center text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors">
                                                Dashboard
                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="flex flex-col gap-2">
                                            <Link href={login()}>
                                                <div className="w-full rounded-lg border border-input bg-background px-4 py-2 text-center text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors">
                                                    Log in
                                                </div>
                                            </Link>
                                            <Link href={register()}>
                                                <Button className="w-full">
                                                    Register
                                                </Button>
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    );
}
