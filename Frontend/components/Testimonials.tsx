const testimonials = [
  {
    name: "Mr. Rahman",
    role: "Dhaka Resident",
    feedback: "The best dental experience I've ever had in Dhaka. The staff is professional and the facility is spotless. My implant surgery was painless!",
  },
  {
    name: "Nadia Islam",
    role: "Marketing Executive",
    feedback: "Finally found a dentist who takes the time to explain everything. My teeth whitening results are amazing. Highly recommend.",
  },
  {
    name: "Afzal Hossain",
    role: "Parent",
    feedback: "They are excellent with kids! My 6-year-old was actually excited for her checkup. The pediatric care here is top-notch.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="wrap">
        <h2 className="text-3xl font-bold text-ink md:text-4xl">What Our Patients Say</h2>
        <p className="mt-3 text-slate-600">The trust of our patients is our greatest achievement.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col justify-between rounded-2xl border border-slate-200 p-7">
              <blockquote className="leading-relaxed text-slate-700">“{t.feedback}”</blockquote>
              <figcaption className="mt-6 border-t border-slate-200 pt-4">
                <p className="font-bold text-ink">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
