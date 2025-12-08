import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { ArrowRight, Calendar, MapPin, Sparkles } from 'lucide-react';

interface BookingSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function BookingSheet({ open, onOpenChange }: BookingSheetProps) {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className="w-full sm:max-w-lg overflow-y-auto"
            >
                <SheetHeader className="text-left">
                    <div className="flex items-center gap-2 text-[#f5a589]">
                        <Sparkles className="h-5 w-5" />
                        <span className="text-sm font-medium">Quick Booking</span>
                    </div>
                    <SheetTitle className="text-2xl text-[#1e293b]">
                        Book Your Appointment
                    </SheetTitle>
                    <SheetDescription className="text-[#1e293b]/60">
                        Select your preferred service and schedule a session with our
                        skilled therapists.
                    </SheetDescription>
                </SheetHeader>

                <div className="mt-8 space-y-6">
                    {/* Location Selection */}
                    <div className="rounded-xl bg-[#fdf2ef]/50 p-4">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5a589]/20">
                                <MapPin className="h-5 w-5 text-[#f5a589]" />
                            </div>
                            <div>
                                <h3 className="font-medium text-[#1e293b]">
                                    Select Location
                                </h3>
                                <p className="text-sm text-[#1e293b]/60">
                                    Choose your service area
                                </p>
                            </div>
                        </div>
                        <select className="w-full rounded-lg border border-[#fdf2ef] bg-white px-4 py-3 text-[#1e293b] focus:border-[#f5a589] focus:outline-none focus:ring-1 focus:ring-[#f5a589]">
                            <option value="">Select your area...</option>
                            <option value="makati">Makati City</option>
                            <option value="bgc">BGC, Taguig</option>
                            <option value="quezon">Quezon City</option>
                            <option value="manila">Manila</option>
                            <option value="pasig">Pasig City</option>
                        </select>
                    </div>

                    {/* Popular Services */}
                    <div>
                        <h3 className="mb-3 font-medium text-[#1e293b]">
                            Popular Services
                        </h3>
                        <div className="grid gap-3">
                            {[
                                {
                                    name: 'Swedish Massage',
                                    duration: '60 min',
                                    price: '₱1,500',
                                },
                                {
                                    name: 'Deep Tissue Massage',
                                    duration: '90 min',
                                    price: '₱2,200',
                                },
                                {
                                    name: 'Hot Stone Therapy',
                                    duration: '75 min',
                                    price: '₱2,000',
                                },
                            ].map((service) => (
                                <button
                                    key={service.name}
                                    className="flex items-center justify-between rounded-xl border border-[#fdf2ef] bg-white p-4 text-left transition-all hover:border-[#f5a589] hover:shadow-sm"
                                >
                                    <div>
                                        <p className="font-medium text-[#1e293b]">
                                            {service.name}
                                        </p>
                                        <p className="text-sm text-[#1e293b]/60">
                                            {service.duration}
                                        </p>
                                    </div>
                                    <span className="font-semibold text-[#f5a589]">
                                        {service.price}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Date Selection */}
                    <div>
                        <h3 className="mb-3 font-medium text-[#1e293b]">
                            Available Dates
                        </h3>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {['Today', 'Tomorrow', 'Wed', 'Thu', 'Fri'].map(
                                (day, index) => (
                                    <button
                                        key={day}
                                        className={`flex shrink-0 flex-col items-center rounded-xl border px-4 py-3 transition-all ${
                                            index === 0
                                                ? 'border-[#f5a589] bg-[#f5a589]/10 text-[#f5a589]'
                                                : 'border-[#fdf2ef] bg-white text-[#1e293b] hover:border-[#f5a589]'
                                        }`}
                                    >
                                        <span className="text-xs font-medium">{day}</span>
                                        <span className="text-lg font-bold">
                                            {new Date(
                                                Date.now() + index * 24 * 60 * 60 * 1000
                                            ).getDate()}
                                        </span>
                                    </button>
                                )
                            )}
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="space-y-3 pt-4">
                        <Button
                            className="w-full bg-[#f5a589] hover:bg-[#f5a589]/90"
                            size="lg"
                            asChild
                        >
                            <a href="/booking">
                                <Calendar className="mr-2 h-5 w-5" />
                                Continue to Full Booking
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </a>
                        </Button>
                        <p className="text-center text-xs text-[#1e293b]/50">
                            Or call us at{' '}
                            <a
                                href="tel:+639123456789"
                                className="font-medium text-[#f5a589]"
                            >
                                +63 912 345 6789
                            </a>
                        </p>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
