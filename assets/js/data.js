window.AGD = {
  meta: {
    key: 'cash',
    name: 'Cash Application Agent',
    tag: 'Autonomous receipt matching',
    titleSuffix: 'FPA AI · Cash Application Agent',
    store: 'fpa.cashapp.state.v1',
    contextTag: 'SAP FI-AR · simulated',
    entityLabel: 'Company code',
    queueTitle: 'Unapplied cash queue',
    queueSub: 'Receipts awaiting application in SAP',
    recordTitle: 'Receipt, remittance & open items',
    recordSub: 'Bank and accounts receivable evidence pulled from SAP',
    draftTitle: 'Proposed application',
    draftHint: 'Editable before applying. Nothing is written back to SAP in this prototype.',
    actionRun: 'Run agent',
    actionApprove: 'Approve & apply',
    actionReject: 'Reject',
    actionEscalate: 'Escalate',
    actionReopen: 'Reopen case',
    approvedVerb: 'applied to open items in SAP',
    pendingVerb: 'ready to apply',
    copilotName: 'Cash Application Copilot',
    copilotPlaceholder: 'Ask about unapplied cash, remittances, confidence or guardrails…',
    valueLabel: 'unapplied cash',
    caseRefLabel: 'Receipt',
    dueLabel: 'value date',
    amountLabel: 'Receipt amount',
    dateLabel: 'Received',
    docRefLabel: 'Bank ref',
    matchLabel: 'Remittance match',
    documentsLabel: 'Bank & AR documents',
    approvalAction: 'applying receipt',
    approvalWhere: 'in SAP',
    confirmLabel: 'Confirm & apply',
    statusLabels: {
      new: 'Unmatched', running: 'Agent running', ready: 'Ready to apply',
      approved: 'Applied in SAP', rejected: 'Rejected', escalated: 'Escalated', auto: 'Auto-applied'
    }
  },
  org: {
    name: 'SAPBDC Consulting LLC',
    entityType: 'US GAAP · USD group currency',
    fiscalYear: 'FY2026',
    hq: 'Austin, TX'
  },
  todayLong: 'Monday, 9 November 2026',
  todayISO: '2026-11-09',
  disclaimer: 'Prototype with deterministic sample data. Agent runs, bank reads and cash applications are simulated in the browser — no ERP or bank connection and no write-back.',
  policy: {
    maxAutoValue: 75000,
    tolerancePct: 2,
    dualApprovalValue: 50000,
    duplicateWindowDays: 90,
    highRiskAuto: false
  },
  copilotPrompts: [
    'What is ready to apply?',
    'Show short-payment gaps',
    'Where is cash unapplied?',
    'Summarize unapplied cash'
  ],
  entities: [
    { id: 'all', name: 'Group scope', short: 'Group scope' },
    { id: '1000', name: 'SAPBDC US · 1000', short: 'US · 1000' },
    { id: '2000', name: 'SAPBDC Canada · 2000', short: 'Canada · 2000' },
    { id: '3000', name: 'SAPBDC UK · 3000', short: 'UK · 3000' },
    { id: '4000', name: 'SAPBDC Germany · 4000', short: 'Germany · 4000' },
    { id: '5000', name: 'SAPBDC APAC · 5000', short: 'APAC · 5000' }
  ],
  trend: [
    { label: 'W40', open: 22, resolved: 30 },
    { label: 'W41', open: 19, resolved: 36 },
    { label: 'W42', open: 24, resolved: 41 },
    { label: 'W43', open: 18, resolved: 45 },
    { label: 'W44', open: 16, resolved: 49 },
    { label: 'W45', open: 14, resolved: 52 }
  ],
  cases: [
    {
      id: 'CSH-3510', title: 'Unidentified wire likely belongs to Northwind', vendor: 'Northwind Retail Group', vendorId: 'C-20418',
      entity: '1000', type: 'Unidentified receipt', po: 'WIRE-884120', invoice: 'RCPT-90110', gr: '—',
      amount: 84300, amountUsd: 84300, currency: 'USD', invoiceDate: '2026-11-05', dueDate: '2026-11-05',
      ageDays: 4, risk: 'Medium', confidence: 86, owner: 'Renee Alvarez',
      summary: 'A $84,300 wire has no remittance advice. The amount matches two open Northwind invoices exactly, and the payer name on the bank file is a partial match.',
      recommendation: 'Apply $61,800 to invoice 9001842 and $22,500 to invoice 9001901, then confirm the payer mapping with the customer.', action: 'Apply to matched invoices', rootCause: 'Wire received without remittance advice; payer reference abbreviated by the bank.',
      findings: ['Exact sum of two open invoices', 'Partial payer-name match 91%', 'No other customer with this open balance'],
      extraLabel: 'Candidate invoices', extraValue: '2 open',
      evidence: [
        { label: 'Receipt amount', value: '$84,300.00', tone: '', icon: 'banknote' },
        { label: 'Open invoice total', value: '$84,300.00', tone: 'green', icon: 'receipt' },
        { label: 'Invoice 9001842', value: '$61,800.00', tone: 'green', icon: 'file-text' },
        { label: 'Invoice 9001901', value: '$22,500.00', tone: 'green', icon: 'file-text' },
        { label: 'Payer name match', value: '91% partial', tone: 'amber', icon: 'scan-search' },
        { label: 'Remittance', value: 'Missing', tone: 'red', icon: 'mail-x' }
      ],
      records: [
        { doc: 'Bank statement', ref: 'WIRE-884120', amount: '$84,300.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Open invoice', ref: '9001842', amount: '$61,800.00', status: 'Open', tone: 'amber' },
        { doc: 'Open invoice', ref: '9001901', amount: '$22,500.00', status: 'Open', tone: 'amber' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded receipt RCPT-90110 from the bank statement feed.', result: 'No remittance advice attached' },
        { title: 'Match amount to open items', tool: 'Cash matcher', detail: 'Compared the receipt with open customer invoices.', result: 'Exact sum of two Northwind invoices' },
        { title: 'Score payer identity', tool: 'Entity resolution', detail: 'Compared bank payer text with customer master names.', result: '91% partial payer-name match' },
        { title: 'Draft application plan', tool: 'Application planner', detail: 'Allocated the receipt across the two open invoices.', result: 'Two-invoice application drafted' }
      ],
      draft: 'Customer: Northwind Retail Group (C-20418)\nReceipt RCPT-90110 for $84,300.00 arrived without remittance advice.\n\nProposed application: apply $61,800.00 to invoice 9001842 and $22,500.00 to invoice 9001901. The combined open balance exactly equals the wire. Confirm the payer mapping with the customer after applying and retain the bank reference WIRE-884120 for audit.'
    },
    {
      id: 'CSH-3511', title: 'Remittance covers 3 of 5 open invoices', vendor: 'Maple Ridge Distribution', vendorId: 'C-30447',
      entity: '2000', type: 'Partial remittance', po: 'EFT-220145', invoice: 'RCPT-91442', gr: 'RA-77190',
      amount: 62500, amountUsd: 45700, currency: 'CAD', invoiceDate: '2026-11-03', dueDate: '2026-11-04',
      ageDays: 6, risk: 'Medium', confidence: 94, owner: 'Sofia Tremblay',
      summary: 'Remittance advice lists three invoices totalling CA$62,500; the customer has five open invoices. The two unlisted invoices remain open.',
      recommendation: 'Apply the receipt to the three listed invoices and leave the remaining two open for the next remittance.', action: 'Apply to 3 listed invoices', rootCause: 'Customer paid a subset of the open AR balance and sent a line-level remittance.',
      findings: ['3 invoices listed on remittance', 'All 3 amounts match exactly', '2 invoices remain unmentioned'],
      extraLabel: 'Open invoices', extraValue: '5 total',
      evidence: [
        { label: 'Receipt amount', value: 'CA$62,500.00', tone: '', icon: 'banknote' },
        { label: 'Remittance total', value: 'CA$62,500.00', tone: 'green', icon: 'file-check-2' },
        { label: 'Invoices listed', value: '3 of 5', tone: 'cyan', icon: 'list-checks' },
        { label: 'Line match', value: '100% · 3 lines', tone: 'green', icon: 'check-check' },
        { label: 'Open after apply', value: 'CA$38,900.00', tone: 'amber', icon: 'receipt' },
        { label: 'Duplicate check', value: 'No match', tone: 'green', icon: 'copy-check' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'EFT-220145', amount: 'CA$62,500.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Remittance advice', ref: 'RA-77190', amount: 'CA$62,500.00', status: 'Matched', tone: 'green' },
        { doc: 'Open invoices', ref: '9002210 / 9002288', amount: 'CA$38,900.00', status: 'Open', tone: 'amber' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded EFT receipt RCPT-91442 with remittance RA-77190.', result: 'Remittance attached · 3 lines' },
        { title: 'Parse remittance advice', tool: 'Remittance parser', detail: 'Extracted invoice references and amounts from the customer file.', result: '3 invoice lines · total matched' },
        { title: 'Match open items', tool: 'Cash matcher', detail: 'Matched each remittance line to the customer open-item ledger.', result: 'All 3 lines matched exactly' },
        { title: 'Draft partial application', tool: 'Application planner', detail: 'Allocated cash and identified the two remaining invoices.', result: 'Partial application drafted' }
      ],
      draft: 'Customer: Maple Ridge Distribution (C-30447)\nReceipt RCPT-91442 for CA$62,500.00 includes remittance advice RA-77190 covering three invoices.\n\nProposed application: apply the receipt to the three listed invoices, which match exactly. Leave invoices 9002210 and 9002288 open pending the next remittance. Advise collections of the remaining CA$38,900.00 balance.'
    },
    {
      id: 'CSH-3512', title: 'Short payment of $1,580 on freight invoice', vendor: 'Vertex Manufacturing', vendorId: 'C-20111',
      entity: '1000', type: 'Short payment', po: 'ACH-66201', invoice: 'RCPT-90228', gr: 'RA-55210',
      amount: 16840, amountUsd: 16840, currency: 'USD', invoiceDate: '2026-11-01', dueDate: '2026-11-02',
      ageDays: 8, risk: 'Medium', confidence: 89, owner: 'Renee Alvarez',
      summary: 'Customer deducted $1,580 from invoice 9001770, citing a freight dispute. No credit note or open deduction exists in SAP.',
      recommendation: 'Apply the received $16,840 and create a disputed deduction for $1,580 pending a freight review.', action: 'Apply and flag deduction', rootCause: 'Customer self-deducted disputed freight without a credit memo.',
      findings: ['Invoice total $18,420', 'Deduction $1,580 · 8.6%', 'No approved credit note'],
      extraLabel: 'Deduction', extraValue: '$1,580',
      evidence: [
        { label: 'Receipt amount', value: '$16,840.00', tone: '', icon: 'banknote' },
        { label: 'Invoice amount', value: '$18,420.00', tone: 'green', icon: 'file-text' },
        { label: 'Short payment', value: '$1,580.00 · 8.6%', tone: 'red', icon: 'trending-down' },
        { label: 'Remittance reason', value: 'Freight dispute', tone: 'amber', icon: 'message-square-warning' },
        { label: 'Credit note', value: 'None found', tone: 'red', icon: 'file-x-2' },
        { label: 'Open deduction', value: 'None', tone: 'amber', icon: 'receipt' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'ACH-66201', amount: '$16,840.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Remittance advice', ref: 'RA-55210', amount: '$16,840.00', status: 'Short pay', tone: 'red' },
        { doc: 'Open invoice', ref: '9001770', amount: '$18,420.00', status: 'Open', tone: 'amber' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded ACH receipt RCPT-90228 with a remittance short-pay note.', result: 'Short payment · $1,580' },
        { title: 'Match invoice and deduction', tool: 'Cash matcher', detail: 'Compared receipt with invoice 9001770 and customer deductions.', result: 'No open deduction or credit note' },
        { title: 'Review remittance reason', tool: 'Remittance parser', detail: 'Extracted the customer freight-dispute comment.', result: 'Freight dispute stated' },
        { title: 'Draft deduction routing', tool: 'Application planner', detail: 'Prepared partial application and dispute case.', result: 'Deduction workflow drafted' }
      ],
      draft: 'Customer: Vertex Manufacturing (C-20111)\nReceipt RCPT-90228 for $16,840.00 is $1,580.00 short against invoice 9001770. The customer remittance cites a freight dispute, but no credit note or open deduction exists.\n\nProposed application: apply $16,840.00 to the invoice, create a disputed deduction for $1,580.00 and route it to the freight team. Do not write off the balance until the dispute is resolved.'
    },
    {
      id: 'CSH-3513', title: 'Same receipt posted twice from bank feed', vendor: 'Rheinwerk Handel GmbH', vendorId: 'C-40882',
      entity: '4000', type: 'Duplicate receipt', po: 'SEPA-44109', invoice: 'RCPT-93880', gr: 'RA-11820',
      amount: 45600, amountUsd: 49248, currency: 'EUR', invoiceDate: '2026-11-04', dueDate: '2026-11-04',
      ageDays: 5, risk: 'High', confidence: 96, owner: 'Lena Hoffmann',
      summary: 'A second receipt for €45,600 appeared from the bank feed with the same SEPA end-to-end reference as a receipt posted the previous day.',
      recommendation: 'Void the duplicate receipt and keep the original application. Confirm with the bank that no second credit exists.', action: 'Void duplicate receipt', rootCause: 'Bank feed replay created a duplicate cash receipt.',
      findings: ['Same SEPA reference', 'Same amount and value date', 'Original receipt already applied'],
      extraLabel: 'Bank ref', extraValue: 'SEPA-44109',
      evidence: [
        { label: 'Receipt amount', value: '€45,600.00', tone: '', icon: 'banknote' },
        { label: 'Prior receipt', value: 'RCPT-93879 · applied', tone: 'green', icon: 'check-check' },
        { label: 'Reference match', value: '100% · SEPA-44109', tone: 'red', icon: 'copy' },
        { label: 'Value date', value: 'Same · 2026-11-04', tone: 'red', icon: 'calendar' },
        { label: 'Customer open balance', value: '€0.00 affected', tone: 'green', icon: 'wallet' },
        { label: 'Bank confirmation', value: 'Required', tone: 'amber', icon: 'landmark' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'RCPT-93880', amount: '€45,600.00', status: 'Duplicate', tone: 'red' },
        { doc: 'Prior receipt', ref: 'RCPT-93879', amount: '€45,600.00', status: 'Applied', tone: 'green' },
        { doc: 'Remittance advice', ref: 'RA-11820', amount: '€45,600.00', status: 'Matched', tone: 'green' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded receipt RCPT-93880 from the duplicate-suspicion rule.', result: 'Duplicate flag raised' },
        { title: 'Scan cash history', tool: 'Cash ledger', detail: 'Compared bank reference, amount and value date across 90 days.', result: 'Prior applied receipt matched' },
        { title: 'Verify open balance', tool: 'AR aging', detail: 'Confirmed the customer has no open invoice for this value.', result: 'No invoice to apply' },
        { title: 'Draft void action', tool: 'Application planner', detail: 'Prepared duplicate void and bank confirmation request.', result: 'Void drafted' }
      ],
      draft: 'Customer: Rheinwerk Handel GmbH (C-40882)\nReceipt RCPT-93880 duplicates receipt RCPT-93879, which is already applied. Both carry SEPA reference 44109 for €45,600.00 on the same value date.\n\nProposed resolution: void the duplicate receipt, retain the original application and ask the bank to confirm that no second credit was received. Do not adjust the customer open balance.'
    },
    {
      id: 'CSH-3514', title: 'FX difference on GBP settlement of EUR invoice', vendor: 'Kestrel Retail Ltd', vendorId: 'C-30092',
      entity: '3000', type: 'FX difference', po: 'BACS-70912', invoice: 'RCPT-92214', gr: 'RA-66018',
      amount: 31200, amountUsd: 39624, currency: 'GBP', invoiceDate: '2026-10-31', dueDate: '2026-11-01',
      ageDays: 9, risk: 'Low', confidence: 93, owner: 'Amelia Clarke',
      summary: 'Customer settled a €36,400 invoice in GBP. The FX difference is 1.1%, inside the 2% tolerance, and the customer remittance explains the rate used.',
      recommendation: 'Apply the GBP receipt at the SAP rate and post the £340 FX difference to the exchange account.', action: 'Apply within FX tolerance', rootCause: 'Customer paid in GBP using its own bank conversion rate.',
      findings: ['FX variance 1.1%', 'Tolerance 2.0%', 'Remittance states GBP settlement'],
      extraLabel: 'FX variance', extraValue: '1.1%',
      evidence: [
        { label: 'Receipt amount', value: '£31,200.00', tone: '', icon: 'banknote' },
        { label: 'Invoice value', value: '€36,400.00', tone: 'green', icon: 'file-text' },
        { label: 'SAP GBP value', value: '£30,860.00', tone: 'green', icon: 'landmark' },
        { label: 'FX difference', value: '£340.00 · 1.1%', tone: 'amber', icon: 'arrow-left-right' },
        { label: 'Tolerance', value: '2.0% · within', tone: 'green', icon: 'gauge' },
        { label: 'Remittance', value: 'Rate explained', tone: 'green', icon: 'file-check-2' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'BACS-70912', amount: '£31,200.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Open invoice', ref: '9002664', amount: '€36,400.00', status: 'Open', tone: 'amber' },
        { doc: 'Remittance advice', ref: 'RA-66018', amount: '£31,200.00', status: 'Explained', tone: 'green' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded BACS receipt RCPT-92214 flagged for currency variance.', result: 'FX difference · 1.1%' },
        { title: 'Recompute settlement value', tool: 'SAP currency', detail: 'Compared the receipt GBP value with the invoice at the SAP rate.', result: '£340.00 difference' },
        { title: 'Apply tolerance policy', tool: 'Policy engine', detail: 'Evaluated the difference against the 2% cash-application tolerance.', result: 'Within tolerance' },
        { title: 'Draft FX posting', tool: 'Application planner', detail: 'Prepared the application and exchange difference entry.', result: 'FX posting drafted' }
      ],
      draft: 'Customer: Kestrel Retail Ltd (C-30092)\nReceipt RCPT-92214 for £31,200.00 settles invoice 9002664 (€36,400.00) in GBP. The FX difference of £340.00 is 1.1%, inside the 2% tolerance.\n\nProposed application: apply the receipt at the SAP rate, post £340.00 to the exchange difference account and close the invoice. No customer follow-up is required.'
    },
    {
      id: 'CSH-3515', title: 'Large on-account cash without remittance', vendor: 'Halcyon Retail Group', vendorId: 'C-20055',
      entity: '1000', type: 'On-account cash', po: 'WIRE-884877', invoice: 'RCPT-90501', gr: '—',
      amount: 120000, amountUsd: 120000, currency: 'USD', invoiceDate: '2026-11-02', dueDate: '2026-11-02',
      ageDays: 7, risk: 'Medium', confidence: 82, owner: 'Renee Alvarez',
      summary: 'A $120,000 wire has no remittance. The customer has six open invoices totalling $214,300, so the cash can clear the four oldest invoices but not all.',
      recommendation: 'Apply to the four oldest invoices and place the remaining cash on account pending customer remittance.', action: 'Apply oldest-first', rootCause: 'Customer sent cash ahead of a detailed remittance file.',
      findings: ['6 open invoices · $214,300', 'Oldest four total $118,400', 'No remittance advice'],
      extraLabel: 'Open invoices', extraValue: '6 · $214,300',
      evidence: [
        { label: 'Receipt amount', value: '$120,000.00', tone: '', icon: 'banknote' },
        { label: 'Open AR balance', value: '$214,300.00', tone: 'amber', icon: 'receipt' },
        { label: 'Oldest four', value: '$118,400.00', tone: 'green', icon: 'list-ordered' },
        { label: 'Remaining cash', value: '$1,600.00', tone: 'cyan', icon: 'wallet' },
        { label: 'Remittance', value: 'Missing', tone: 'red', icon: 'mail-x' },
        { label: 'Aging', value: '31–75 days', tone: 'amber', icon: 'clock' }
      ],
      records: [
        { doc: 'Bank statement', ref: 'WIRE-884877', amount: '$120,000.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Customer AR', ref: 'C-20055', amount: '$214,300.00', status: '6 open', tone: 'amber' },
        { doc: 'Remittance advice', ref: '—', amount: '$0.00', status: 'Missing', tone: 'red' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded wire RCPT-90501 with no remittance advice.', result: 'On-account cash' },
        { title: 'Rank open invoices', tool: 'AR aging', detail: 'Sorted the six open invoices by due date and amount.', result: 'Oldest four total $118,400' },
        { title: 'Simulate application', tool: 'Application planner', detail: 'Allocated cash oldest-first and calculated the residual.', result: '$1,600 remains on account' },
        { title: 'Draft customer follow-up', tool: 'Remittance request', detail: 'Prepared a request for the missing remittance advice.', result: 'Follow-up drafted' }
      ],
      draft: 'Customer: Halcyon Retail Group (C-20055)\nReceipt RCPT-90501 for $120,000.00 arrived without remittance advice. Six invoices are open, totalling $214,300.00.\n\nProposed application: apply $118,400.00 to the four oldest invoices and leave $1,600.00 on account. Request the remittance advice from the customer to confirm the intended allocation before closing the remaining balance.'
    },
    {
      id: 'CSH-3516', title: 'Card chargeback on settled invoice', vendor: 'Meridian Home', vendorId: 'C-20778',
      entity: '1000', type: 'Chargeback', po: 'CB-33091', invoice: 'RCPT-90620', gr: 'RA-20981',
      amount: 7840, amountUsd: 7840, currency: 'USD', invoiceDate: '2026-11-06', dueDate: '2026-11-06',
      ageDays: 3, risk: 'High', confidence: 72, owner: 'Daniel Okafor',
      summary: 'A card chargeback of $7,840 reverses cash for an invoice already marked paid. The customer claims the goods were not received.',
      recommendation: 'Place the amount in dispute, reopen invoice 9002390 and route to customer service with the delivery evidence.', action: 'Open chargeback dispute', rootCause: 'Customer card dispute claims non-delivery despite a signed receipt.',
      findings: ['Invoice marked paid 2026-10-18', 'Signed delivery proof on file', 'Chargeback reason: goods not received'],
      extraLabel: 'Dispute reason', extraValue: 'Non-delivery',
      evidence: [
        { label: 'Chargeback amount', value: '$7,840.00', tone: '', icon: 'credit-card' },
        { label: 'Original invoice', value: '9002390 · paid', tone: 'green', icon: 'receipt' },
        { label: 'Delivery proof', value: 'Signed 2026-10-16', tone: 'green', icon: 'package-check' },
        { label: 'Chargeback reason', value: 'Goods not received', tone: 'red', icon: 'message-square-warning' },
        { label: 'Dispute window', value: '7 days remaining', tone: 'amber', icon: 'timer' },
        { label: 'Card network', value: 'Visa · CB-33091', tone: 'cyan', icon: 'credit-card' }
      ],
      records: [
        { doc: 'Chargeback notice', ref: 'CB-33091', amount: '$7,840.00', status: 'Open', tone: 'red' },
        { doc: 'Original receipt', ref: 'RCPT-89002', amount: '$7,840.00', status: 'Applied', tone: 'green' },
        { doc: 'Delivery proof', ref: 'POD-55821', amount: '—', status: 'Signed', tone: 'green' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded chargeback notice CB-33091 against receipt RCPT-90620.', result: 'Chargeback · $7,840' },
        { title: 'Trace original application', tool: 'Cash ledger', detail: 'Located the original card receipt and applied invoice.', result: 'Invoice 9002390 was paid' },
        { title: 'Collect dispute evidence', tool: 'Document search', detail: 'Retrieved the signed proof of delivery for the shipment.', result: 'Signed POD-55821 found' },
        { title: 'Draft dispute package', tool: 'Chargeback planner', detail: 'Prepared the response and invoice reopening action.', result: 'Dispute package drafted' }
      ],
      draft: 'Customer: Meridian Home (C-20778)\nChargeback CB-33091 for $7,840.00 reverses the card payment applied to invoice 9002390. The customer claims non-delivery, but signed proof of delivery POD-55821 is on file.\n\nProposed resolution: reopen the invoice, move the amount into dispute, and submit the signed delivery evidence to the card network before the seven-day deadline. Escalate to customer service if the customer provides contrary evidence.'
    },
    {
      id: 'CSH-3517', title: 'Remittance references invoices from another entity', vendor: 'Straits Commerce Pte Ltd', vendorId: 'C-50551',
      entity: '5000', type: 'Remittance mismatch', po: 'FAST-99120', invoice: 'RCPT-95510', gr: 'RA-70012',
      amount: 98700, amountUsd: 73320, currency: 'SGD', invoiceDate: '2026-11-05', dueDate: '2026-11-06',
      ageDays: 4, risk: 'High', confidence: 76, owner: 'Wei Ling Tan',
      summary: 'The customer remittance lists Singapore invoice numbers, but three of the four references belong to the Malaysian entity and are not open in this company code.',
      recommendation: 'Hold the receipt, confirm the correct company code with the customer and apply only the valid local invoice.', action: 'Hold for entity confirmation', rootCause: 'Customer remittance mixes invoice references across two legal entities.',
      findings: ['1 valid local invoice · S$21,300', '3 references from entity 5100', 'No intercompany cash instruction'],
      extraLabel: 'Valid local lines', extraValue: '1 of 4',
      evidence: [
        { label: 'Receipt amount', value: 'S$98,700.00', tone: '', icon: 'banknote' },
        { label: 'Valid local invoice', value: 'S$21,300.00', tone: 'green', icon: 'file-check-2' },
        { label: 'Cross-entity refs', value: '3 invoices', tone: 'red', icon: 'git-branch' },
        { label: 'Other entity', value: '5100 · Malaysia', tone: 'amber', icon: 'building-2' },
        { label: 'Intercompany instruction', value: 'Missing', tone: 'red', icon: 'file-x-2' },
        { label: 'Open local balance', value: 'S$77,400.00', tone: 'amber', icon: 'receipt' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'FAST-99120', amount: 'S$98,700.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Remittance advice', ref: 'RA-70012', amount: 'S$98,700.00', status: 'Entity mix', tone: 'red' },
        { doc: 'Open invoice', ref: 'SG-44188', amount: 'S$21,300.00', status: 'Open', tone: 'amber' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded FAST receipt RCPT-95510 with a remittance file.', result: 'Remittance mismatch flagged' },
        { title: 'Validate invoice references', tool: 'Cash matcher', detail: 'Checked each remittance line against the local open-item ledger.', result: '1 of 4 references valid locally' },
        { title: 'Trace cross-entity invoices', tool: 'Entity lookup', detail: 'Located the remaining references in company code 5100.', result: '3 invoices owned by Malaysia' },
        { title: 'Draft hold and routing', tool: 'Application planner', detail: 'Prepared a partial local application and intercompany confirmation.', result: 'Entity confirmation drafted' }
      ],
      draft: 'Customer: Straits Commerce Pte Ltd (C-50551)\nReceipt RCPT-95510 for S$98,700.00 includes remittance lines that reference invoices across two legal entities. Only S$21,300.00 belongs to company code 5000; three references belong to entity 5100.\n\nProposed resolution: hold the receipt, apply the single valid local invoice, and ask the customer for a corrected remittance or an intercompany cash instruction. Do not clear cross-entity invoices in this company code.'
    },
    {
      id: 'CSH-3518', title: 'Small unidentified deposit with no payer name', vendor: 'Unidentified remitter', vendorId: '—',
      entity: '2000', type: 'Unidentified receipt', po: 'DEP-55108', invoice: 'RCPT-91501', gr: '—',
      amount: 12350, amountUsd: 9030, currency: 'CAD', invoiceDate: '2026-11-06', dueDate: '2026-11-06',
      ageDays: 3, risk: 'High', confidence: 61, owner: 'Sofia Tremblay',
      summary: 'A CA$12,350 counter deposit has no payer name and no remittance. Several customers have open balances near the amount, but none match exactly.',
      recommendation: 'Keep the deposit unapplied, request bank trace details and review the top three candidate customers.', action: 'Hold for bank trace', rootCause: 'Counter deposit captured without payer reference.',
      findings: ['No payer name on bank file', 'No exact open-invoice match', '3 near-match candidates'],
      extraLabel: 'Candidates', extraValue: '3 near matches',
      evidence: [
        { label: 'Deposit amount', value: 'CA$12,350.00', tone: '', icon: 'banknote' },
        { label: 'Payer name', value: 'Not provided', tone: 'red', icon: 'user-x' },
        { label: 'Exact match', value: 'None', tone: 'red', icon: 'scan-search' },
        { label: 'Nearest candidate', value: 'CA$12,200 · 98.8%', tone: 'amber', icon: 'target' },
        { label: 'Bank trace', value: 'Requested', tone: 'amber', icon: 'landmark' },
        { label: 'Deposit branch', value: 'Toronto · 0442', tone: 'cyan', icon: 'map-pin' }
      ],
      records: [
        { doc: 'Bank deposit', ref: 'DEP-55108', amount: 'CA$12,350.00', status: 'Unidentified', tone: 'red' },
        { doc: 'Remittance advice', ref: '—', amount: 'CA$0.00', status: 'Missing', tone: 'red' },
        { doc: 'AR open items', ref: '3 candidates', amount: 'CA$36,900.00', status: 'Review', tone: 'amber' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded counter deposit RCPT-91501 with no payer data.', result: 'Unidentified · no name' },
        { title: 'Search exact matches', tool: 'Cash matcher', detail: 'Compared the amount with all open customer invoices.', result: 'No exact amount match' },
        { title: 'Rank near matches', tool: 'Entity resolution', detail: 'Scored customer names and balances near the deposit value.', result: '3 candidates · best 98.8%' },
        { title: 'Draft trace request', tool: 'Application planner', detail: 'Prepared a bank trace request and review task.', result: 'Trace request drafted' }
      ],
      draft: 'Receipt RCPT-91501 for CA$12,350.00 is an unidentified counter deposit with no payer name or remittance advice. No open invoice matches the amount exactly; three customers have near-match balances.\n\nProposed resolution: keep the cash unapplied, request a bank trace for the Toronto branch deposit, and review the three candidate customers. Do not allocate the deposit without payer confirmation.'
    },
    {
      id: 'CSH-3519', title: 'Early-payment discount applied to 2 of 4 invoices', vendor: 'Northgate Foods Ltd', vendorId: 'C-30220',
      entity: '3000', type: 'Partial remittance', po: 'BACS-71188', invoice: 'RCPT-92380', gr: 'RA-66990',
      amount: 55000, amountUsd: 69850, currency: 'GBP', invoiceDate: '2026-10-30', dueDate: '2026-10-31',
      ageDays: 10, risk: 'Low', confidence: 91, owner: 'Amelia Clarke',
      summary: 'Customer paid four invoices with a 2% early-settlement discount on two of them. The discount is permitted by the contract but has not been posted.',
      recommendation: 'Apply cash, post the £1,100 discount to the allowed deduction account and close all four invoices.', action: 'Apply with allowed discount', rootCause: 'Early-settlement discount taken within the contractual discount window.',
      findings: ['4 invoices settled', 'Discount £1,100 on 2 invoices', 'Contract permits 2% early pay'],
      extraLabel: 'Invoices settled', extraValue: '4 of 4',
      evidence: [
        { label: 'Receipt amount', value: '£55,000.00', tone: '', icon: 'banknote' },
        { label: 'Invoice total', value: '£56,100.00', tone: 'green', icon: 'receipt' },
        { label: 'Discount taken', value: '£1,100.00 · 2%', tone: 'cyan', icon: 'percent' },
        { label: 'Contract clause', value: 'Early pay · allowed', tone: 'green', icon: 'file-check-2' },
        { label: 'Invoices covered', value: '4 of 4', tone: 'green', icon: 'check-check' },
        { label: 'Discount window', value: 'Within 10 days', tone: 'green', icon: 'calendar-check' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'BACS-71188', amount: '£55,000.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Remittance advice', ref: 'RA-66990', amount: '£55,000.00', status: '4 invoices', tone: 'green' },
        { doc: 'Contract', ref: 'CTR-NG-2025', amount: '2% discount', status: 'Active', tone: 'green' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded BACS receipt RCPT-92380 with a four-invoice remittance.', result: 'Discount lines detected' },
        { title: 'Validate discount eligibility', tool: 'Contract lookup', detail: 'Checked the early-payment window and discount percentage.', result: '2% discount allowed' },
        { title: 'Match invoice lines', tool: 'Cash matcher', detail: 'Matched all four invoices and the discount amount.', result: '4 of 4 invoices matched' },
        { title: 'Draft discount posting', tool: 'Application planner', detail: 'Prepared the cash application and allowed-deduction entry.', result: 'Discount posting drafted' }
      ],
      draft: 'Customer: Northgate Foods Ltd (C-30220)\nReceipt RCPT-92380 for £55,000.00 settles four invoices. The customer took a £1,100.00 early-settlement discount on two invoices, which is allowed by contract CTR-NG-2025.\n\nProposed application: apply £55,000.00 across the four invoices, post £1,100.00 to the allowed cash-discount account and close all four items. No customer follow-up is required.'
    },
    {
      id: 'CSH-3520', title: 'Deduction for returned goods without credit note', vendor: 'Bavaria Auto Parts GmbH', vendorId: 'C-40731',
      entity: '4000', type: 'Short payment', po: 'SEPA-44330', invoice: 'RCPT-93915', gr: 'RA-12208',
      amount: 22400, amountUsd: 24192, currency: 'EUR', invoiceDate: '2026-11-02', dueDate: '2026-11-03',
      ageDays: 7, risk: 'Medium', confidence: 84, owner: 'Lena Hoffmann',
      summary: 'Customer deducted €3,100 for returned goods, but no return delivery or credit memo exists in SAP.',
      recommendation: 'Apply the received amount, hold the deduction and request the return delivery note before issuing a credit memo.', action: 'Hold deduction for evidence', rootCause: 'Customer self-deducted a return without a posted goods return.',
      findings: ['Invoice €25,500', 'Deduction €3,100', 'No return delivery or credit memo'],
      extraLabel: 'Deduction', extraValue: '€3,100',
      evidence: [
        { label: 'Receipt amount', value: '€22,400.00', tone: '', icon: 'banknote' },
        { label: 'Invoice amount', value: '€25,500.00', tone: 'green', icon: 'file-text' },
        { label: 'Deduction', value: '€3,100.00 · 12.2%', tone: 'red', icon: 'trending-down' },
        { label: 'Return delivery', value: 'None posted', tone: 'red', icon: 'package-x' },
        { label: 'Credit memo', value: 'None found', tone: 'red', icon: 'file-x-2' },
        { label: 'Customer reason', value: 'Returned goods', tone: 'amber', icon: 'message-square' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'SEPA-44330', amount: '€22,400.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Open invoice', ref: '9002991', amount: '€25,500.00', status: 'Short pay', tone: 'red' },
        { doc: 'Return delivery', ref: '—', amount: '€0.00', status: 'Missing', tone: 'red' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded SEPA receipt RCPT-93915 with a return deduction.', result: 'Short payment · €3,100' },
        { title: 'Match invoice and deduction', tool: 'Cash matcher', detail: 'Compared the cash and deduction against the open invoice.', result: 'Invoice 9002991 short paid' },
        { title: 'Search return evidence', tool: 'Logistics', detail: 'Checked return deliveries and credit memos for the customer.', result: 'No return or credit memo' },
        { title: 'Draft evidence request', tool: 'Application planner', detail: 'Prepared partial application and return-document request.', result: 'Deduction hold drafted' }
      ],
      draft: 'Customer: Bavaria Auto Parts GmbH (C-40731)\nReceipt RCPT-93915 for €22,400.00 is €3,100.00 short against invoice 9002991. The customer cites returned goods, but no return delivery or credit memo exists in SAP.\n\nProposed resolution: apply €22,400.00 to the invoice, hold the €3,100.00 deduction and request the return delivery note. Issue a credit memo only after the return is verified and posted.'
    },
    {
      id: 'CSH-3521', title: 'Duplicate FAST receipt from bank replay', vendor: 'Lion City Electronics Pte', vendorId: 'C-50220',
      entity: '5000', type: 'Duplicate receipt', po: 'FAST-99340', invoice: 'RCPT-95688', gr: 'RA-70220',
      amount: 63900, amountUsd: 47450, currency: 'SGD', invoiceDate: '2026-11-06', dueDate: '2026-11-06',
      ageDays: 3, risk: 'High', confidence: 95, owner: 'Wei Ling Tan',
      summary: 'The same S$63,900 FAST credit appears twice in the bank feed with a one-minute timestamp difference.',
      recommendation: 'Void the duplicate and keep the applied receipt; request bank confirmation of the single credit.', action: 'Void duplicate receipt', rootCause: 'Bank feed replay created a second identical credit event.',
      findings: ['Same FAST reference', 'Timestamps 1 minute apart', 'Original receipt already applied'],
      extraLabel: 'Bank ref', extraValue: 'FAST-99340',
      evidence: [
        { label: 'Receipt amount', value: 'S$63,900.00', tone: '', icon: 'banknote' },
        { label: 'Prior receipt', value: 'RCPT-95687 · applied', tone: 'green', icon: 'check-check' },
        { label: 'Reference', value: '100% identical', tone: 'red', icon: 'copy' },
        { label: 'Timestamp gap', value: '1 minute', tone: 'red', icon: 'timer' },
        { label: 'Customer balance', value: 'No open item', tone: 'green', icon: 'wallet' },
        { label: 'Bank confirmation', value: 'Required', tone: 'amber', icon: 'landmark' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'RCPT-95688', amount: 'S$63,900.00', status: 'Duplicate', tone: 'red' },
        { doc: 'Prior receipt', ref: 'RCPT-95687', amount: 'S$63,900.00', status: 'Applied', tone: 'green' },
        { doc: 'Remittance advice', ref: 'RA-70220', amount: 'S$63,900.00', status: 'Matched', tone: 'green' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded receipt RCPT-95688 from the duplicate-suspicion rule.', result: 'Duplicate flag raised' },
        { title: 'Compare cash events', tool: 'Cash ledger', detail: 'Matched reference, amount and timestamps across the feed.', result: 'Prior applied receipt found' },
        { title: 'Verify open items', tool: 'AR aging', detail: 'Checked for any remaining open customer invoice.', result: 'No open item available' },
        { title: 'Draft duplicate void', tool: 'Application planner', detail: 'Prepared void action and bank confirmation request.', result: 'Void drafted' }
      ],
      draft: 'Customer: Lion City Electronics Pte (C-50220)\nReceipt RCPT-95688 duplicates receipt RCPT-95687, which is already applied. Both carry FAST reference 99340 for S$63,900.00 and arrived one minute apart.\n\nProposed resolution: void the duplicate receipt, retain the original application and request bank confirmation of the single credit. Do not change the customer open balance.'
    },
    {
      id: 'CSH-3522', title: 'On-account cash with no remittance file', vendor: 'Cascade Media Inc', vendorId: 'C-20510',
      entity: '1000', type: 'On-account cash', po: 'ACH-66440', invoice: 'RCPT-90744', gr: '—',
      amount: 47500, amountUsd: 47500, currency: 'USD', invoiceDate: '2026-11-04', dueDate: '2026-11-04',
      ageDays: 5, risk: 'Medium', confidence: 90, owner: 'Renee Alvarez',
      summary: 'A $47,500 ACH receipt has no remittance file. It matches the two oldest open invoices exactly and the customer has no disputes.',
      recommendation: 'Apply to the two oldest invoices and close the receipt; the match is exact and no disputes exist.', action: 'Apply oldest-first', rootCause: 'Remittance file failed to transmit; cash arrived on time.',
      findings: ['2 oldest invoices total $47,500', 'Exact amount match', 'No open disputes'],
      extraLabel: 'Open invoices', extraValue: '3 · $61,900',
      evidence: [
        { label: 'Receipt amount', value: '$47,500.00', tone: '', icon: 'banknote' },
        { label: 'Two oldest invoices', value: '$47,500.00', tone: 'green', icon: 'check-check' },
        { label: 'Exact match', value: '100%', tone: 'green', icon: 'target' },
        { label: 'Open disputes', value: 'None', tone: 'green', icon: 'shield-check' },
        { label: 'Remaining open', value: '$14,400.00', tone: 'amber', icon: 'receipt' },
        { label: 'Remittance', value: 'Missing', tone: 'red', icon: 'mail-x' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'ACH-66440', amount: '$47,500.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Open invoices', ref: '9002450 / 9002472', amount: '$47,500.00', status: 'Matched', tone: 'green' },
        { doc: 'Remittance advice', ref: '—', amount: '$0.00', status: 'Missing', tone: 'red' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded ACH receipt RCPT-90744 without a remittance file.', result: 'On-account cash' },
        { title: 'Rank open invoices', tool: 'AR aging', detail: 'Sorted open items for Cascade Media by due date.', result: 'Two oldest total $47,500' },
        { title: 'Validate match quality', tool: 'Cash matcher', detail: 'Compared exact amount and checked dispute status.', result: 'Exact match · no disputes' },
        { title: 'Draft application', tool: 'Application planner', detail: 'Prepared oldest-first application across two invoices.', result: 'Application drafted' }
      ],
      draft: 'Customer: Cascade Media Inc (C-20510)\nReceipt RCPT-90744 for $47,500.00 arrived without a remittance file. The two oldest open invoices total exactly $47,500.00 and the customer has no open disputes.\n\nProposed application: apply $47,500.00 across the two oldest invoices and close the receipt. Leave the remaining $14,400.00 open for the next collection cycle.'
    },
    {
      id: 'CSH-3523', title: 'FX difference above tolerance on CAD settlement', vendor: 'Northern Lights Media', vendorId: 'C-30609',
      entity: '2000', type: 'FX difference', po: 'EFT-22301', invoice: 'RCPT-91650', gr: 'RA-77501',
      amount: 39800, amountUsd: 29100, currency: 'CAD', invoiceDate: '2026-10-29', dueDate: '2026-10-30',
      ageDays: 11, risk: 'Medium', confidence: 80, owner: 'Sofia Tremblay',
      summary: 'A USD invoice was settled in CAD. The FX difference is 2.8%, above the 2% tolerance, and the remittance does not explain the rate.',
      recommendation: 'Apply the cash at the SAP rate, hold the CAD 1,090 variance and request the customer FX confirmation.', action: 'Hold FX variance', rootCause: 'Customer used a retail CAD conversion rate without agreement.',
      findings: ['FX variance 2.8%', 'Tolerance 2.0% · breached', 'No rate explanation'],
      extraLabel: 'FX variance', extraValue: '2.8%',
      evidence: [
        { label: 'Receipt amount', value: 'CA$39,800.00', tone: '', icon: 'banknote' },
        { label: 'Invoice value', value: '$29,100.00', tone: 'green', icon: 'file-text' },
        { label: 'SAP CAD value', value: 'CA$38,710.00', tone: 'green', icon: 'landmark' },
        { label: 'FX difference', value: 'CA$1,090.00 · 2.8%', tone: 'red', icon: 'arrow-left-right' },
        { label: 'Tolerance', value: '2.0% · breached', tone: 'red', icon: 'gauge' },
        { label: 'Rate explanation', value: 'Missing', tone: 'red', icon: 'message-square-warning' }
      ],
      records: [
        { doc: 'Bank receipt', ref: 'EFT-22301', amount: 'CA$39,800.00', status: 'Unapplied', tone: 'amber' },
        { doc: 'Open invoice', ref: '9002301', amount: '$29,100.00', status: 'Open', tone: 'amber' },
        { doc: 'Remittance advice', ref: 'RA-77501', amount: 'CA$39,800.00', status: 'No rate note', tone: 'red' }
      ],
      steps: [
        { title: 'Read unapplied cash queue', tool: 'SAP FI-AR', detail: 'Loaded EFT receipt RCPT-91650 flagged for currency variance.', result: 'FX difference · 2.8%' },
        { title: 'Recompute settlement value', tool: 'SAP currency', detail: 'Compared the CAD receipt with the USD invoice at the SAP rate.', result: 'CA$1,090.00 difference' },
        { title: 'Apply tolerance policy', tool: 'Policy engine', detail: 'Evaluated the difference against the 2% cash tolerance.', result: 'Tolerance breached' },
        { title: 'Draft FX hold', tool: 'Application planner', detail: 'Prepared partial application and customer FX request.', result: 'Variance hold drafted' }
      ],
      draft: 'Customer: Northern Lights Media (C-30609)\nReceipt RCPT-91650 for CA$39,800.00 settles a $29,100.00 invoice. The FX difference is CA$1,090.00 (2.8%), above the 2% tolerance, and the remittance does not explain the rate used.\n\nProposed resolution: apply the receipt at the SAP rate, hold the CA$1,090.00 variance and request the customer FX confirmation. Escalate to collections if the customer does not accept the SAP rate.'
    }
  ]
};
