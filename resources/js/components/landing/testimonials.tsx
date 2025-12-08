import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Quote, Sparkles, Star } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
    {
        id: 1,
        name: 'Maria Santos',
        role: 'Regular Client',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        rating: 5,
        content:
            "I had so much fun on my first visit at J4Win Massage. The therapist was amazing and they did a wonderful job. The entire staff was friendly and very welcoming. I will definitely be back again!",
    },
    {
        id: 2,
        name: 'John Cruz',
        role: 'Business Traveler',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        rating: 5,
        content:
            "As someone who travels frequently for work, having a massage therapist come to my hotel room is a game-changer. Professional, punctual, and incredibly skilled. Highly recommend!",
    },
    {
        id: 3,
        name: 'Ana Reyes',
        role: 'Wellness Enthusiast',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        rating: 5,
        content:
            "The convenience of home service combined with spa-quality treatment is unbeatable. My go-to for relaxation after a stressful week. The booking process was seamless too!",
    },
];

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const currentTestimonial = testimonials[currentIndex];

    return (
        <section
            id="testimonials"
            className="relative bg-gradient-to-br from-[#fdf2ef]/30 via-white to-[#fdf2ef]/20 py-20 lg:py-32"
        >

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mb-4 flex items-center justify-center gap-2">
                        <Sparkles className="h-5 w-5 text-[#f5a589]" />
                        <span className="text-sm font-medium tracking-wider text-[#f5a589] uppercase">
                            Testimonials
                        </span>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-[#1e293b] sm:text-4xl lg:text-5xl">
                        Our Customer{' '}
                        <span className="relative inline-block">
                            Feedback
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
                        Our services will motivate you to feel better, look better and
                        live a healthier life. Here is what our customers said about
                        J4Win Massage.
                    </p>
                </div>

                {/* Testimonial Card */}
                <div className="mx-auto mt-16 max-w-3xl">
                    <Card className="relative border-0 bg-white/80 backdrop-blur-sm shadow-lg">
                        <CardContent className="p-8 lg:p-12">
                            {/* Quote Icon */}
                            <Quote className="absolute top-6 right-6 h-12 w-12 text-[#fdf2ef]" />

                            {/* Rating */}
                            <div className="mb-6 flex gap-1">
                                {[...Array(currentTestimonial.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className="h-5 w-5 fill-[#f5a589] text-[#f5a589]"
                                    />
                                ))}
                            </div>

                            {/* Content */}
                            <blockquote className="mb-8 text-lg leading-relaxed text-[#1e293b]/80 italic">
                                "{currentTestimonial.content}"
                            </blockquote>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <Avatar className="h-14 w-14 ring-2 ring-[#fdf2ef]">
                                    <AvatarImage
                                        src={currentTestimonial.avatar}
                                        alt={currentTestimonial.name}
                                    />
                                    <AvatarFallback className="bg-[#f5a589] text-white">
                                        {currentTestimonial.name
                                            .split(' ')
                                            .map((n) => n[0])
                                            .join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold text-[#1e293b]">
                                        {currentTestimonial.name}
                                    </p>
                                    <p className="text-sm text-[#1e293b]/60">
                                        {currentTestimonial.role}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Navigation */}
                    <div className="mt-8 flex items-center justify-center gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={prevTestimonial}
                            className="rounded-full border-[#1e293b]/20 hover:bg-[#fdf2ef]"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`h-2 w-2 rounded-full transition-all ${
                                        index === currentIndex
                                            ? 'w-6 bg-[#f5a589]'
                                            : 'bg-[#1e293b]/20 hover:bg-[#1e293b]/40'
                                    }`}
                                />
                            ))}
                        </div>

                        <Button
                            variant="outline"
                            size="icon"
                            onClick={nextTestimonial}
                            className="rounded-full border-[#1e293b]/20 hover:bg-[#fdf2ef]"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
