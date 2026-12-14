import BookButton from "./BookButton";
import { site } from "@/app/lib/siteConfig";

export default function ContactCTA() {
  return (
    <section className="wrap py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-ink p-8 text-white md:p-10">
          <h2 className="text-2xl font-bold">Contact {site.name}</h2>
          <dl className="mt-6 space-y-4">
            <div><dt className="font-bold">Clinic Address</dt><dd className="text-slate-300">{site.address.slice(1, 3).join(", ")}</dd></div>
            <div><dt className="font-bold">Phone Support</dt><dd className="text-slate-300">{site.phone}</dd></div>
            <div><dt className="font-bold">Visiting Hours</dt><dd className="text-slate-300">Sat – Thu: 10 AM – 8 PM, Friday: 3 PM – 8 PM</dd></div>
          </dl>
        </div>
        <div className="flex flex-col justify-center rounded-2xl border border-slate-200 p-8 md:p-10">
          <h3 className="text-xl font-bold text-ink">Book Your Visit Today</h3>
          <p className="mb-6 mt-2 text-slate-600">Skip the queue. Send a message on WhatsApp and we will confirm your serial.</p>
          <div><BookButton /></div>
        </div>
      </div>
    </section>
  );
}
