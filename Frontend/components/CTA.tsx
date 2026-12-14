import BookButton from "./BookButton";
import { site } from "@/app/lib/siteConfig";

export default function CTA() {
  return (
    <section className="bg-ink py-14 text-center text-white">
      <div className="wrap max-w-xl">
        <h2 className="text-2xl font-bold md:text-3xl">Ready for a Healthier Smile?</h2>
        <p className="mt-3 text-slate-300">Schedule your consultation with {site.doctor} today.</p>
        <div className="mt-6"><BookButton label="Book an Appointment" /></div>
      </div>
    </section>
  );
}
