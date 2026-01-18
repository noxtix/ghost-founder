# Ghost Founder - Core Engine

Ghost Founder is a SaaS platform designed to automate compliance for early-stage startups. This repository contains the core logic engine, backend structure, and a mock-enabled frontend dashboard.

## Features

1.  **Compliance Radar**: Visualizes the company's "Health Score" based on filing status.
2.  **Deadline Engine**: Calculates upcoming filing deadlines based on company profile (e.g., GST status, Incorporation Date).
    *   Currently supports: GST (Monthly), TDS (Quarterly), ROC (Annual).
3.  **Automated Document Vault**: Uploads files and automatically categorizes them into folders (e.g., "Incorporation Documents", "GST Filings") based on filenames.

## Tech Stack

*   **Frontend**: Next.js 14 (App Router), Tailwind CSS, ShadcnUI (simulated components).
*   **Backend Logic**: TypeScript, Node.js.
*   **Database**: Supabase (Schema provided).
*   **Testing**: Jest.

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Mock Mode**:
    By default, if no Supabase credentials are found in `.env.local`, the app runs in **Mock Mode**.
    It uses in-memory data (`src/lib/supabase.ts`) to simulate a company ("Ghost Founder Technologies Pvt Ltd") and its filings.

## Supabase Setup (Optional for Live DB)

1.  Create a Supabase project.
2.  Run the SQL commands in `schema.sql` in your Supabase SQL Editor.
3.  Create a `.env.local` file:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
    ```

## Extending Compliance Rules

To add new regional rules (e.g., US Delaware C-Corp):

1.  Open `src/lib/compliance/rules.ts`.
2.  Add a new `ComplianceRule` object to the array.
    ```typescript
    {
      id: 'us-delaware-franchise-tax',
      name: 'Franchise Tax',
      frequency: 'Annual',
      category: 'Tax', // Add new category to type if needed
      isApplicable: (company) => company.country === 'US',
      calculateDueDate: (company) => new Date(currentYear, 2, 1) // March 1st
    }
    ```

## Testing

Run the test suite to verify the compliance engine logic:

```bash
npm test
```
