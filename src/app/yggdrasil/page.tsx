import Product, { productMetadata } from "../product";

export const metadata = productMetadata(
  "/yggdrasil",
  "Yggdrasil | Modular business and IT operations | Intrik8 Labs",
  "One planned modular platform for business and IT operations. Start with inventory and grow through configurable plugins, editions and repeatable deployments.",
);

export default function Yggdrasil() {
  return (
    <Product
      name="Yggdrasil"
      status="In planning"
      headline="Your business."
      accent="Your configuration."
      intro="Yggdrasil is a modular business and IT operations platform in planning. Start with the capabilities you need, customize your environment and expand as your business grows. The first milestone is self-hosted computer inventory."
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
      platformVision={<PlatformVision />}
      vision="From inventory to business operations"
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
          feature: "Purchasing and stock control",
          benefit: "Order parts against a job, track available stock and connect business records to work orders.",
        },
        {
          stage: "Exploring",
          feature: "Configurable editions and forms",
          benefit: "Choose a starting set of capabilities, tailor fields and views, and expand without changing platforms.",
        },
        {
          stage: "Exploring",
          feature: "Compliance reporting",
          benefit: "Gather maintenance records and change history for a review without assembling evidence from separate spreadsheets.",
        },
      ]}
      deployment="The inventory alpha will start on your own infrastructure. We aim to keep the application, configuration and persistent data separate so a compatible installation can be rebuilt and its records restored from verified backups."
      hosting="Longer-term, we plan to explore managed hosting, repeatable deployment configurations and support for isolated networks. Resource profiles would be tuned for actual workloads rather than requiring separate applications."
      faqs={[
        ["Can I install Yggdrasil today?", "Yggdrasil is in planning. We’ll test the first inventory workflow on real homelab computers before expanding the scope. The interactive example uses sample data."],
        ["Will I need to use every feature?", "No. Our intended model is a shared platform with optional plugins. Start with the capabilities you need and add others as they become available."],
        ["Are the editions separate products?", "No. Editions are planned starting configurations of the same application, not separate codebases. Exact bundles and availability are still being designed."],
        ["Will Yggdrasil require AI?", "No. We intend to support manual and automated configuration independently of AI. Optional AI assistance would propose changes for review, not replace authorization or validation."],
        ["Can configuration replace a backup?", "No. Configuration describes how to set up the application. Restoring business records also requires compatible releases, data backups and any required credentials or files."],
        ["Is this meant for a homelab or a business?", "Both. The first milestone focuses on one person managing computers. Shared IT and business operations are longer-term goals."],
        ["Will the first version monitor my computers?", "The first milestone covers registration, location changes and recovery. Automated health checks and diagnostics are planned for later."],
      ]}
      question="How would you configure your business?"
    />
  );
}

const editions = [
  { name: "Core", audience: "Build your own configuration", plugins: ["Identity and administration", "Plugin management"] },
  { name: "Personal", audience: "Homelabs and personal systems", plugins: ["Inventory", "Maintenance"] },
  { name: "IT", audience: "Internal IT departments", plugins: ["Inventory", "Maintenance", "Service desk", "Monitoring"] },
  { name: "MSP", audience: "Managed service providers", plugins: ["IT capabilities", "Customer management", "Time tracking", "Billing"] },
  { name: "Business", audience: "Small and growing businesses", plugins: ["CRM", "Projects and work orders", "Purchasing", "Stock control"] },
  { name: "Enterprise", audience: "Larger organizations", plugins: ["Business and IT capabilities", "Advanced workflows", "Reporting", "Organization administration"] },
];

function PlatformVision() {
  return (
    <section className="shell section platform-vision" id="editions" aria-labelledby="edition-title">
      <p className="eyebrow">Product vision · future capabilities</p>
      <h2 id="edition-title">One platform. Multiple editions.</h2>
      <p className="roadmap-note">Choose a starting configuration for your organization, not a separate application. Our goal is to let you add capabilities as your needs change, while preserving your existing records and configuration.</p>
      <div className="edition-grid">
        {editions.map(({ name, audience, plugins }) => (
          <article className="edition-card" key={name}>
            <h3>{name}</h3>
            <p>{audience}</p>
            <ul aria-label={`Suggested ${name} capabilities`}>
              {plugins.map((plugin) => <li key={plugin}>{plugin}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <p className="edition-note">These are illustrative edition concepts, not available products or finalized feature bundles. Every edition shares the same core. The inventory milestone remains our first priority.</p>

      <div className="platform-principles">
        <div>
          <h3>Configure instead of rebuilding.</h3>
          <p>We envision versioned YAML or JSON configurations that describe enabled plugins, settings, forms and workflows. Businesses could reuse and review these configurations, automate setup and tailor the platform without developing a new application.</p>
        </div>
        <div>
          <h3>Grow at your own pace.</h3>
          <p>Start small, then add business or IT capabilities. Workload-specific settings could help tune resource usage without creating separate codebases or forcing every customer into the same deployment.</p>
        </div>
        <div>
          <h3>Rebuild with a recovery plan.</h3>
          <p>Separate the application release, configuration, and persistent data. The goal is repeatable provisioning and recovery with compatible versions, verified backups and separately managed credentials—not configuration alone.</p>
        </div>
        <div>
          <h3>AI-assisted, not AI-dependent.</h3>
          <p>Optional AI assistance could propose configurations using maintained functionality, with validation and administrator review. We want to reduce the need for one-off generated applications while keeping manual control available.</p>
        </div>
      </div>
    </section>
  );
}
