// src/data/publications.ts
//
// Single source of truth: src/data/publications.json (synced from Notion by
// .github/workflows/notion-sync.yml). The hardcoded `publicationsHardcoded`
// array below is kept as a safety fallback: if publications.json is empty
// (e.g. before the first sync runs, or if the sync fails), the page still
// renders the canonical list.

import publicationsFromNotion from "./publications.json";

export interface Publication {
  // Basic Information
  title: string;
  shortTitle: string; // For display purposes
  authors: string[];
  year: number;
  month?: string;
  
  // Publication Details
  venue: string;
  venueShort: string; // Abbreviated venue name
  type: "conference" | "journal" | "preprint" | "workshop" | "poster" | "techreport";
  status: "published" | "accepted" | "under-review" | "preprint";
  
  // Identifiers & Links
  doi?: string;
  arxivId?: string;
  url: string;
  pdfUrl?: string;
  slidesUrl?: string; // Presentation slides (e.g. conference talk deck)
  posterUrl?: string; // Conference poster PDF
  codeUrl?: string;
  dataUrl?: string;
  
  // Publication Versions - prioritize print over preprint for display
  printPublication?: {
    venue: string;
    year: number;
    month?: string;
    doi?: string;
    url?: string;
    pdfUrl?: string;
    pages?: string;
    volume?: string;
    number?: string;
  };
  preprintPublication?: {
    venue: string;
    arxivId?: string;
    doi?: string;
    url?: string;
    pdfUrl?: string;
  };
  
  // Citation Information
  volume?: string;
  number?: string;
  pages?: string;
  publisher?: string;
  
  // Additional Metadata
  abstract: string;
  keywords: string[];
  bibtexKey: string;
  
  // Research Project Tags - Connect to research.ts projects
  researchTags: string[]; // Maps to ResearchProject.id values
  primaryProject?: string; // Main project this publication belongs to
  
  // Display Options
  featured?: boolean;
  award?: string;
  note?: string; // Optional free-form note shown under the venue line; supports inline HTML
}

// Adapter: convert Notion-shaped JSON entries → Publication interface.
function adaptNotionPublication(p: any): Publication {
  return {
    title: p.title ?? "",
    shortTitle: p.shortTitle ?? p.title ?? "",
    authors: p.authors ?? [],
    year: p.year ?? 0,
    month: p.month,
    venue: p.venue ?? "",
    venueShort: p.venueShort ?? p.venue ?? "",
    type: (p.type ?? "preprint") as Publication["type"],
    status: (p.status ?? "preprint") as Publication["status"],
    doi: p.doi,
    arxivId: p.arxivId,
    url: p.url ?? "",
    pdfUrl: p.pdfUrl,
    slidesUrl: p.slidesUrl,
    posterUrl: p.posterUrl,
    codeUrl: p.codeUrl,
    dataUrl: undefined,
    printPublication: p.printPublication,
    preprintPublication: p.preprintPublication,
    volume: p.volume,
    number: p.number,
    pages: p.pages,
    publisher: p.publisher,
    abstract: p.abstract ?? "",
    keywords: p.keywords ?? p.topics ?? [],
    bibtexKey: p.bibtexKey ?? "",
    researchTags: p.researchTags ?? [],
    primaryProject: p.primaryProject,
    featured: p.featured ?? true,
    award: p.award,
    note: p.note,
  };
}

const publicationsFromJson: Publication[] = (publicationsFromNotion as any[]).map(
  adaptNotionPublication,
);

// Hardcoded fallback list — used when publications.json is empty.
const publicationsHardcoded: Publication[] = [
  {
    title: "Microbenchmarking NVIDIA's Blackwell Architecture: An in-depth Architectural Analysis",
    shortTitle: "Blackwell B200 Microbenchmarking",
    authors: ["Aaron Jarmusch", "Sunita Chandrasekaran"],
    year: 2026,
    month: "May",
    venue: "IEEE International Parallel and Distributed Processing Symposium (IPDPS 2026)",
    venueShort: "IPDPS 2026",
    type: "conference",
    status: "accepted",
    doi: "10.48550/arXiv.2512.02189",
    arxivId: "2512.02189",
    url: "https://arxiv.org/abs/2512.02189",
    pdfUrl: "https://arxiv.org/pdf/2512.02189",
    slidesUrl: "/slides/blackwell-ipdps-2026.pdf",
    // Accepted & presented at IPDPS 2026 (New Orleans, May 25-29, 2026). The IEEE Xplore
    // proceedings are not published yet — once they are, fill in doi/url/pages on
    // printPublication below; until then the page falls back to the arXiv preprint links.
    printPublication: {
      venue: "IEEE International Parallel and Distributed Processing Symposium (IPDPS 2026)",
      year: 2026,
      month: "May"
    },
    preprintPublication: {
      venue: "arXiv preprint",
      arxivId: "2512.02189",
      doi: "10.48550/arXiv.2512.02189",
      url: "https://arxiv.org/abs/2512.02189",
      pdfUrl: "https://arxiv.org/pdf/2512.02189"
    },
    abstract: "NVIDIA Blackwell (B200) introduces significant architectural advances, including fifth-generation tensor cores, tensor memory (TMEM), a decompression engine (DE), and a dual-chip design; however, systematic methodologies for quantifying these improvements lag behind hardware development cycles. We contribute an open-source microbenchmark suite that provides practical insights into optimizing workloads to fully utilize the rich feature sets of modern GPU architectures, enabling application developers to make informed architectural decisions and guiding future GPU design.",
    keywords: ["GPU Architecture", "NVIDIA Blackwell", "B200", "Microbenchmarks", "Tensor Cores", "Performance Analysis"],
    bibtexKey: "jarmusch2026blackwellb200",
    researchTags: ["gpu-architecture", "performance-analysis"],
    primaryProject: "gpu-architecture",
    featured: true
  },
  {
    title: "Execution-Centric Characterization of FP8 Matrix Cores, Asynchronous Execution, and Structured Sparsity on AMD MI300A",
    shortTitle: "MI300A FP8 & Structured Sparsity",
    authors: ["Aaron Jarmusch", "Connor Vitz", "Sunita Chandrasekaran"],
    year: 2026,
    month: "February",
    venue: "arXiv preprint",
    venueShort: "arXiv",
    type: "preprint",
    status: "preprint",
    doi: "10.48550/arXiv.2602.10262",
    arxivId: "2602.10262",
    url: "https://doi.org/10.48550/arXiv.2602.10262",
    pdfUrl: "https://arxiv.org/pdf/2602.10262",
    preprintPublication: {
      venue: "arXiv preprint",
      arxivId: "2602.10262",
      doi: "10.48550/arXiv.2602.10262",
      url: "https://doi.org/10.48550/arXiv.2602.10262",
      pdfUrl: "https://arxiv.org/pdf/2602.10262"
    },
    abstract: "The AMD MI300A APU integrates CDNA3 GPUs with high-bandwidth memory and advanced accelerator features: FP8 matrix cores, asynchronous compute engines (ACE), and 2:4 structured sparsity. These capabilities are increasingly relied upon by modern HPC and HPC-AI workloads, yet their execution characteristics and system-level implications remain insufficiently understood. In this paper, we present an execution-centric characterization of FP8 matrix execution, ACE concurrency, and structured sparsity on MI300A using targeted microbenchmarks. We quantify occupancy thresholds, fairness, throughput trade-offs under concurrent execution, and context-dependent sparsity benefits. We evaluate representative case studies - transformer-style, concurrent, and mixed-precision kernels - to show how these effects translate into application-level performance and predictability. Our results provide practical guidance for occupancy-aware scheduling, concurrency decisions, and sparsity enablement on MI300A-class unified nodes.",
    keywords: ["AMD MI300A", "FP8", "Structured Sparsity", "Microbenchmarks", "GPU Computing", "HPC"],
    bibtexKey: "jarmusch2026mi300a-fp8",
    researchTags: ["gpu-validation-framework", "s4pst"],
    primaryProject: "gpu-validation-framework",
    featured: true
  },
  {
    title: "Dissecting the NVIDIA RTX Blackwell Architecture with Microbenchmarks",
    shortTitle: "RTX Blackwell Architecture Analysis",
    authors: ["Aaron Jarmusch", "Nathan Graddon", "Sunita Chandrasekaran"],
    year: 2025,
    month: "December",
    venue: "2025 IEEE 32nd International Conference on High Performance Computing, Data and Analytics Workshop (HiPCW)",
    venueShort: "HiPCW 2025",
    type: "poster",
    status: "published",
    doi: "10.1109/HiPCW66559.2025.00109",
    arxivId: "2507.10789",
    url: "https://ieeexplore.ieee.org/document/11459272",
    pdfUrl: "https://arxiv.org/pdf/2507.10789",
    posterUrl: "/posters/hipc-2025-rtx-blackwell.pdf",
    pages: "309-310",
    publisher: "IEEE",
    note: 'Poster published at the HiPC 2025 Workshops (HiPCW); the full paper is available as a preprint on <a class="cactus-link" href="https://arxiv.org/abs/2507.10789" target="_blank" rel="noopener noreferrer">arXiv</a>.',
    // Archival publication is the 2-page HiPCW 2025 poster (IEEE Xplore doc 11459272).
    // The full paper was not accepted as an archival paper and lives as a preprint on arXiv.
    printPublication: {
      venue: "2025 IEEE 32nd International Conference on High Performance Computing, Data and Analytics Workshop (HiPCW)",
      year: 2025,
      month: "December",
      doi: "10.1109/HiPCW66559.2025.00109",
      url: "https://ieeexplore.ieee.org/document/11459272",
      pages: "309-310"
    },
    preprintPublication: {
      venue: "arXiv preprint (full paper)",
      arxivId: "2507.10789",
      doi: "10.48550/arXiv.2507.10789",
      url: "https://arxiv.org/abs/2507.10789",
      pdfUrl: "https://arxiv.org/pdf/2507.10789"
    },
    abstract: "This paper presents a microarchitectural analysis of the modern NVIDIA Blackwell architecture by studying GPU performance features with thought through microbenchmarks. We unveil key subsystems, including the memory hierarchy, SM execution pipelines, and the SM sub-core units, including the 5th generation tensor cores supporting FP4 and FP6 precisions. We compare the Blackwell architecture with the previous Hopper architecture using the GeForce RTX 5080 and H100 PCIe, respectively, presenting both generational improvements and performance regressions.",
    keywords: ["GPU Architecture", "NVIDIA Blackwell", "Microbenchmarks", "Performance Analysis", "Tensor Cores", "GPU Computing"],
    bibtexKey: "jarmusch2025blackwell",
    researchTags: ["gpu-architecture", "performance-analysis"],
    primaryProject: "gpu-architecture",
    featured: true
  },
  {
    title: "CI/CD Efforts for Validation, Verification and Benchmarking OpenMP Implementations",
    shortTitle: "OpenMP Offloading CI/CD",
    authors: ["Aaron Jarmusch", "Felipe Cabarcas", "Swaroop Pophale", "Andrew Kallai", "Johannes Doerfert", "Luke Peyralans", "Sunita Chandrasekaran"],
    year: 2024,
    month: "September",
    venue: "Advancing OpenMP for Future Accelerators: 20th International Workshop on OpenMP, IWOMP 2024",
    venueShort: "IWOMP 2024",
    type: "conference",
    status: "published",
    doi: "10.1007/978-3-031-72567-8_8",
    url: "https://dl.acm.org/doi/10.1007/978-3-031-72567-8_8",
    pages: "111-125",
    publisher: "Springer-Verlag",
    printPublication: {
      venue: "Advancing OpenMP for Future Accelerators: 20th International Workshop on OpenMP, IWOMP 2024",
      year: 2024,
      month: "September",
      doi: "10.1007/978-3-031-72567-8_8",
      url: "https://dl.acm.org/doi/10.1007/978-3-031-72567-8_8",
      pages: "111-125"
    },
    preprintPublication: {
      venue: "arXiv preprint",
      arxivId: "2408.11777",
      doi: "10.48550/arXiv.2408.11777",
      url: "https://doi.org/10.48550/arXiv.2408.11777",
      pdfUrl: "https://arxiv.org/pdf/2408.11777"
    },
    abstract: "This paper presents comprehensive CI/CD efforts for validation, verification, and benchmarking of OpenMP implementations, focusing on GPU offloading capabilities across diverse hardware architectures including NVIDIA H100, GH200, and AMD MI300A systems.",
    keywords: ["OpenMP", "CI/CD", "GPU Computing", "Validation", "Benchmarking", "HPC"],
    bibtexKey: "jarmusch2024openmp-cicd",
    researchTags: ["s4pst", "openmp-cicd", "gpu-validation-framework"],
    primaryProject: "s4pst",
    featured: true
  },
  {
    title: "Exploring LLM-as-a-Judge for Validation and Verification Testsuites",
    shortTitle: "LLM4VV Judge",
    authors: ["Zachariah Sollenberger", "Jay Patel", "Christian Munley", "Aaron Jarmusch", "Sunita Chandrasekaran"],
    year: 2024,
    month: "November",
    venue: "SC24-W: Workshops of the International Conference for High Performance Computing, Networking, Storage and Analysis",
    venueShort: "SC24-W",
    type: "workshop",
    status: "published",
    doi: "10.1109/SCW63240.2024.00238",
    url: "https://www.computer.org/csdl/proceedings-article/sc-workshops/2024/555400b885/23l2Cr4vgKQ",
    pages: "1885-1893",
    publisher: "IEEE Computer Society",
    printPublication: {
      venue: "SC24-W: Workshops of the International Conference for High Performance Computing, Networking, Storage and Analysis",
      year: 2024,
      month: "November",
      doi: "10.1109/SCW63240.2024.00238",
      url: "https://www.computer.org/csdl/proceedings-article/sc-workshops/2024/555400b885/23l2Cr4vgKQ",
      pages: "1885-1893"
    },
    preprintPublication: {
      venue: "arXiv preprint",
      arxivId: "2408.11729",
      doi: "10.48550/arXiv.2408.11729",
      url: "https://doi.org/10.48550/arXiv.2408.11729",
      pdfUrl: "https://arxiv.org/pdf/2408.11729"
    },
    abstract: "We explore the application of Large Language Models as automated judges for validation and verification testsuites in compiler development, demonstrating novel approaches to improve testing efficiency and coverage in HPC software systems.",
    keywords: ["LLM", "Compiler Validation", "Automated Testing", "AI", "Software Verification"],
    bibtexKey: "sollenberger2024llm-judge",
    researchTags: ["llm4vv", "openacc-vv"],
    primaryProject: "llm4vv",
    featured: true
  },
  {
    title: "LLM4VV: Developing LLM-Driven Testsuite for Compiler Validation",
    shortTitle: "LLM4VV",
    authors: ["Christian Munley", "Aaron Jarmusch", "Sunita Chandrasekaran"],
    year: 2024,
    month: "November",
    venue: "Future Generation Computer Systems",
    venueShort: "FGCS",
    type: "journal",
    status: "published",
    doi: "10.1016/j.future.2024.05.034",
    url: "https://www.sciencedirect.com/science/article/abs/pii/S0167739X24002449",
    volume: "160",
    pages: "1-13",
    publisher: "Elsevier",
    printPublication: {
      venue: "Future Generation Computer Systems",
      year: 2024,
      month: "November",
      doi: "10.1016/j.future.2024.05.034",
      url: "https://www.sciencedirect.com/science/article/abs/pii/S0167739X24002449",
      pages: "1-13",
      volume: "160"
    },
    preprintPublication: {
      venue: "arXiv preprint",
      arxivId: "2310.04963",
      doi: "10.48550/arXiv.2310.04963",
      url: "https://doi.org/10.48550/arXiv.2310.04963",
      pdfUrl: "https://arxiv.org/pdf/2310.04963"
    },
    abstract: "This work introduces LLM4VV, a novel framework that leverages Large Language Models for automated test generation in compiler validation workflows, addressing the growing complexity of modern HPC compiler ecosystems.",
    keywords: ["LLM", "Compiler Testing", "Automated Test Generation", "Validation", "HPC"],
    bibtexKey: "munley2024llm4vv",
    researchTags: ["llm4vv"],
    primaryProject: "llm4vv",
    featured: true
  },
  {
    title: "Analysis of Validating and Verifying OpenACC Compilers 3.0 and Above",
    shortTitle: "OpenACC V&V",
    authors: ["Aaron Jarmusch", "Aaron Liu", "Christian Munley", "Daniel Horta", "Vaidhyanathan Ravichandran", "Joel Denny", "Kyle Friedline", "Sunita Chandrasekaran"],
    year: 2022,
    month: "November",
    venue: "2022 Workshop on Accelerator Programming Using Directives (WACCPD)",
    venueShort: "WACCPD 2022",
    type: "workshop",
    status: "published",
    doi: "10.1109/WACCPD56842.2022.00006",
    url: "https://ieeexplore.ieee.org/document/10029456",
    pages: "1-10",
    publisher: "IEEE",
    printPublication: {
      venue: "2022 Workshop on Accelerator Programming Using Directives (WACCPD)",
      year: 2022,
      month: "November",
      doi: "10.1109/WACCPD56842.2022.00006",
      url: "https://ieeexplore.ieee.org/document/10029456",
      pages: "1-10"
    },
    preprintPublication: {
      venue: "arXiv preprint",
      arxivId: "2208.13071",
      doi: "10.48550/arXiv.2208.13071",
      url: "https://doi.org/10.48550/arXiv.2208.13071",
      pdfUrl: "https://arxiv.org/abs/2208.13071"
    },
    abstract: "We present a comprehensive analysis of validation and verification methodologies for OpenACC compilers version 3.0 and above, providing essential frameworks for ensuring compiler compliance across diverse GPU architectures.",
    keywords: ["OpenACC", "Compiler Validation", "GPU Computing", "Parallel Programming", "Verification"],
    bibtexKey: "jarmusch2022openacc-vv",
    researchTags: ["openacc-vv"],
    primaryProject: "openacc-vv",
    featured: true
  }
];

// Canonical export — Notion data when present, hardcoded fallback otherwise.
export const publicationsTech: Publication[] =
  publicationsFromJson.length > 0 ? publicationsFromJson : publicationsHardcoded;

// Legacy export for backward compatibility
export const publicationsLegacy: { desc: string; href: string; title: string }[] =
  publicationsTech.map(pub => ({
    desc: pub.title,
    href: pub.url,
    title: pub.shortTitle
  }));

// Helper functions for citation formatting
export function formatAuthors(authors: string[]): string {
  if (authors.length === 1) return authors[0];
  if (authors.length === 2) return `${authors[0]} and ${authors[1]}`;
  return `${authors.slice(0, -1).join(', ')}, and ${authors[authors.length - 1]}`;
}

export function formatCitation(pub: Publication): string {
  const authors = formatAuthors(pub.authors);
  const year = pub.year;
  const title = pub.title;
  const venue = pub.venue;
  
  if (pub.type === "preprint") {
    return `${authors}. ${year}. ${title}. ${venue}. ${pub.doi ? `doi: ${pub.doi}` : ''}`;
  }
  
  return `${authors}. ${year}. ${title}. In ${venue}${pub.pages ? `, pages ${pub.pages}` : ''}.`;
}

export function generateBibtex(pub: Publication): string {
  const type = pub.type === "preprint" ? "misc" : 
               pub.type === "conference" ? "inproceedings" : 
               pub.type === "journal" ? "article" : "misc";
  
  let bibtex = `@${type}{${pub.bibtexKey},\n`;
  bibtex += `  title={${pub.title}},\n`;
  bibtex += `  author={${pub.authors.join(' and ')}},\n`;
  bibtex += `  year={${pub.year}},\n`;
  
  if (pub.month) bibtex += `  month={${pub.month}},\n`;
  if (pub.venue) bibtex += `  ${pub.type === "journal" ? "journal" : "booktitle"}={${pub.venue}},\n`;
  if (pub.volume) bibtex += `  volume={${pub.volume}},\n`;
  if (pub.number) bibtex += `  number={${pub.number}},\n`;
  if (pub.pages) bibtex += `  pages={${pub.pages}},\n`;
  if (pub.publisher) bibtex += `  publisher={${pub.publisher}},\n`;
  if (pub.doi) bibtex += `  doi={${pub.doi}},\n`;
  if (pub.url) bibtex += `  url={${pub.url}},\n`;
  
  bibtex += '}';
  return bibtex;
}

// Helper functions for research project connections
export function getPublicationsByProject(projectId: string): Publication[] {
  return publicationsTech.filter(pub => 
    pub.researchTags.includes(projectId) || pub.primaryProject === projectId
  );
}

export function getRelatedPublications(projectIds: string[]): Publication[] {
  return publicationsTech.filter(pub => 
    pub.researchTags.some(tag => projectIds.includes(tag))
  );
}

export function getProjectsForPublication(publication: Publication): string[] {
  return publication.researchTags;
}

export function getPrimaryProjectForPublication(publication: Publication): string | undefined {
  return publication.primaryProject;
}

// Helper functions for publication display - prioritize print over preprint
export function getDisplayPublication(pub: Publication) {
  // Return print publication info if available, otherwise preprint
  if (pub.printPublication) {
    return {
      venue: pub.printPublication.venue,
      year: pub.printPublication.year || pub.year,
      month: pub.printPublication.month || pub.month,
      doi: pub.printPublication.doi,
      url: pub.printPublication.url || pub.url,
      pdfUrl: pub.printPublication.pdfUrl || pub.pdfUrl,
      pages: pub.printPublication.pages,
      type: 'published' as const
    };
  } else if (pub.preprintPublication) {
    return {
      venue: pub.preprintPublication.venue,
      year: pub.year,
      month: pub.month,
      doi: pub.preprintPublication.doi,
      url: pub.preprintPublication.url || pub.url,
      pdfUrl: pub.preprintPublication.pdfUrl || pub.pdfUrl,
      type: 'preprint' as const
    };
  } else {
    // Fallback to main publication info
    return {
      venue: pub.venue,
      year: pub.year,
      month: pub.month,
      doi: pub.doi,
      url: pub.url,
      pdfUrl: pub.pdfUrl,
      type: pub.type === 'preprint' ? 'preprint' as const : 'published' as const
    };
  }
}

export function hasPublishedVersion(pub: Publication): boolean {
  return !!pub.printPublication;
}

export function hasPreprintVersion(pub: Publication): boolean {
  return !!pub.preprintPublication;
}