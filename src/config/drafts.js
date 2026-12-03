// Draft letters and documents for audit and company work. Original wording, written to follow the Nepal
// Standards on Auditing (NSA 210 engagement terms, NSA 505 external confirmations, NSA 580 written
// representations) and the Companies Act 2063 in substance. Review and adapt every draft before signing.
// Each field: [id, label, default]. {client}, {fy}, {date}, {firm} and the field ids are filled in.

export const DRAFTS = [
  {
    id: 'engagement', title: 'Audit engagement letter', from: 'firm', basis: 'NSA 210',
    fields: [['framework', 'Financial reporting framework', 'Nepal Financial Reporting Standards (NFRS)'], ['fee', 'Audit fee (NPR, excluding VAT)', ''], ['contact', 'Addressed to', 'The Board of Directors']],
    body: `{contact}
{client}

Subject: Terms of our engagement as auditors for the year ended Ashadh end {fyEnd} (FY {fy})

1. You have asked us to audit the financial statements of {client} for FY {fy}, comprising the statement of financial position, the statement of profit or loss and other comprehensive income, the statement of changes in equity, the statement of cash flows and the notes. We are pleased to confirm our acceptance and our understanding of this engagement by this letter.

2. Our objective is to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement, whether due to fraud or error, and to issue an auditor's report that includes our opinion. We will conduct the audit in accordance with the Nepal Standards on Auditing, which require us to comply with ethical requirements and to plan and perform the audit to obtain that assurance. Because of the inherent limitations of an audit and of internal control, there is an unavoidable risk that some material misstatements may not be detected, even though the audit is properly planned and performed.

3. Management is responsible for preparing financial statements that give a true and fair view in accordance with {framework} and the Companies Act 2063; for such internal control as it determines is necessary; and for providing us with access to all records, documents and information relevant to the preparation of the financial statements, additional information we may request, and unrestricted access to persons within the entity from whom we consider it necessary to obtain evidence.

4. As part of the audit we will request written confirmation from management of representations made to us in connection with the audit.

5. Our fee for this engagement is NPR {fee}, plus VAT, payable on delivery of the signed report, and out of pocket expenses at cost. The fee assumes that the books, schedules and supporting documents will be ready when fieldwork starts.

6. The form and content of our report may need to be amended in the light of our findings. We will also report matters required by the Companies Act 2063 and any other law applicable to the entity.

Please sign and return a copy of this letter to confirm that it is in accordance with your understanding of the arrangements for our audit.

Yours faithfully,

{signoff}

Acknowledged on behalf of {client}:

Name and designation: ____________________   Signature: ____________   Date: ____________`,
  },
  {
    id: 'representation', title: 'Management representation letter', from: 'client', basis: 'NSA 580',
    fields: [['signatories', 'Signed by', 'Chief Executive Officer and Head of Finance']],
    body: `{firm}
{firmAddress}

Dear Sir,

Representation letter for the audit of the financial statements of {client} for FY {fy}

This letter is provided in connection with your audit of our financial statements for the year ended Ashadh end {fyEnd}, for the purpose of expressing an opinion on whether they give a true and fair view. We confirm, to the best of our knowledge and belief, having made such inquiries as we considered necessary:

1. We have fulfilled our responsibility for the preparation of the financial statements in accordance with the applicable financial reporting framework and the Companies Act 2063; in particular they give a true and fair view.
2. We have provided you with access to all information, records and documents relevant to the financial statements, all additional information you requested, and unrestricted access to persons from whom you wished to obtain evidence.
3. All transactions have been recorded in the accounting records and are reflected in the financial statements.
4. Significant assumptions used in making accounting estimates, including fair values, are reasonable.
5. Related party relationships and transactions have been appropriately accounted for and disclosed.
6. All events after the reporting date that require adjustment or disclosure have been adjusted or disclosed.
7. The effects of uncorrected misstatements are immaterial, individually and in aggregate. A list of them is attached.
8. We have disclosed to you the results of our assessment of the risk that the financial statements may be materially misstated as a result of fraud, and all information about fraud or suspected fraud that we are aware of.
9. We have disclosed all known instances of non compliance or suspected non compliance with laws and regulations, including tax laws, and all known actual or possible litigation and claims.
10. The entity has satisfactory title to all assets, and there are no liens or encumbrances on them except as disclosed.

Yours faithfully,

For {client}

{signatories}

Date: {date}`,
  },
  {
    id: 'confirmation', title: 'Balance confirmation request', from: 'client', basis: 'NSA 505',
    fields: [['party', 'Party name and address', ''], ['kind', 'Balance type', 'receivable from you'], ['amount', 'Balance as per our books (NPR)', ''], ['asat', 'As at', '']],
    body: `{party}

Dear Sir or Madam,

Confirmation of balance as at {asat}

Our auditors, {firm}, are auditing our financial statements. Please confirm directly to them the balance {kind} as at {asat}, which according to our books is NPR {amount}.

If the balance agrees, please sign the confirmation below. If it does not agree, please give the balance as per your records and the details of the difference. Kindly send your reply directly to our auditors by email to {firmEmail}, or by post to {firmAddress}, and not to us.

This is not a request for payment.

Yours faithfully,

For {client}
Authorised signatory

........................................................................................................

To {firm}: We confirm that the balance as at {asat} is NPR ______________, receivable from / payable to {client}.

Name: ______________  Designation: ______________  Signature and seal: ______________  Date: ________`,
  },
  {
    id: 'bank', title: 'Bank confirmation request', from: 'client', basis: 'NSA 505',
    fields: [['bank', 'Bank and branch', ''], ['asat', 'As at', '']],
    body: `The Branch Manager
{bank}

Dear Sir or Madam,

Request for confirmation to our auditors as at {asat}

Our auditors, {firm}, are auditing our financial statements. Please provide directly to them, as at {asat}, the following information about all our relationships with your bank, and charge any fee to our account:

1. Balances of all accounts (current, savings, call, fixed deposits, margin), with account numbers and interest rates.
2. Loans, overdrafts and other facilities: limits, balances, interest rates, repayment terms and accrued interest.
3. Securities, guarantees, letters of credit and other contingent liabilities, and any assets held as collateral.
4. Names of authorised signatories on each account.

Please send the reply directly to our auditors by email to {firmEmail}.

Yours faithfully,

For {client}
Authorised signatory (as per the bank mandate)`,
  },
  {
    id: 'board-accounts', title: 'Board minute: approval of financial statements', from: 'client', basis: 'Companies Act 2063',
    fields: [['meeting', 'Meeting number and date', ''], ['place', 'Place', 'Registered office'], ['chair', 'Chaired by', ''], ['agmdate', 'Proposed AGM date', '']],
    body: `Minutes of the meeting of the Board of Directors of {client}

Meeting: {meeting}
Place: {place}
Chair: {chair}

Present: as per the attendance register. The quorum being present, the chair opened the meeting.

Decision 1: Approval of the financial statements for FY {fy}
The audited financial statements for the year ended Ashadh end {fyEnd}, together with the auditor's report of {firm}, were presented and discussed. It was resolved that the financial statements be approved, that any two directors be authorised to sign them on behalf of the board, and that they be placed before the annual general meeting.

Decision 2: Directors' report
It was resolved that the directors' report for FY {fy} be approved for presentation to the annual general meeting.

Decision 3: Annual general meeting
It was resolved that the annual general meeting be held on {agmdate}, and that the company secretary or an authorised director issue the notice to shareholders as required by the Companies Act 2063 and the Articles.

Decision 4: Appointment of auditor
It was resolved to recommend to the annual general meeting the appointment of the auditor for the next fiscal year and the fixing of remuneration.

There being no other business, the meeting was closed with thanks to the chair.

Signed: ______________ (Chair)    ______________ (Director)`,
  },
  {
    id: 'agm-notice', title: 'Notice of annual general meeting', from: 'client', basis: 'Companies Act 2063',
    fields: [['agmdate', 'Date and time', ''], ['venue', 'Venue', ''], ['agmno', 'Meeting number', 'Annual']],
    body: `Notice of the {agmno} General Meeting of {client}

Notice is given that the {agmno} General Meeting of the company will be held as follows:

Date and time: {agmdate}
Venue: {venue}

Agenda
1. To discuss and approve the directors' report for FY {fy}.
2. To discuss and approve the audited financial statements for FY {fy}, with the auditor's report.
3. To appoint the auditor for the next fiscal year and fix the remuneration.
4. Other matters, if any.

Shareholders may appoint a proxy by depositing the proxy form at the registered office within the time set by the Articles. The financial statements and the reports are available for inspection at the registered office.

By order of the Board
{client}
Date: {date}`,
  },
  {
    id: 'consent', title: "Auditor's consent to appointment", from: 'firm', basis: 'Companies Act 2063 and ICAN Code of Ethics',
    fields: [['contact', 'Addressed to', 'The Board of Directors']],
    body: `{contact}
{client}

Subject: Consent to act as auditor for FY {fy}

We refer to your proposal to appoint us as auditors of {client} for FY {fy}. We confirm that:

1. We consent to the appointment, subject to its approval as required by the Companies Act 2063 and the Articles.
2. The firm and the proprietor hold valid registration and Certificate of Practice from The Institute of Chartered Accountants of Nepal (Firm No. 1421, Membership No. 2358, COP No. 1596).
3. We are not disqualified from appointment under the Companies Act 2063, and we are independent of the company under the ICAN Code of Ethics.
4. Where a previous auditor exists, we will communicate with them before accepting, as the Code of Ethics requires.

Yours faithfully,

{signoff}`,
  },
  {
    id: 'previous-auditor', title: 'Letter to the previous auditor', from: 'firm', basis: 'ICAN Code of Ethics',
    fields: [['previous', 'Previous auditor (name and address)', '']],
    body: `{previous}

Dear Colleague,

Subject: Proposed appointment as auditor of {client} for FY {fy}

We have been approached by {client} to act as its auditor for FY {fy}. Before we accept, we shall be grateful if you would let us know whether there are any professional or other reasons, of which we should be aware, why we should not accept this appointment, and whether your fees for past services have been settled.

We would appreciate your reply within seven days.

Yours faithfully,

{signoff}`,
  },
  {
    id: 'itr-extension', title: 'Request to extend the income tax return date', from: 'client', basis: 'Income Tax Act 2058',
    fields: [['office', 'Tax office', 'Inland Revenue Office, '], ['pan', 'PAN of the taxpayer', ''], ['reason', 'Reason', 'the audit of the accounts for the year is in progress and will be completed shortly']],
    body: `The Chief Tax Officer
{office}

Subject: Request for extension of time to file the income tax return for FY {fy}

We, {client} (PAN {pan}), request an extension of time to file our income tax return for FY {fy}, as {reason}.

We undertake to file the return, with the audited financial statements, within the extended period allowed. [Preparer: confirm the current extension rules and the online request process on the IRD portal, then delete this line.]

Yours faithfully,

For {client}
Authorised signatory
Date: {date}`,
  },
];
