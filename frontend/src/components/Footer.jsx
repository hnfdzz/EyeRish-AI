import SplitWords from './SplitWords';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-teal-900/10 py-8 px-6 text-center">
      <SplitWords
        as="p"
        text="RoboFlow — President University"
        stagger={0.06}
        className="font-serif-editorial text-lg text-[#0f2924]"
      />
      <SplitWords
        as="p"
        text="Academic Artificial Intelligence Prototype for Educational Demonstration Only. Not a medical diagnosis or replacement for professional eye care."
        stagger={0.015}
        className="mt-1 text-xs text-teal-900/60 max-w-xl mx-auto"
      />
    </footer>
  );
}