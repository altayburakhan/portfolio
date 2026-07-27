import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Game Design",
  description:
    "Game design documents, mechanics, balance ideas, level design, and enemy archetypes by Burakhan Altay.",
};

export default function GameDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
