import ContentCard from "../../components/manual/ContentCard";
import ManualSection from "../../components/manual/ManualSection";
import MermaidDiagram from "../../components/manual/MermaidDiagram";
import SidebarNav from "../../components/manual/SidebarNav";

const navItems = [
  { title: "Master List", href: "#master-list" },
  { title: "POS Setup", href: "#pos-setup" },
  {
    title: "How to Use POS",
    href: "#how-to-use-pos",
    children: [
      { title: "Opening POS Page", href: "#opening-pos-page" },
      { title: "Opening Cash Balance", href: "#opening-cash-balance" },
      { title: "Open Cash Drawer", href: "#open-cash-drawer" },
      { title: "Customer Selection", href: "#customer-selection" },
      { title: "Selling Process", href: "#selling-process" },
      { title: "Discounts", href: "#discounts" },
      { title: "Checkout", href: "#checkout" },
      { title: "Save Transaction", href: "#save-transaction" },
      { title: "Shift Closing", href: "#shift-closing" },
      { title: "Next Day Process", href: "#next-day-process" },
    ],
  },
];

const workflowSteps = [
  {
    number: "3.1",
    id: "opening-pos-page",
    title: "Opening POS Page",
    description: "Begin each selling session by opening the Mart POS page from the system menu.",
    points: [
      "Launch the Mart POS page from the system navigation or shortcut.",
      "Wait for the POS interface to fully load before starting any transaction work.",
    ],
  },
  {
    number: "3.2",
    id: "opening-cash-balance",
    title: "Opening Cash Balance",
    description: "Cashiers must record the starting cash fund before sales begin.",
    points: [
      "Enter the opening cash balance for the shift.",
      "Confirm the amount carefully because it will be used for end-of-shift balancing.",
    ],
  },
  {
    number: "3.3",
    id: "open-cash-drawer",
    title: "Open Cash Drawer",
    description: "Use the drawer connection step to confirm hardware is available before serving customers.",
    points: [
      "Click the `Open Drawer` button.",
      "A list of serial ports will appear for available device connections.",
      "Select the USB Serial Port connected to the cash drawer.",
      "Successful opening confirms the drawer is properly connected and ready for use.",
    ],
  },
  {
    number: "3.4",
    id: "customer-selection",
    title: "Customer Selection",
    description: "Sales can proceed under Guest Customer by default, with an option to register buyers for history tracking.",
    points: [
      "The default customer is `Guest Customer`.",
      "If the customer agrees, create a customer profile before checkout.",
      "Registered customers make it easier to track sales history and repeat purchases.",
    ],
  },
  {
    number: "3.5",
    id: "selling-process",
    title: "Selling Process",
    description: "Items can be added through manual search or barcode scanning during a transaction.",
    points: [
      "Add items manually by selecting them from the item list.",
      "Use a barcode scanner to add items faster during active checkout.",
      "Review quantities and item lines in the cart before payment.",
    ],
  },
  {
    number: "3.6",
    id: "discounts",
    title: "Discounts",
    description: "Discounts are applied directly from the cart at the item level.",
    points: [
      "Click the discount button on the item inside the cart.",
      "Apply either a percentage discount or a fixed amount discount.",
      "Verify the adjusted line total before moving to checkout.",
    ],
  },
  {
    number: "3.7",
    id: "checkout",
    title: "Checkout",
    description: "Finalize the sale by selecting payment details and confirming the paid amount.",
    points: [
      "Click `Checkout` to open the payment panel.",
      "Choose the correct mode of payment such as Cash, GCash, or another configured option.",
      "Input the paid amount.",
      "The system calculates change automatically when the paid amount is greater than the total.",
    ],
  },
  {
    number: "3.7A",
    id: "save-transaction",
    title: "Save Transaction",
    description: "Saving completes the transaction and triggers the cash drawer for cash-handling scenarios.",
    points: [
      "Click `Save Transaction` after confirming payment details.",
      "After saving, the cash drawer automatically opens.",
    ],
  },
  {
    number: "3.8",
    id: "repeat-transactions",
    title: "Repeat Transactions",
    description: "After the first sale is completed, the same workflow is repeated for every customer.",
    points: [
      "Start the next transaction from the ready POS screen.",
      "Repeat item entry, discount handling, checkout, and transaction saving for each customer.",
    ],
  },
  {
    number: "3.9",
    id: "shift-closing",
    title: "Shift Closing",
    description: "Close the shift from the drawer menu to review the session summary.",
    points: [
      "Click the menu icon with 3 bars beside the `Open Drawer` button.",
      "Select `Close Shift`.",
      "Review the shift summary, including total sales and number of transactions.",
    ],
  },
  {
    number: "3.10",
    id: "next-day-process",
    title: "Next Day Process",
    description: "The next operating day follows the same startup and selling flow.",
    points: [
      "Open the POS page again.",
      "Input the new opening balance for the day.",
      "Start selling and continue the standard transaction workflow.",
    ],
  },
];

const processFlowchart = `
flowchart TD
    A[Open Mart POS<br/>Page] --> B[Input Opening<br/>Cash Balance]
    B --> C[Click Open<br/>Drawer]
    C --> D[Select USB<br/>Serial Port]
    D --> E[Confirm Drawer<br/>Connection]
    E --> F[Default Customer:<br/>Guest Customer]
    F --> G{Create Registered Customer?}
    G -- Yes --> H[Create Customer<br/>Profile]
    G -- No --> I[Continue as<br/>Guest Customer]
    H --> J[Add Items Manually<br/>or Scan Barcode]
    I --> J
    J --> K{Apply Discount?}
    K -- Yes --> L[Apply Percentage<br/>or Fixed Discount]
    K -- No --> M[Proceed to<br/>Checkout]
    L --> M
    M --> N[Select Mode<br/>of Payment]
    N --> O[Input Paid Amount]
    O --> P[System Calculates<br/>Change]
    P --> Q[Click Save<br/>Transaction]
    Q --> R[Cash Drawer Opens<br/>Automatically]
    R --> S{Next Customer?}
    S -- Yes --> F
    S -- No --> T[Open Menu Beside<br/>Open Drawer]
    T --> U[Click Close Shift]
    U --> V[Review Total Sales<br/>and Transactions]
    V --> W[Next Day:<br/>Open POS,<br/>Input Balance,<br/>Start Selling]
`;

export default function ManualPage() {
  return (
    <main className="min-h-screen scroll-smooth bg-[linear-gradient(180deg,#f8fbfa_0%,#f4f7fb_48%,#eef3f8_100%)] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-5 shadow-[0_24px_80px_-32px_rgba(15,23,42,0.35)] backdrop-blur sm:p-8">
          <header className="rounded-[1.75rem] border border-emerald-100 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.16),_transparent_35%),linear-gradient(135deg,_rgba(255,255,255,0.98),_rgba(248,250,252,0.96))] px-6 py-8 sm:px-8 sm:py-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
                  User Manual
                </p>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                  Mart POS Staff Training Guide
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                  This page is a front-end training manual for Mart POS staff. It
                  explains the required setup, daily workflow, and transaction
                  process in a clean ERP-style documentation layout.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[22rem]">
                <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Focus
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    In-app user manual UI
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Audience
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    Cashiers and store staff
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Style
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    ERP / SaaS documentation
                  </p>
                </div>
              </div>
            </div>
          </header>

          <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-10">
            <SidebarNav items={navItems} />

            <div className="min-w-0 space-y-12">
              <ManualSection
                id="master-list"
                eyebrow="Section 1"
                title="Master List"
                description="Configure core records before using Mart POS so products, pricing, suppliers, and customer references are ready for daily operations."
              >
                <div className="grid gap-4 xl:grid-cols-2">
                  <ContentCard
                    title="Item Master"
                    description="The Item Master stores the primary product records used in sales transactions."
                  >
                    <p>Maintain item names, codes, unit details, and selling information.</p>
                    <p>Barcode setup is included inside each item so scanned sales can match the correct product immediately.</p>
                  </ContentCard>

                  <ContentCard
                    title="Item Price List"
                    description="Price lists control the selling price used by the POS during checkout."
                  >
                    <p>Assign the correct sales price for each item.</p>
                    <p>Review price list entries regularly to keep checkout totals accurate.</p>
                  </ContentCard>

                  <ContentCard
                    title="Item Group"
                    description="Item groups help classify products into organized categories."
                  >
                    <p>Use item groups to keep inventory browsing and reporting structured.</p>
                    <p>Consistent grouping also helps staff find products more easily in the POS interface.</p>
                  </ContentCard>

                  <ContentCard
                    title="Supplier"
                    description="Supplier records connect products to their source vendors."
                  >
                    <p>Maintain supplier details for purchasing reference and stock coordination.</p>
                    <p>This helps keep master data complete across retail operations.</p>
                  </ContentCard>

                  <ContentCard
                    title="Customer"
                    description="Customer setup supports both quick walk-in sales and repeat customer tracking."
                  >
                    <p>Create a `Guest Customer` record for default counter transactions.</p>
                    <p>Registered customers can also be created for sales tracking, purchase history, and repeat-service visibility.</p>
                  </ContentCard>
                </div>
              </ManualSection>

              <ManualSection
                id="pos-setup"
                eyebrow="Section 2"
                title="POS Setup"
                description="Before the terminal is used live, confirm that the main POS configuration is complete and aligned with store operations."
              >
                <div className="grid gap-4 xl:grid-cols-3">
                  <ContentCard
                    title="POS Profile Setup"
                    description="The POS profile defines the selling environment and default configuration for the terminal."
                  >
                    <p>Confirm the Mart POS profile is assigned correctly for the store or branch using the system.</p>
                  </ContentCard>

                  <ContentCard
                    title="Default Warehouse"
                    description="Use a default warehouse when inventory movement needs to be tied to a specific stock location."
                  >
                    <p>If your setup uses warehouse mapping, verify the correct default warehouse before processing sales.</p>
                  </ContentCard>

                  <ContentCard
                    title="Mode of Payment Setup"
                    description="Payment options must be available before checkout can be completed smoothly."
                  >
                    <p>Prepare payment methods such as Cash, GCash, and other accepted modes of payment.</p>
                  </ContentCard>
                </div>
              </ManualSection>

              <ManualSection
                id="how-to-use-pos"
                eyebrow="Section 3"
                title="How to Use Mart POS"
                description="This workflow guides staff through a full selling day, from opening the terminal to closing the shift and starting again the next day."
              >
                <div className="grid gap-4">
                  <MermaidDiagram chart={processFlowchart} title="Mart POS Process Flow" />
                  {workflowSteps.map((step) => (
                    <ContentCard
                      key={step.id}
                      id={step.id}
                      title={`${step.number} ${step.title}`}
                      description={step.description}
                    >
                      <ul className="space-y-2">
                        {step.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </ContentCard>
                  ))}
                </div>
              </ManualSection>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
