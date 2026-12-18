import Product, { productMetadata } from "../product";

export const metadata = productMetadata(
  "/yggdrasil",
  "Yggdrasil | Computer inventory and location history | Intrik8 Labs",
  "Explore the first planned Yggdrasil workflow for small IT teams and homelabs. Register computers, record moves and trace location history.",
);

export default function Yggdrasil() {
  return (
    <Product
      name="Yggdrasil"
      status="In planning"
      headline="Know what you own"
      accent="and where it went."
      intro="Yggdrasil is a planned IT operations platform for people who manage their own systems. It starts with a computer inventory that keeps track of each machine as it moves."
      example="Trace a laptop’s journey"
      steps={[
        {
          action: "Register",
          result: "Identify the right machine",
          detail: "Two identical laptops arrive at a small office. Sam gives each one a separate record and assigns both to the equipment shelf.",
          records: [["Computer", "LAP-014"], ["Location", "Office · Shelf A"], ["Registered", "April 2"]],
        },
        {
          action: "Move",
          result: "Record the handoff",
          detail: "A new hire needs a laptop at reception. Sam checks the asset tag and moves LAP-014 to the front desk. The other laptop stays on the shelf.",
          records: [["Computer", "LAP-014"], ["New location", "Reception"], ["Moved", "April 8"]],
        },
        {
          action: "Trace",
          result: "See the whole route",
          detail: "After a desk swap, the laptop is missing from reception. Its history points Sam to the workshop, where it went for a battery replacement.",
          records: [["April 2", "Office · Shelf A"], ["April 8", "Reception"], ["April 23", "Workshop · Current"]],
        },
      ]}
      milestone="The first inventory milestone"
      goals={[
        ["Your own workspace", "Start with a self-hosted Personal Workspace. Register real computers in a homelab and assign each to a location."],
        ["A history of moves", "See a computer’s current location and trace its earlier moves without overwriting its previous record."],
        ["A recovery test", "Restore the inventory into a clean installation and check that each computer and its location history survived."],
      ]}
      vision="From inventory to daily IT operations"
      roadmap={[
        {
          stage: "Planned",
          feature: "Health and diagnostics",
          benefit: "Spot a change in a computer’s health and see the evidence behind it before deciding what needs attention.",
        },
        {
          stage: "Planned",
          feature: "Preventive maintenance",
          benefit: "Schedule recurring checks and see when someone last completed each task on a machine.",
        },
        {
          stage: "Planned",
          feature: "Tickets and work orders",
          benefit: "Connect a reported problem to the affected computer, assign follow-up work and keep the repair history with the asset.",
        },
        {
          stage: "Planned",
          feature: "Projects and time tracking",
          benefit: "Group tasks for a rollout and see how much time the team spends replacing equipment across locations.",
        },
        {
          stage: "Exploring",
          feature: "Customer management",
          benefit: "Give service providers a separate view of each customer’s equipment, service requests and outstanding work.",
        },
        {
          stage: "Exploring",
          feature: "Compliance reporting",
          benefit: "Gather maintenance records and change history for a review without assembling evidence from separate spreadsheets.",
        },
      ]}
      deployment="The inventory alpha will start on your own infrastructure. The goal is to keep your computer records and location history under your control, with a tested way to restore both."
      hosting="We plan to add cloud hosting for teams that want managed infrastructure. We also plan to support isolated networks where an internet connection isn’t available."
      faqs={[
        ["Can I install Yggdrasil today?", "Yggdrasil is in planning. We’ll test the first inventory workflow on real homelab computers before expanding the scope. The interactive example uses sample data."],
        ["Will I need to use every feature?", "No. The platform is designed around optional modules. You could start with inventory and add maintenance or work orders when you need them."],
        ["Is this meant for a homelab or a business?", "Both. The first milestone focuses on one person managing computers. Shared operations for small IT teams are a longer-term goal."],
        ["Will the first version monitor my computers?", "The first milestone covers registration, location changes and recovery. Automated health checks and diagnostics are planned for later."],
      ]}
      question="What’s hard to track in your inventory?"
    />
  );
}
