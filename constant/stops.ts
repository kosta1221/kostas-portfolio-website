// Marker coordinates use the same 1000 × 600 viewBox as the dotted path.
export const stops = [
  {
    title: "Heraclitus",
    x: 103, y: 338,
    summary: "You step into a river twice. You recognize the banks, but the water you touched has already flowed downstream. What makes it the same river?",
    question: "If the river freezes, is it still the same river?",
    answers: [
      ["Yes, it’s the same river", "Suppose the ice never melts. Does your answer depend on the possibility of it flowing again?"],
      ["No, the flow is gone", "A photograph shows no movement. What tells you it’s a picture of a river?"],
    ],
    episode: "ionian-pre-socratic-philosophy-9r2x8",
  },
  {
    title: "Parmenides",
    x: 408, y: 227,
    summary: "Parmenides argues that what exists can’t come from nothing. Follow his reasoning far enough and change itself becomes impossible.",
    question: "A boat sails past. What do you doubt first?",
    answers: [
      ["The argument", "Where does the reasoning go wrong? Could the boat move without anything new coming into existence?"],
      ["My senses", "What could you see or hear that would convince you to reconsider the argument?"],
    ],
    episode: "episode-2-italian-pre-socratic-philosophy-hb237",
  },
  {
    title: "Plato",
    x: 888, y: 243,
    summary: "A melody and a painting can both be beautiful. Plato asks what they share, and whether beauty itself can outlast any particular example.",
    question: "If every beautiful thing vanished, would beauty still exist?",
    answers: [
      ["Yes, it exists on its own", "How could someone learn what beauty is without ever encountering a beautiful thing?"],
      ["No, it needs examples", "Could a landscape be beautiful before anyone had ever seen it?"],
    ],
    episode: "plato-jl6ng",
  },
] as const;
