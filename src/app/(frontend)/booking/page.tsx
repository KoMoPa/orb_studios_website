import type { Metadata } from 'next'
import { BookingCalendarComponent } from '@/components/BookingCalendar/BookingCalendarComponent'

export const metadata: Metadata = {
  title: 'Book a Session',
  description: 'Book your studio session at Orb Studios. Choose your preferred date and time, and get instant confirmation.',
}

export default function BookingPage() {
  return (
    <>
      <div className="container pt-24 pb-8">
        <div className="prose prose-invert max-w-none mx-14">
          <h1 className="mb-4">Book Your Session</h1>
          <p className="text-lg text-gray-400">
            Select your preferred date and time below (Minimum 2 Hour Booking). Times blocked on our calendar will automatically be unavailable, and your booking will instantly create an event on our calendar and email you the details of your booking along with an invoice (all payments e-transfer to orbmusicstudios@gmail.com).
          </p>
        </div>
      </div>

      <div className="container pb-24">
        <div className="mx-6 lg:mx-12 bg-yellow-900/20 border border-yellow-800 text-yellow-300 px-4 py-3 rounded-lg">
          <strong>Cancellation policy:</strong> We offer refunds on cancellations made at least 48 hours before your session.
        </div>

        <BookingCalendarComponent />

        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-2">Studio Availability</h2>
          <p className="text-sm text-gray-400 mb-6">
            Check open times before you book.
          </p>
          <div className="w-full overflow-x-auto rounded-lg border border-gray-700">
            <iframe
              src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FToronto&showPrint=0&showTabs=0&showCalendars=0&showTz=0&title=Orb%20Studios%20Calendar&src=b3JibXVzaWNzdHVkaW9zQGdtYWlsLmNvbQ&color=%23ff2968"
              style={{ border: 0 }}
              width="100%"
              height="600"
              title="Orb Studios Calendar"
            />
          </div>
        </div>
      </div>
    </>
  )
}
