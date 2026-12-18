import Product, { productMetadata } from "../product";

export const metadata = productMetadata(
  "/skald",
  "Skald | Document review and approvals | Intrik8 Labs",
  "Explore how Skald will help small teams review drafts, find approved documents and keep a record of decisions.",
);

export default function Skald() {
  return (
    <Product
      name="Skald"
      status="In design"
      headline="Know which version"
      accent="your team approved."
      intro="Skald is a document workflow tool for small teams. Follow a draft through review, see why it changed and find the approved copy without digging through email."
      example="Follow a project charter"
      steps={[
        {
          action: "Draft",
          result: "Start with a shared template",
          detail: "Maya starts a charter for the office move. The template prompts her to name the project owner, define the scope and set a move date.",
          records: [["Document", "Office move charter"], ["Author", "Maya Chen"], ["Status", "Draft"]],
        },
        {
          action: "Review",
          result: "Keep the reason for a change",
          detail: "Alex spots a conflict with payroll week. Maya updates the move date and records why. Alex can check that change before approving the revised draft.",
          records: [["Reviewer", "Alex Rivera"], ["Decision", "Changes requested"], ["New date", "May 18"]],
        },
        {
          action: "Issue",
          result: "Give the team a clear answer",
          detail: "Alex approves the revised charter. The team can share the issued edition while Maya works on the next draft. The decision stays with the version Alex reviewed.",
          records: [["Current edition", "1.0 · Final"], ["Approved by", "Alex Rivera"], ["Export formats", "PDF and DOCX"]],
        },
      ]}
      milestone="The first self-hosted pilot"
      goals={[
        ["A repeatable review", "Create a charter from a template, return a draft for changes and record the decision on the exact copy reviewed."],
        ["A reliable history", "Issue a replacement without losing the earlier edition. Find out who approved each version and why."],
        ["A copy you can keep", "Export the final edition to Word and PDF, then test whether a backup restores the documents and their approval history."],
      ]}
      question="How does your team handle revisions?"
    />
  );
}
