export interface Author {
  name: string;
  href?: string;
}

const davide: Author = { name: "Davide Carnemolla" };
const mario: Author = { name: "Mario Di Raimondo", href: "https://diraimondo.dmi.unict.it/" };
const francesco: Author = { name: "Francesco Migliaro", href: "https://pur2all.github.io/" };

export interface Project {
  name: string;
  art: "lab" | "marks" | "graph" | "editor" | "mail";
  body: string;
  authors: Author[];
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: "ExamBox",
    art: "lab",
    body: "ExamBox is a software project designed to support laboratory exams at the Department of Mathematics and Computer Science of the University of Catania. It enables instructors to generate minimal GNU/Linux images with all the tools required for an exam and deploy them across departmental laboratories in a diskless environment using iPXE. The generated images include security mechanisms that help prevent student collaboration and access to unauthorized materials during examinations.",
    authors: [davide, mario],
  },
  {
    name: "DropTheMark",
    art: "marks",
    body: "DropTheMark is a web application for publishing exam results while preserving student privacy. It is currently used at the Department of Mathematics and Computer Science of the University of Catania.",
    authors: [davide, mario],
    links: [{ label: "Website", href: "https://dropthemark.unict.it" }],
  },
  {
    name: "ImpliCrypt",
    art: "graph",
    body: "ImpliCrypt is an interactive reference for proven implications between cryptographic primitives and hardness assumptions, and for the separations that rule some out. Each result links to the paper that proves it and points to the theorem, section or page where the proof appears.",
    authors: [davide, francesco],
    links: [
      { label: "Website", href: "https://implicrypt.github.io" },
      { label: "GitHub Repository", href: "https://github.com/ImpliCrypt/implicrypt.github.io" },
    ],
  },
  {
    name: "TeXoria",
    art: "editor",
    body: "TeXoria is a fast, native LaTeX editor for macOS, Windows and Linux, written in Rust. The PDF preview updates as you type, and SyncTeX links each point in the source to the matching spot in the PDF, and back. It also includes smart completion, spell checking, Git integration and offline work on Overleaf projects.",
    authors: [davide],
    links: [
      { label: "Website", href: "https://herbrant.github.io/TeXoria/" },
      { label: "GitHub Repository", href: "https://github.com/Herbrant/TeXoria" },
    ],
  },
  {
    name: "PostTheDoc",
    art: "mail",
    body: "PostTheDoc is a free service that sends email notifications about new academic job calls in Italian universities and research institutes. Subscribers choose the positions, fields and locations they are interested in. Every morning it checks the calls published on the Ministry of University and Research portal, and it sends a single digest only when something matches.",
    authors: [davide],
    links: [
      { label: "Website", href: "https://postthedoc.it" },
      { label: "GitHub Repository", href: "https://github.com/Herbrant/PostTheDoc" },
    ],
  },
];
