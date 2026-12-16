function SkipLink({ onSkip }) {
  const handleSkip = (event) => {
    const target = document.getElementById("main-content");
    if (!target) return;

    event.preventDefault();

    if (onSkip) {
      onSkip("#main-content");
    } else {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }

    window.requestAnimationFrame(() => {
      target.focus({ preventScroll: true });
    });
  };

  return (
    <a
      href="#main-content"
      onClick={handleSkip}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:inline-flex focus:items-center focus:rounded-full focus:border focus:border-hairline-strong focus:bg-contrast focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-on-contrast focus:shadow-xl"
    >
      Skip to main content
    </a>
  );
}

export default SkipLink;
