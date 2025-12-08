import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Sparkles } from 'lucide-react';

const services = [
    {
        id: 1,
        name: 'Swedish Massage',
        description:
            'A gentle, relaxing massage using long strokes to ease tension and improve circulation.',
        icon: '💆',
    },
    {
        id: 2,
        name: 'Deep Tissue Massage',
        description:
            'Targets deep muscle layers to relieve chronic pain and muscle tension.',
        icon: '💪',
    },
    {
        id: 3,
        name: 'Hot Stone Therapy',
        description:
            'Heated stones placed on key points to melt away stress and promote deep relaxation.',
        icon: '🪨',
    },
    {
        id: 4,
        name: 'Aromatherapy',
        description:
            'Essential oils combined with massage techniques for a holistic healing experience.',
        icon: '🌸',
    },
];

interface ServicesProps {
    onBookingClick?: () => void;
}

export function Services({ onBookingClick }: ServicesProps) {
    return (
        <section id="services" className="relative bg-white py-20 lg:py-32">
            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mb-4 flex items-center justify-center gap-2">
                        <Sparkles className="h-5 w-5 text-[#f5a589]" />
                        <span className="text-sm font-medium tracking-wider text-[#f5a589] uppercase">
                            Services
                        </span>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-[#1e293b] sm:text-4xl lg:text-5xl">
                        Special{' '}
                        <span className="relative inline-block">
                            Feature
                            <svg
                                className="absolute -bottom-2 left-0 h-3 w-full text-[#f5a589]"
                                viewBox="0 0 100 12"
                                fill="none"
                            >
                                <path
                                    d="M2 8 Q25 2 50 8 T98 6"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    fill="none"
                                />
                            </svg>
                        </span>
                    </h2>
                    <p className="mt-4 text-lg text-[#1e293b]/60">
                        J4Win Massage offers premium mobile spa services. We bring
                        relaxation and wellness directly to your doorstep with our
                        skilled therapists.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service) => (
                        <Card
                            key={service.id}
                            className="group cursor-pointer border-0 shadow-sm transition-all duration-300 hover:shadow-xl hover:scale-105"
                        >
                            <CardContent className="p-6">
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f5a589]/20 text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#f5a589]/30">
                                    {service.icon}
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-white">
                                    {service.name}
                                </h3>
                                <p className="mb-4 text-sm leading-relaxed text-white/80">
                                    {service.description}
                                </p>
                                <a
                                    href="#"
                                    className="inline-flex items-center text-sm font-medium text-white/70 transition-colors hover:text-[#f5a589] hover:translate-x-1"
                                >
                                    View more
                                    <ArrowRight className="ml-1 h-4 w-4" />
                                </a>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="mt-12 text-center">
                    <Button
                        onClick={onBookingClick}
                        size="lg"
                        className="px-8"
                    >
                        View all services
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </div>
        </section>
    );
}
