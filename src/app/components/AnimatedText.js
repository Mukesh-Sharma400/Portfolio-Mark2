// Fades text in one character at a time. `trailingSpace` also adds a gap after
// the last word.
export const AnimatedText = ({ text, trailingSpace = false }) => {
  const words = text.split(" ");
  const chars = words.flatMap((word, wordIndex) =>
    Array.from(word, (char, charIndex) => ({
      char,
      spaced:
        charIndex === word.length - 1 &&
        (trailingSpace || wordIndex < words.length - 1),
    })),
  );

  return chars.map(({ char, spaced }, index) => (
    <span
      key={index}
      data-aos="fade-right"
      data-aos-delay={`${(index + 1) * 100}`}
      className={spaced ? "me-2" : undefined}
    >
      {char}
    </span>
  ));
};
