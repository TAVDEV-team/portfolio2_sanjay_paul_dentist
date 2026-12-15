import { FaUserMd, FaXRay, FaHeart } from "react-icons/fa";

const values = [
  { icon: FaUserMd, title: "Expert Care", text: "Personalized treatment plans backed by 10+ years of experience." },
  { icon: FaXRay, title: "Advanced Technology", text: "Modern digital X-rays and diagnostic tools." },
  { icon: FaHeart, title: "Patient Comfort", text: "A stress-free environment and gentle procedures." },
];

export default function CoreValues() {
  return (
    <section className="bg-mist py-16 md:py-20">
      <div className="wrap">
        <h2 className="max-w-xl text-3xl font-bold text-ink md:text-4xl">Why Choose Us?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-transparent bg-white p-8 transition-colors hover:border-brand/30">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-brand">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}