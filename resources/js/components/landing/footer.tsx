import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from '@inertiajs/react';
import { Facebook, Instagram, Mail, MapPin, Phone, Sparkles, Twitter } from 'lucide-react';

const footerLinks = {
    services: [
        { name: 'Swedish Massage', href: '#' },
        { name: 'Deep Tissue', href: '#' },
        { name: 'Hot Stone Therapy', href: '#' },
        { name: 'Aromatherapy', href: '#' },
    ],
    company: [
        { name: 'About Us', href: '#about' },
        { name: 'Our Team', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Contact', href: '#contact' },
    ],
    legal: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
        { name: 'Cookie Settings', href: '#' },
    ],
};

const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
];

export function Footer() {
    return (
        <footer id="contact" className="relative bg-white">

            <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
                <div className="grid gap-12 lg:grid-cols-2">
                    {/* Left Column - Brand & Newsletter */}
                    <div>
                        <Link href="/" className="flex items-center gap-2">
                            <img
                                src="/images/logo/emblem.png"
                                alt="J4Win Massage"
                                className="h-15 w-auto"
                            />
                        </Link>
                        <p className="mt-4 max-w-md text-[#1e293b]/60">
                            Premium mobile spa services delivered to your doorstep.
                            Experience relaxation and rejuvenation in the comfort of your
                            own space.
                        </p>

                        {/* Contact Info */}
                        <div className="mt-6 space-y-3">
                            <div className="flex items-center gap-3 text-sm text-[#1e293b]/70">
                                <MapPin className="h-4 w-4 text-[#f5a589]" />
                                <span>Metro Manila, Philippines</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[#1e293b]/70">
                                <Phone className="h-4 w-4 text-[#f5a589]" />
                                <span>+63 912 345 6789</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-[#1e293b]/70">
                                <Mail className="h-4 w-4 text-[#f5a589]" />
                                <span>hello@j4win.com</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="mt-6 flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdf2ef] text-[#1e293b] transition-colors hover:bg-[#f5a589] hover:text-white"
                                >
                                    <social.icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Links & Newsletter */}
                    <div className="grid gap-8 sm:grid-cols-2">
                        {/* Quick Links */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="mb-4 font-semibold text-[#1e293b]">
                                    Services
                                </h3>
                                <ul className="space-y-2">
                                    {footerLinks.services.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                className="text-sm text-[#1e293b]/60 transition-colors hover:text-[#f5a589]"
                                            >
                                                {link.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="mb-4 font-semibold text-[#1e293b]">
                                    Company
                                </h3>
                                <ul className="space-y-2">
                                    {footerLinks.company.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                className="text-sm text-[#1e293b]/60 transition-colors hover:text-[#f5a589]"
                                            >
                                                {link.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h3 className="mb-4 font-semibold text-[#1e293b]">
                                Subscribe to our Newsletter
                            </h3>
                            <p className="mb-4 text-sm text-[#1e293b]/60">
                                Get the latest updates on promotions and new services.
                            </p>
                            <div className="flex gap-2">
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-[#EFE9E3] text-[#343434] placeholder:text-[#343434] transition-colors border-[#EFE9E3] focus:border-[#343434]"
                                />
                                <Button className="shrink-0 bg-[#343434] text-[#EFE9E3] hover:bg-[#343434] hover:text-[#EFE9E3]">
                                    Subscribe
                                </Button>
                            </div>
                            <p className="mt-2 text-xs text-[#1e293b]/50">
                                By subscribing, you agree with our Privacy Policy.
                            </p>

                            {/* Decorative */}
                            <div className="mt-8 flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-[#f5a589]" />
                                <span className="text-sm font-medium text-[#1e293b]/70">
                                    Join 500+ happy subscribers
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#fdf2ef] pt-8 sm:flex-row">
                    <div className="flex flex-wrap gap-4 text-sm text-[#1e293b]/60">
                        {footerLinks.legal.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="transition-colors hover:text-[#f5a589]"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <p className="text-sm text-[#1e293b]/60">
                        © {new Date().getFullYear()} J4Win Massage. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
