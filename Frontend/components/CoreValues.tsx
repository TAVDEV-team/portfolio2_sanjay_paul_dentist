import { FaUserMd, FaXRay, FaHeart } from "react-icons/fa";

const values = [
  { icon: FaUserMd, title: "Expert Care", text: "Personalized treatment plans backed by 10+ years experience." },
  { icon: FaXRay, title: "Advanced Technology", text: "Modern digital X-rays and diagnostic tools." },
  { icon: FaHeart, title: "Patient Comfort", text: "Stress-free environment and painless procedures." },
];

export default function CoreValues() {
  return (
    <section className="bg-mist py-16">
      <div className="wrap">
        <h2 className="text-3xl font-bold text-ink">Why Choose Us?</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl bg-white p-7">
              <Icon className="h-6 w-6 text-brand" aria-hidden />
              <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
