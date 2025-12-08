import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
    onBookingClick?: () => void;
}

export function Hero({ onBookingClick }: HeroProps) {
    return (
        <section className="relative min-h-screen overflow-hidden bg-white pt-20">
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                    style={{
                        objectPosition: 'center center',
                        transform: 'scale(1)',
                        willChange: 'transform'
                    }}
                >
                    <source src="/videos/hero-video.mp4?quality=high" type="video/mp4" />
                    <source src="/videos/hero-video.webm" type="video/webm" />
                </video>
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
                <div className="flex h-[70vh] items-center justify-center">
                    <div className="text-center">
                        {/* Logo */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="mb-8"
                        >
                        </motion.div>

                        {/* Hero Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="mb-6"
                        >
                            <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                                Pamper Your Mind,{' '}
                                <span className="relative">
                                    Body, and Soul
                                </span>
                            </h1>
                        </motion.div>

                        {/* Mini Text */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="mb-8 text-lg leading-relaxed text-white/90"
                        >
                            Experience premium mobile spa services in the comfort of your
                            home. Our skilled therapists bring relaxation and rejuvenation
                            directly to you, wherever you are.
                        </motion.p>

                        {/* Book Now Button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                        >
                            <Button
                                onClick={onBookingClick}
                                size="lg"
                                variant="outline"
                                className=""
                            >
                                Book Now
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
