export type ItemType =
  | { kind: "photo"; date: string; title: string; caption: string; src: string }
  | {
      kind: "video";
      date: string;
      title: string;
      caption: string;
      src: string;
      poster?: string;
    }
  | { kind: "audio"; date: string; title: string; caption: string; src: string }
  | {
      kind: "quote";
      date: string;
      title: string;
      text: string;
      author: string;
    };

export const items: ItemType[] = [
  {
    kind: "photo",
    date: "June 14, 2025",
    title: "Campfire stories",
    caption:
      "The night the marshmallows kept disappearing and no one would admit it.",
    src: "/assets/Image1.jpg",
  },
  {
    kind: "quote",
    date: "August 03, 2025",
    title: "Something you said",
    text: "We're not making memories. We're stealing them from the future and keeping them safe.",
    author: "— You, at 2am",
  },
  {
    kind: "photo",
    date: "September 27, 2025",
    title: "Polaroid by the sea",
    caption: "You held up the sun like it was a souvenir.",
    src: "/assets/Image2.jpg",
  },
  {
    kind: "audio",
    date: "November 11, 2025",
    title: "Voice note",
    caption: "30 seconds of laughter, recorded by accident.",
    src: "https://cdn.pixabay.com/audio/2022/03/15/audio_8cb749cf6c.mp3",
  },
  {
    kind: "video",
    date: "December 24, 2025",
    title: "Snow, finally",
    caption: "First flakes of the year. We ran outside without coats.",
    src: "https://youtu.be/StYkb5kbM3o?si=otUDkr0Mt6xCI8WU",
  },
  {
    kind: "photo",
    date: "February 09, 2025",
    title: "The long table",
    caption: "Candles burned down to nothing. Nobody noticed.",
    src: "/assets/Image3.jpg",
  },
  {
    kind: "quote",
    date: "Today",
    title: "Still here",
    text: "Some moments don't end. They just learn how to wait quietly until you come back.",
    author: "— a memory",
  },
];
