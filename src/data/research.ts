export interface Publication {
  title: string;
  href: string;
  authors: string;
  venue: string;
  year: number;
}

/** Each section holds one or more groups; groups are separated by a rule on the page. */
export const research: { title: string; groups: Publication[][] }[] = [
  {
    title: "Published",
    groups: [
      [
        {
          title: "Implementation and Performance Analysis of Homomorphic Signature Schemes",
          href: "https://eprint.iacr.org/2024/655",
          authors: "Davide Carnemolla, Dario Catalano, Mario Di Raimondo and Federico Savasta",
          venue: "In Journal of Cryptographic Engineering",
          year: 2026,
        },
        {
          title: "On the (Un)biasability of Existing Verifiable Random Functions",
          href: "https://eprint.iacr.org/2025/2176",
          authors: "Davide Carnemolla, Dario Catalano, Valentina Frasca and Emanuele Giunta",
          venue: "In Financial Cryptography and Data Security 2026",
          year: 2026,
        },
        {
          title: "Anamorphic Resistant Encryption: the Good, the Bad and the Ugly",
          href: "https://eprint.iacr.org/2025/233",
          authors: "Davide Carnemolla, Dario Catalano, Emanuele Giunta and Francesco Migliaro",
          venue: "In Advances in Cryptology – CRYPTO 2025",
          year: 2025,
        },
        {
          title: "Algorithm substitution attacks on symmetric encryption: a survey",
          href: "https://lematematiche.dmi.unict.it/index.php/lematematiche/article/view/2700",
          authors: "Davide Carnemolla and Mario Di Raimondo",
          venue: "In Le Matematiche",
          year: 2024,
        },
      ],
      [
        {
          title: "An ecosystem to develop multi-agent systems in real-world IoT applications",
          href: "https://doi.org/10.1002/spe.70049",
          authors: "Davide Carnemolla, Fabrizio Messina, Corrado Santoro and Federico Fausto Santoro",
          venue: "In Software: Practice and Experience",
          year: 2026,
        },
        {
          title: "Architecting a privacy-aware IoT-enabled platform for bathers monitoring in beach resort: a case study",
          href: "https://ieeexplore.ieee.org/abstract/document/10795388",
          authors: "Giovanni Campo, Davide Carnemolla, Mario Di Raimondo, Corrado Santoro and Federico Fausto Santoro",
          venue: "In IEEE Conference on Pervasive and Intelligent Computing (PICom) 2024",
          year: 2024,
        },
        {
          title: "Hermes: a wireless communication interface for edge computing",
          href: "https://ceur-ws.org/Vol-3735/paper_03.pdf",
          authors: "Davide Carnemolla, Fabrizio Messina, Corrado Santoro and Federico Fausto Santoro",
          venue: "In WOA 2024, ser. CEUR Workshop Proceedings",
          year: 2024,
        },
      ],
    ],
  },
  {
    title: "Preprints",
    groups: [
      [
        {
          title: "GhostFaceMPC: Privacy-Preserving Face Recognition with Multi-Party Computation",
          href: "https://eprint.iacr.org/2026/2499",
          authors: "Davide Carnemolla, Dario Catalano, Mario Di Raimondo",
          venue: "In Cryptology ePrint Archive",
          year: 2026,
        },
      ],
    ],
  },
];
