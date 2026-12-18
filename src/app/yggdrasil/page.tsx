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
      question="What’s hard to track in your inventory?"
    />
  );
}
