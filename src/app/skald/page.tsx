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
      vision="One set of rules for every document"
      roadmap={[
        {
          stage: "Planned",
          feature: "Roles and permissions",
          benefit: "Give authors room to revise a draft while keeping approval and publication in the hands of designated reviewers.",
        },
        {
          stage: "Planned",
          feature: "Document governance",
          benefit: "Set rules by document type. For example, a project could have one current charter and several supporting procedures.",
        },
        {
          stage: "Planned",
          feature: "Audit history",
          benefit: "Trace a decision across revisions, from a reviewer’s request to the author’s response and the final sign-off.",
        },
        {
          stage: "Planned",
          feature: "Separate workspaces",
          benefit: "Keep each organization’s templates, records and access permissions separate when you work with multiple clients.",
        },
        {
          stage: "Exploring",
          feature: "Yggdrasil integration",
          benefit: "Link an approved procedure to the equipment it covers, so a technician can find the right instructions from the asset record.",
        },
        {
          stage: "Exploring",
          feature: "Custom review paths",
          benefit: "Let a routine procedure go to one reviewer while a policy change goes through several approval steps.",
        },
      ]}
      deployment="The pilot will run on infrastructure you manage. Your team will keep the source documents and approval records together and be able to share issued copies as PDF or Word files."
      hosting="We’re exploring a hosted cloud option for teams that would prefer someone else to maintain the server."
      faqs={[
        ["Can I use Skald today?", "Skald is in design. We plan to test it first by writing, approving and replacing our own project charter. The example above uses fictional records."],
        ["Do I need Yggdrasil?", "No. We’re designing Skald to work independently. Linking documents to Yggdrasil records would be optional."],
        ["What happens when an approved document changes?", "The next revision starts as a draft. Readers can keep using the current approved edition until its replacement is issued, then look up the earlier edition when needed."],
        ["Does a Word export include the approval history?", "The export is intended for sharing the issued document. Skald will keep decisions and revision history separately, so the pilot also includes a full backup and restore test."],
      ]}
      question="How does your team handle revisions?"
    />
  );
}
