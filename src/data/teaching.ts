export interface TeachingItem {
  title: string;
  note?: string;
  place: string;
  year: number;
  links: { label: string; href: string }[];
}

export const teaching: { title: string; items: TeachingItem[] }[] = [
  {
    title: "Teaching Assistant",
    items: [
      {
        title: "Programming 1",
        place: "University of Catania",
        year: 2024,
        links: [{ label: "GitHub Repository", href: "https://github.com/Herbrant/Tutorato-Programmazione-1-2024" }],
      },
      {
        title: "Operating Systems",
        place: "University of Catania",
        year: 2023,
        links: [
          { label: "Tutorial Shell", href: "/teaching/tutorial_shell.pdf" },
          { label: "GitHub Repository", href: "https://github.com/Herbrant/Tutorato-Sistemi-Operativi-2023" },
        ],
      },
      {
        title: "Operating Systems",
        place: "University of Catania",
        year: 2022,
        links: [{ label: "GitHub Repository", href: "https://github.com/Herbrant/Tutorato-Sistemi-Operativi-2022" }],
      },
    ],
  },
  {
    title: "Other Activities",
    items: [
      {
        title: "RUSTico: Rust in Cryptographic Outlook",
        note: "Seminar for the <em>Cryptographic Engineering</em> Course",
        place: "University of Catania",
        year: 2025,
        links: [
          { label: "Slides", href: "/teaching/rustico.pdf" },
          { label: "Code 1", href: "https://github.com/Herbrant/pke_rust" },
          { label: "Code 2", href: "https://github.com/Herbrant/ds_rust" },
        ],
      },
    ],
  },
];
