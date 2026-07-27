export interface GameDesignDoc {
  id: string;
  title: string;
  summary: string;
  content: string[];
  /** Path under /public, e.g. "/gdd/king-run.pdf". Leave unset until the PDF is added. */
  pdfUrl?: string;
}

export const gameDesignDocs: GameDesignDoc[] = [
  {
    id: "king-run",
    title: "King Run",
    summary:
      "Hybrid runner + merge mobile game — full design document covering the two-phase game loop, unit system, and progression.",
    content: [
      "Combines runner and merge mechanics in a two-phase core loop.",
      "Collection phase: players gather units while running.",
      "Merge phase: units are strategically positioned and merged before battle.",
      "Built in Unity with C#.",
    ],
    pdfUrl: "/gdd/king-run.pdf",
  },
];
