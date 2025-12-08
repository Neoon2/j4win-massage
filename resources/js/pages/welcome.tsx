import {
    BookingSheet,
    Footer,
    Hero,
    Navbar,
    Services,
    Testimonials,
} from '@/components/landing';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Welcome() {
    const [bookingOpen, setBookingOpen] = useState(false);

    const handleBookingClick = () => {
        setBookingOpen(true);
    };

    return (
        <>
            <Head title="J4Win Massage - Premium Mobile Spa Services">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700|lusitana:400,700"
                    rel="stylesheet"
                />
                <meta
                    name="description"
                    content="Experience premium mobile spa services in the comfort of your home. Our skilled therapists bring relaxation and rejuvenation directly to you."
                />
            </Head>

            <div className="min-h-screen bg-white">
                <Navbar onBookingClick={handleBookingClick} />
                <Hero onBookingClick={handleBookingClick} />
                <Services onBookingClick={handleBookingClick} />
                <Testimonials />
                <Footer />
            </div>

            <BookingSheet open={bookingOpen} onOpenChange={setBookingOpen} />
        </>
    );
}
