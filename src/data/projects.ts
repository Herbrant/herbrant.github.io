export interface Project {
  name: string;
  art: "lab" | "marks" | "graph";
  body: string;
  authors: string;
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: "ExamBox",
    art: "lab",
    body: "ExamBox is a software project designed to support laboratory exams at the Department of Mathematics and Computer Science of the University of Catania. It enables instructors to generate minimal GNU/Linux images with all the tools required for an exam and deploy them across departmental laboratories in a diskless environment using iPXE. The generated images include security mechanisms that help prevent student collaboration and access to unauthorized materials during examinations.",
    authors: "Davide Carnemolla, Mario Di Raimondo",
  },
  {
    name: "DropTheMark",
    art: "marks",
    body: "DropTheMark is a web application for publishing exam results while preserving student privacy. It is currently used at the Department of Mathematics and Computer Science of the University of Catania.",
    authors: "Davide Carnemolla, Mario Di Raimondo",
    links: [{ label: "Website", href: "https://dropthemark.unict.it" }],
  },
  {
    name: "ImpliCrypt",
    art: "graph",
    body: "ImpliCrypt is an interactive reference for proven implications between cryptographic primitives and hardness assumptions, and for the separations that rule some out. Each result links to the paper that proves it and points to the theorem, section or page where the proof appears.",
    authors: "Davide Carnemolla, Francesco Migliaro",
    links: [
      { label: "Website", href: "https://implicrypt.github.io" },
      { label: "GitHub Repository", href: "https://github.com/ImpliCrypt/implicrypt.github.io" },
    ],
  },
];
