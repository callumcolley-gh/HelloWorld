/** Working process. Follows Docs/content.md §7. */
export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "Talk",
    description: "Understand the business, goals and requirements.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Define the scope, structure, functionality and approach.",
  },
  {
    number: "03",
    title: "Build",
    description: "Design and develop the actual experience.",
  },
  {
    number: "04",
    title: "Refine",
    description: "Test, improve and polish.",
  },
  {
    number: "05",
    title: "Launch",
    description: "Deploy, hand over and provide ongoing support where needed.",
  },
];
