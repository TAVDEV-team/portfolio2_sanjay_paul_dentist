import { FaWhatsapp, FaTooth, FaRegCreditCard } from "react-icons/fa";
// import BookButton from "./BookButton";

const steps = [
  {
    icon: FaWhatsapp,
    title: "Send a WhatsApp message",
    text: "Tap the button. A booking message is already written. Add your name and preferred day, then send.",
  },
  {
    icon: FaTooth,
    title: "Visit the chamber",
    text: "We confirm your serial on WhatsApp. Come at your time, and the doctor examines your teeth first.",
  },
  {
    icon: FaRegCreditCard,
    title: "Know the cost before treatment",
    text: "Our prices are listed on every service page, so there are no surprises at the end of your visit.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="wrap">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold text-ink md:text-4xl">How Your Visit Works</h2>
          <p className="mt-3 text-slate-600">Three simple steps from message to treatment.</p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-2xl border border-slate-200 p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-mist text-brand">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-3xl font-extrabold text-slate-200" aria-hidden>
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          {/* <BookButton /> */}
        </div>
      </div>
    </section>
  );
}