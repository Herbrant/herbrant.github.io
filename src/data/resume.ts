export const cv = "/resume/Davide_Carnemolla_CV.pdf";

export interface Role {
  role: string;
  topic?: string;
  dates: string;
  location: string;
}

export const experience: { company: string; href: string; roles: Role[] }[] = [
  {
    company: "University of Catania",
    href: "https://unict.it",
    roles: [
      { role: "Temporary Research Fellow", topic: "Multi-Agent Systems and IoT", dates: "2024", location: "Catania, Italy" },
      { role: "Senior Teaching Assistant", topic: "Programming 1", dates: "2024", location: "Catania, Italy" },
      { role: "Junior Teaching Assistant", topic: "Operating Systems", dates: "2023", location: "Catania, Italy" },
      {
        role: "Junior Teaching Assistant",
        topic: "Operating Systems, Internet Security, Distributed Systems and Informatics 2",
        dates: "2023",
        location: "Catania, Italy",
      },
    ],
  },
  {
    company: "Aucta Cognitio/Verge Technologies",
    href: "https://www.sendata.io",
    roles: [{ role: "Software Developer", dates: "2022", location: "Full Remote" }],
  },
  {
    company: "Istituto Polivalente Valdisavoia",
    href: "https://www.valdisavoia.it",
    roles: [{ role: "High School Teacher", topic: "Systems and Networks", dates: "2021", location: "Catania, Italy" }],
  },
  {
    company: "Fiverr",
    href: "https://fiverr.com",
    roles: [{ role: "Freelance Developer", dates: "2018 - 2021", location: "Full Remote" }],
  },
];

export const education = [
  { degree: "PhD in Computer Science", field: "Cryptography", date: "Present", university: "University of Catania", href: "https://unict.it" },
  { degree: "MSc in Computer Science", field: "Security", date: "2023", university: "University of Catania", href: "https://unict.it" },
  { degree: "BSc in Computer Science", date: "2021", university: "University of Catania", href: "https://unict.it" },
];
