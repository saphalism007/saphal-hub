// Entries every business uses, part 1: opening the books to VAT. Original wording.
// J(id, title, when, vars, lines, { x: explanation, tax, tip, mis: common mistake, ref, cf, verify })
import { book } from '../../lib/books.js';

const { list, S, I, J } = book();
I('all');

S('opening');
J('open-capital-cash', 'Owner brings capital in cash or bank', 'A proprietor or partner puts money into the business to start it.', 'a:Capital introduced:1000000',
  'dr bank a | cr capital a',
  { x: 'The business is a separate accounting unit from its owner. Money the owner puts in is owed back to the owner, so it is shown as capital, not income. The bank balance goes up and the owner\'s claim on the business goes up by the same amount.', tip: 'Deposit capital through the bank so there is a trail. Keep a capital introduction letter or partnership deed copy with the voucher.', mis: 'Recording capital as sales or other income. Capital never passes through profit or loss.' });
J('open-capital-assets', 'Owner brings capital in assets', 'The owner hands over a vehicle, computer or furniture to the business.', 'a:Vehicle at fair value:1500000; c:Computer at fair value:120000',
  'dr vehicle a | dr computer c | cr capital a+c',
  { x: 'Assets brought in by the owner are recorded at their fair value on the date they are introduced. The capital account rises by the total value.', tip: 'Get a valuation or keep the purchase bill. Transfer registration (for a vehicle, the blue book) to the business name when the law requires.', mis: 'Recording the owner\'s original purchase price years ago instead of the fair value today.' });
J('open-share-capital', 'Company issues shares at par', 'A private or public company receives share money and allots shares.', 'a:Share money received:5000000',
  'dr bank a | cr sharecap a',
  { x: 'Share capital is the owners\' stake in a company. Money received for allotted shares is credited to share capital at par value.', tip: 'Allot shares by a board decision and update the share register and OCR records within the time allowed.', ref: 'Companies Act 2063' });
J('open-share-premium', 'Company issues shares at a premium', 'Shares of NPR 100 are issued at a higher price.', 'n:Number of shares:10000; f:Face value:100; p:Issue price:150',
  'dr bank n*p | cr sharecap n*f | cr sharepremium n*(p-f)',
  { x: 'Only the face value goes to share capital. The excess over face value is share premium, a capital reserve that can only be used as the Companies Act allows (for example bonus shares or writing off issue expenses).', ref: 'Companies Act 2063, section 29' , verify: true });
J('open-share-app', 'Share application money received before allotment', 'Money arrives before the shares are allotted.', 'a:Application money:2000000',
  'dr bank a | cr shareapp a',
  { x: 'Until shares are allotted the money is not share capital. It sits in share application money pending allotment, shown within equity when it is non refundable, and moves to share capital on allotment.', tip: 'Allot promptly. Long pending application money raises questions in the audit and with OCR.' });
J('open-share-allot', 'Shares allotted against application money', 'The board allots shares to applicants.', 'a:Application money adjusted:2000000',
  'dr shareapp a | cr sharecap a',
  { x: 'On allotment the pending balance becomes share capital. No cash moves.' });
J('open-calls-arrear', 'Calls in arrears on partly paid shares', 'A shareholder has not paid a call made by the company.', 'c:Call money due:500000; u:Unpaid by shareholders:50000',
  'dr bank c-u | dr callsarrear u | cr sharecap c',
  { x: 'Share capital is credited with the full call. The unpaid part is shown as calls in arrears and deducted from share capital in the balance sheet.' });
J('open-balances', 'Opening entry from last year\'s balance sheet', 'Starting a new set of books with balances brought forward.', 'b:Bank:450000; d:Customers:300000; s:Stock:600000; f:Furniture (net):200000; c:Suppliers:250000; l:Bank loan:400000',
  'dr bank b | dr debtors d | dr stock s | dr furniture f | cr creditors c | cr loan l | cr capital b+d+s+f-c-l',
  { x: 'Every asset is debited and every liability credited with its closing balance from last year. The difference is the owner\'s capital (or share capital plus retained earnings for a company). Income and expense accounts never appear in an opening entry because they were closed last year.', tip: 'Tie the opening entry to the audited balance sheet line by line before posting anything else.', mis: 'Bringing forward last year\'s sales or expenses. Only balance sheet accounts carry forward.' });
J('open-preop', 'Pre operating expenses before the business starts', 'Registration, legal, feasibility and set up costs before operations begin.', 'a:Expenses paid:250000',
  'dr preop a | cr bank a',
  { x: 'Under NFRS, costs of starting a business that do not create an asset are expensed when incurred. Costs that are part of building an asset (for example site preparation) go to that asset instead.', tax: 'For tax, check whether the cost must be capitalised under Schedule 2 before claiming it in full.' });
J('open-registration', 'Company registration and OCR fees', 'Fees paid to the Office of the Company Registrar and for the PAN or VAT registration.', 'a:Fees paid:35000',
  'dr taxesfees a | cr bank a',
  { x: 'Government fees for registration are an expense of the period. They are not income tax.', tip: 'Keep the OCR receipt; it also proves the date of incorporation.' });
J('open-deposit', 'Security deposit paid for office rent or utilities', 'A refundable deposit paid to a landlord, electricity authority or for a tender.', 'a:Deposit paid:200000',
  'dr deposit a | cr bank a',
  { x: 'A refundable deposit is an asset: the business expects it back. It is never an expense unless it is forfeited.', mis: 'Charging the rent deposit to rent expense.' });

S('finance');
J('loan-received', 'Term loan received from a bank', 'A bank disburses a loan into the business account.', 'a:Loan disbursed:3000000',
  'dr bank a | cr loan a',
  { x: 'A loan is a liability. The bank balance goes up and the amount owed to the bank goes up. Nothing touches profit until interest is charged.', tip: 'Split the loan at year end into the part due within 12 months (current) and the rest (non current).' });
J('loan-fee', 'Loan processing fee paid', 'The bank charges a service fee on disbursement.', 'a:Processing fee:30000',
  'dr interestexp a | cr bank a',
  { x: 'Under NFRS 9 the fee is strictly part of the effective interest rate and spread over the loan. Smaller entities often expense it at once when the effect is not material.', tax: 'Deductible as a cost of borrowing used in the business (section 14).' });
J('loan-interest', 'Interest on a bank loan', 'The bank debits monthly or quarterly interest.', 'a:Interest charged:27500',
  'dr interestexp a | cr bank a',
  { x: 'Interest is the cost of using borrowed money, so it is a finance cost in profit or loss.', tax: 'Deductible when the loan is used to earn business income (section 14). Interest on money used for personal purposes is not deductible.', mis: 'Charging interest on a loan taken to build an asset to profit or loss. During construction it is added to the asset under NAS 23.' });
J('loan-repay', 'Loan instalment paid (principal and interest)', 'An EMI covers part principal and part interest.', 'e:EMI paid:85000; i:Interest part:27500',
  'dr loan e-i | dr interestexp i | cr bank e',
  { x: 'Only the interest part is an expense. The principal part reduces the liability. Use the bank\'s repayment schedule to split each instalment.', mis: 'Charging the whole EMI to expense.' });
J('loan-interest-accrue', 'Interest accrued but not yet charged', 'At year end interest for the last month has not been debited by the bank.', 'a:Interest for the period:27500',
  'dr interestexp a | cr interestpay a',
  { x: 'The accrual basis records the cost in the year it belongs to, even if the bank debits it later.' });
J('loan-reclass', 'Current portion of a term loan', 'Year end: instalments due in the next 12 months are reclassified.', 'a:Principal due within 12 months:600000',
  'dr loan a | cr loancur a',
  { x: 'NAS 1 requires liabilities due within 12 months to be shown as current. This is a presentation entry; the total owed does not change.' });
J('od-use', 'Payment made from an overdraft account', 'An overdraft facility is used to pay a supplier.', 'a:Payment:400000',
  'dr creditors a | cr od a',
  { x: 'An overdraft is a short term borrowing. Paying from it increases the amount owed to the bank.' });
J('owner-loan', 'Loan from the owner or a director', 'A director lends money to the company.', 'a:Loan received:1000000',
  'dr bank a | cr dirloan a',
  { x: 'For a company, a director\'s loan is a liability, not capital. For a proprietorship there is no legal difference between the owner and the business, so money from the owner is usually capital.', tip: 'Have a loan agreement and board decision. Interest paid to a director is deductible only at an arm\'s length rate, and TDS applies.' });
J('drawings-cash', 'Owner withdraws cash for personal use', 'A proprietor takes money for household spending.', 'a:Amount withdrawn:50000',
  'dr drawings a | cr bank a',
  { x: 'Drawings reduce the owner\'s capital. They are never an expense of the business.', tax: 'Personal spending is not deductible (section 21).', mis: 'Booking household bills, children\'s school fees or personal travel as business expenses.' });
J('drawings-goods', 'Owner takes goods for personal use', 'The proprietor takes stock home.', 'a:Cost of goods taken:20000',
  'dr drawings a | cr purchases a',
  { x: 'Goods taken by the owner reduce purchases (or stock) at cost and increase drawings.', tax: 'Under the VAT Act, goods taken for personal use are a taxable supply; charge output tax on their value. {{verify}}' , verify: true });
J('partner-interest-capital', 'Interest on partners\' capital', 'A partnership deed allows interest on capital.', 'a:Interest on capital:60000',
  'dr pl a | cr partcur a',
  { x: 'Interest on capital is an appropriation of profit between partners, not an expense of the firm. It is passed through the profit and loss appropriation (here the profit and loss summary) at closing.', ref: 'Partnership Act 2020 and the partnership deed' });
J('partner-salary', 'Salary to a partner', 'The deed gives a working partner a monthly salary.', 'a:Partner salary for the year:600000',
  'dr pl a | cr partcur a',
  { x: 'A partner is an owner, not an employee. A salary to a partner is an appropriation of profit, credited to the partner\'s current account.', tax: 'For tax, a partner\'s share of profit is taxed in the partner\'s hands; check the firm\'s treatment with the deed and the Act.', verify: true });
J('partner-share', 'Profit shared among partners', 'Closing: remaining profit divided in the profit sharing ratio.', 'p:Profit to share:900000; r:Partner A share:60:%',
  'dr pl p | cr partcur p*r/100 | cr capital p-p*r/100',
  { x: 'After interest and salary, the balance of profit is credited to partners in their agreed ratio. Here Partner A\'s share goes to the current account and Partner B\'s to capital to show both options; most firms use current accounts for both.' });
J('dividend-declare', 'Dividend declared by a company', 'The annual general meeting approves a cash dividend.', 'a:Dividend declared:800000; t:Tax withheld on dividend:5:%',
  'dr divdecl a | cr divpay a-a*t/100 | cr tdspay a*t/100',
  { x: 'A dividend is a distribution of profit to shareholders, recorded in the statement of changes in equity, never in profit or loss. Withholding tax on dividend is deducted and deposited by the company.', tax: '5% final withholding on dividend paid by a resident company (section 88).', ref: 'Income Tax Act 2058, section 88; Companies Act 2063, section 182' });
J('dividend-pay', 'Dividend paid to shareholders', 'The company pays the approved dividend.', 'a:Dividend paid:760000',
  'dr divpay a | cr bank a',
  { x: 'Payment settles the liability created when the dividend was declared.' });
J('bonus-share', 'Bonus shares issued from retained earnings', 'Profits are capitalised by issuing free shares.', 'a:Bonus shares issued:2000000',
  'dr retained a | cr sharecap a',
  { x: 'Bonus shares move reserves into share capital. No cash moves and total equity does not change.', tax: 'Bonus shares are treated as dividend for withholding purposes; withhold 5% on their value. {{verify}}', verify: true });
J('debenture-issue', 'Debentures issued', 'A company raises long term borrowing through debentures.', 'a:Debentures issued:10000000',
  'dr bank a | cr debenture a',
  { x: 'Debentures are borrowings. Interest on them is a finance cost.' });

S('purchase');
J('purchase-cash', 'Cash purchase of goods, VAT invoice', 'Goods bought for resale and paid immediately.', 'a:Amount excluding VAT:100000; V',
  'dr purchases a | dr vatin a*v/100 | cr bank a*(1+v/100)',
  { x: 'Goods for resale go to purchases (periodic system) or straight to inventory (perpetual system). VAT on a valid tax invoice is recoverable, so it is an asset, not a cost.', tax: 'Payments above the cash limit must be by bank or cheque to be deductible.' });
J('purchase-credit', 'Credit purchase of goods, VAT invoice', 'Goods bought from a VAT registered supplier on credit.', 'a:Amount excluding VAT:100000; V',
  'dr purchases a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'The supplier becomes a creditor for the full invoice including VAT. Input VAT is claimed in the return for the month of the invoice.', ref: 'VAT Act 2052, section 17' });
J('purchase-novat', 'Purchase from a supplier not registered for VAT', 'Goods or services bought from a PAN only supplier.', 'a:Amount paid:40000',
  'dr purchases a | cr bank a',
  { x: 'With no VAT invoice there is no input tax to claim; the whole amount is the cost.', tip: 'Insist on a PAN bill. Purchases without PAN bills above the set limit can be disallowed.' });
J('purchase-return', 'Goods returned to a supplier', 'Damaged or wrong goods sent back.', 'a:Value excluding VAT:15000; V',
  'dr creditors a*(1+v/100) | cr purret a | cr vatin a*v/100',
  { x: 'A return reverses part of the purchase and the input VAT claimed on it. The supplier owes less.', tip: 'Get the supplier\'s credit note and adjust the input tax in that month.' });
J('purchase-advance', 'Advance paid to a supplier', 'Money paid before goods are received.', 'a:Advance paid:200000',
  'dr advsup a | cr bank a',
  { x: 'An advance is an asset until the goods arrive. It is not a purchase yet.' });
J('purchase-advance-adjust', 'Goods received against an advance', 'The supplier delivers goods and adjusts the advance.', 'a:Amount excluding VAT:200000; V; p:Advance adjusted:200000',
  'dr purchases a | dr vatin a*v/100 | cr advsup p | cr creditors a*(1+v/100)-p',
  { x: 'The purchase is recorded on delivery. The advance is cleared and any balance is owed to the supplier.' });
J('supplier-pay', 'Payment to a supplier', 'A creditor is paid by cheque or bank transfer.', 'a:Amount paid:113000',
  'dr creditors a | cr bank a',
  { x: 'Paying a supplier settles a liability. No expense arises at payment because the purchase was recorded earlier.' });
J('discount-received', 'Cash discount received from a supplier', 'The supplier allows a discount for paying early.', 'i:Invoice amount:113000; d:Discount:2000',
  'dr creditors i | cr bank i-d | cr discrec d',
  { x: 'A cash discount for early payment is other income. A trade discount shown on the invoice is simply a lower purchase price and is never recorded separately.' });
J('freight-in', 'Freight paid on purchases', 'Transport charges to bring goods to the shop or warehouse.', 'a:Freight:12000; T:transport',
  'dr freightin a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Costs of bringing goods to their present location are part of the cost of inventory (NAS 2), shown in cost of sales.', tax: 'Deduct TDS on transport services: 2.5% when the transporter is not VAT registered, 1.5% when registered.' });

S('sales');
J('sale-cash', 'Cash sale with VAT', 'Goods or services sold for cash.', 'a:Sale value excluding VAT:100000; V',
  'dr cash a*(1+v/100) | cr sales a | cr vatout a*v/100',
  { x: 'Revenue is recognised when control of the goods passes to the customer (NFRS 15). VAT collected belongs to the government, so it is a liability, not income.', mis: 'Recording the VAT inclusive amount as sales.' });
J('sale-credit', 'Credit sale with VAT', 'Goods sold on credit to a customer.', 'a:Sale value excluding VAT:200000; V',
  'dr debtors a*(1+v/100) | cr sales a | cr vatout a*v/100',
  { x: 'The customer owes the full invoice including VAT. Output VAT is due in the month of the invoice even if the customer has not paid.', ref: 'VAT Act 2052, section 6 (time of supply)' });
J('sale-exempt', 'Sale of VAT exempt goods or services', 'Selling items in the VAT Act exemption schedule.', 'a:Sale value:80000',
  'dr debtors a | cr sales a',
  { x: 'Exempt supplies carry no output VAT. Input VAT on purchases used for exempt supplies cannot be claimed and becomes part of cost.' });
J('sale-export-zero', 'Export sale, zero rated', 'Goods exported out of Nepal.', 'a:Export value in NPR:500000',
  'dr debtors a | cr sales a',
  { x: 'Exports are zero rated: VAT is charged at 0% and input VAT on related purchases is still recoverable.', ref: 'VAT Act 2052, section 9 and Schedule 2' });
J('sales-return', 'Goods returned by a customer', 'A customer sends goods back.', 'a:Value excluding VAT:20000; V',
  'dr salesret a | dr vatout a*v/100 | cr debtors a*(1+v/100)',
  { x: 'A sales return reduces revenue and the output VAT on the original sale. Issue a credit note referring to the original invoice.' });
J('customer-receipt', 'Payment received from a customer', 'A debtor pays an invoice.', 'a:Amount received:226000',
  'dr bank a | cr debtors a',
  { x: 'Collecting a receivable swaps one asset for another. Revenue was recorded when the sale was made.' });
J('discount-allowed', 'Cash discount allowed to a customer', 'A customer pays early and takes a discount.', 'i:Invoice amount:113000; d:Discount:2000',
  'dr bank i-d | dr discallowed d | cr debtors i',
  { x: 'A settlement discount is an expense (or, under NFRS 15, a reduction of revenue when expected at the time of sale).' });
J('customer-advance', 'Advance received from a customer', 'A customer pays before delivery.', 'a:Advance received:300000',
  'dr bank a | cr advcust a',
  { x: 'Money received before the goods or service is delivered is a contract liability. It becomes revenue only when the business performs.', tax: 'For VAT, an advance can trigger the time of supply; check the invoice timing. {{verify}}', verify: true });
J('customer-advance-adjust', 'Delivery against a customer advance', 'Goods delivered and the advance adjusted.', 'a:Sale value excluding VAT:300000; V; p:Advance adjusted:300000',
  'dr advcust p | dr debtors a*(1+v/100)-p | cr sales a | cr vatout a*v/100',
  { x: 'Revenue is recognised on delivery. The advance is cleared and any balance becomes a receivable.' });
J('cheque-dishonour', 'Customer\'s cheque dishonoured', 'A cheque deposited earlier bounces.', 'a:Cheque amount:50000; c:Bank charge:200',
  'dr debtors a+c | cr bank a+c',
  { x: 'The receipt is reversed, so the customer owes the money again. Any bank charge can be recovered from the customer.', tip: 'Cheque dishonour is a criminal offence in Nepal; keep the bank\'s return memo.' });
J('bad-debt-writeoff', 'Bad debt written off', 'A customer cannot pay after every recovery effort.', 'a:Amount written off:30000',
  'dr baddebt a | cr debtors a',
  { x: 'A debt that cannot be collected is no longer an asset. It is written off to profit or loss (or against the allowance if one exists).', tax: 'Deductible only when written off after every reasonable recovery effort has failed.' });
J('bad-debt-recover', 'Bad debt recovered later', 'A written off customer pays.', 'a:Amount recovered:10000',
  'dr bank a | cr badrecovery a',
  { x: 'The debt was removed earlier, so the money is income now.', tax: 'Taxable when recovered to the extent it was deducted earlier (section 25).' });

S('expense');
J('rent-pay', 'Office rent paid to an individual landlord', 'Monthly rent for the office or shop.', 'a:Rent for the month:60000; T:rent',
  'dr rent a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Rent is an operating expense. A business tenant deducts 10% TDS and deposits it in the landlord\'s name.', tax: '10% TDS on rent (section 88); deposit by the 25th of the next month.' });
J('rent-pay-vat', 'Rent paid to a VAT registered landlord', 'The landlord issues a VAT invoice.', 'a:Rent excluding VAT:100000; V; T:rent',
  'dr rent a | dr vatin a*v/100 | cr tdspay a*t/100 | cr bank a*(1+v/100)-a*t/100',
  { x: 'VAT on rent is recoverable with a tax invoice. TDS is on the rent before VAT.' });
J('utilities', 'Electricity, water and internet bills', 'Monthly utility bills paid.', 'a:Bills excluding VAT:15000; V',
  'dr utilities a | dr vatin a*v/100 | cr bank a*(1+v/100)',
  { x: 'Utilities are running costs of the period. VAT on internet and telephone bills is recoverable with a tax invoice. Check each bill: electricity and drinking water bills may carry no VAT.', verify: true });
J('repairs', 'Repairs and maintenance', 'Servicing equipment or repairing the office.', 'a:Repair bill excluding VAT:25000; V',
  'dr repairs a | dr vatin a*v/100 | cr bank a*(1+v/100)',
  { x: 'Repairs that keep an asset working are expenses. Work that improves the asset or extends its life is capitalised.', tax: 'For tax, repairs above 7% of the pool\'s opening written down value are added to the pool (section 16).' });
J('stationery', 'Printing and stationery', 'Office supplies bought.', 'a:Amount excluding VAT:8000; V',
  'dr stationery a | dr vatin a*v/100 | cr cash a*(1+v/100)',
  { x: 'Small consumables are expensed when bought.' });
J('travel', 'Travel and conveyance', 'Staff travel for business.', 'a:Travel bills:12000',
  'dr travel a | cr cash a',
  { x: 'Business travel is an expense. Keep tickets and a short purpose note.', tax: 'Travel between home and office is personal and not deductible.' });
J('insurance-prepaid', 'Annual insurance premium paid in advance', 'A one year policy paid at the start.', 'a:Premium for 12 months:120000',
  'dr prepaid a | cr bank a',
  { x: 'The premium covers future months, so it is first an asset and is expensed month by month (or at year end for the expired part).', also: ['insurance-expire'] });
J('insurance-expire', 'Expired part of prepaid insurance', 'Month or year end: the used part becomes an expense.', 'a:Expired portion:90000',
  'dr insurance a | cr prepaid a',
  { x: 'Only the part of the premium that relates to the period is an expense; the rest stays prepaid.' });
J('legal-fee', 'Legal or professional fee to a VAT registered firm', 'A lawyer, consultant or auditor bills the business.', 'a:Fee excluding VAT:50000; V; T:service-vat',
  'dr legal a | dr vatin a*v/100 | cr tdspay a*t/100 | cr bank a*(1+v/100)-a*t/100',
  { x: 'Professional fees are administrative expenses. TDS applies to the fee before VAT.', tax: '1.5% TDS for a VAT registered payee; 15% if not registered.' });
J('audit-fee-accrue', 'Audit fee provided at year end', 'The audit for the year is billed after year end.', 'a:Audit fee excluding VAT:60000',
  'dr auditfee a | cr accrued a',
  { x: 'The audit relates to the year being closed, so its cost is accrued in that year.' });
J('advert', 'Advertising and promotion', 'A newspaper, online or FM advertisement.', 'a:Bill excluding VAT:40000; V',
  'dr advert a | dr vatin a*v/100 | cr bank a*(1+v/100)',
  { x: 'Advertising is a selling expense of the period it runs in.' });
J('commission-paid', 'Commission paid to an agent', 'An individual agent earns commission on sales.', 'a:Commission:30000; T:commission',
  'dr commission a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Commission is a selling expense.', tax: '15% TDS on commission paid to a resident (section 88).' });
J('fuel', 'Fuel for business vehicles', 'Petrol or diesel bills.', 'a:Fuel bill excluding VAT:10000; V',
  'dr fuel a*(1+v/100) | cr cash a*(1+v/100)',
  { x: 'Fuel is a running cost. VAT on petrol for vehicles cannot be claimed as input tax, so the VAT stays in the cost.', tax: 'VAT Rules 2053, Rule 41 denies credit for petrol for vehicles, beverages, alcohol and entertainment. A business whose main trade is selling fuel gets full credit.', ref: 'VAT Rules 2053, Rule 41' });
J('taxes-fees', 'Municipal business tax, house and land tax, renewals', 'Local taxes and licence renewals paid.', 'a:Amount paid:15000',
  'dr taxesfees a | cr bank a',
  { x: 'These are taxes on property or permission to trade, not taxes on profit, so they are ordinary expenses.', tax: 'Deductible, unlike income tax.' });
J('software', 'Software subscription', 'Accounting or office software paid yearly.', 'a:Subscription:24000',
  'dr software a | cr bank a',
  { x: 'A subscription for the year is an expense of that year. Spread it when it covers two accounting years.', tax: 'Payment to a foreign provider can attract VAT on reverse charge and TDS; see Foreign currency.' });
J('petty-imprest', 'Petty cash float set up', 'Cash given to the office assistant for small expenses.', 'a:Float:10000',
  'dr petty a | cr bank a',
  { x: 'Moving money from bank to petty cash is a transfer between two cash accounts.' });
J('petty-topup', 'Petty cash spent and topped up', 'The petty cash book is reviewed and the float restored.', 'r:Refreshments:2500; s:Stationery:1500; t:Local travel:2000',
  'dr staffwelfare r | dr stationery s | dr travel t | cr bank r+s+t',
  { x: 'Under the imprest system the expenses are booked when the float is topped up by exactly what was spent.' });

S('payroll');
J('salary-ssf', 'Monthly salary with SSF and salary TDS', 'Payroll for the month for staff enrolled in SSF.', 'g:Gross salary:60000; b:Basic salary:40000; x:Salary TDS:2500; SSF',
  'dr salary g | dr ssfexp b*er/100 | cr ssfpay b*(er+ee)/100 | cr tdspay x | cr salpay g-b*ee/100-x',
  { x: 'The employer\'s 20% of basic is an extra cost to the business. The employee\'s 11% is deducted from salary. Both go to the SSF. Salary tax withheld is paid to IRD. The net is owed to the employee.', tax: 'SSF contributors get the 1% social security tax waived. Deposit SSF by the 15th of the next month and salary TDS by the 25th.', ref: 'Contribution Based Social Security Act 2074; Income Tax Act section 87' });
J('salary-pay', 'Net salary paid to staff', 'Salaries transferred to staff bank accounts.', 'a:Net salary paid:51100',
  'dr salpay a | cr bank a',
  { x: 'Paying salary settles the amount owed to staff.', tax: 'Monthly remuneration above NPR 1 lakh must be paid through a bank to be deductible.' });
J('ssf-deposit', 'SSF contributions deposited', 'Deposit of both shares to the Social Security Fund.', 'a:Amount deposited:12400',
  'dr ssfpay a | cr bank a',
  { x: 'Settles the SSF liability created in the payroll entry.', tip: 'Late deposit carries interest; check the SSF portal receipt each month.' });
J('salary-advance', 'Salary advance to an employee', 'An employee takes an advance against salary.', 'a:Advance:20000',
  'dr advstaff a | cr bank a',
  { x: 'An advance is a receivable from the employee, recovered from future salary.' });
J('salary-advance-recover', 'Advance recovered from salary', 'Monthly deduction from salary.', 'a:Recovered this month:5000',
  'dr salpay a | cr advstaff a',
  { x: 'Reduces the net salary payable and the advance outstanding.' });
J('festival-allowance', 'Festival allowance (Dashain bonus)', 'One month\'s basic salary paid before the main festival.', 'a:Festival allowance:40000; x:TDS on allowance:1000',
  'dr staffwelfare a | cr tdspay x | cr bank a-x',
  { x: 'The Labour Act requires one month\'s basic salary as festival allowance. It is employment income and part of the salary tax computation.', ref: 'Labour Act 2074, section 39' , verify: true });
J('bonus-provide', 'Staff bonus provided at year end', 'Covered employers set aside a share of profit as bonus.', 'p:Net profit before bonus:2000000; r:Bonus rate:10:%',
  'dr bonusexp p*r/100 | cr bonuspay p*r/100',
  { x: 'The Bonus Act requires covered employers to distribute 10% of net profit as bonus. It is an employee benefit expense of the year the profit is earned.', tax: 'Deductible in the year provided, under the IRD practice shown in the NAS 12 examples. {{verify}}', ref: 'Bonus Act 2030, section 5', verify: true });
J('bonus-pay', 'Staff bonus paid', 'Bonus distributed to staff.', 'a:Bonus:200000; x:TDS:20000',
  'dr bonuspay a | cr tdspay x | cr bank a-x',
  { x: 'Bonus is employment income for staff; withhold salary tax on it.' });
J('gratuity-provide', 'Gratuity and leave provided', 'Year end provision for staff not in SSF.', 'g:Gratuity for the year:80000; l:Leave encashment:30000',
  'dr gratexp g+l | cr gratpay g | cr leavepay l',
  { x: 'Benefits earned this year but paid on leaving are provided now (NAS 19).', tax: 'A provision is deductible only when paid or deposited into an approved fund.' });
J('staff-welfare', 'Staff tea, snacks and medical', 'Day to day staff welfare costs.', 'a:Amount:6000',
  'dr staffwelfare a | cr petty a',
  { x: 'Staff welfare is an employee benefit expense.' });

S('vat');
J('vat-setoff', 'Monthly VAT set off', 'Month end: output VAT less input VAT.', 'o:Output VAT:130000; i:Input VAT:91000',
  'dr vatout o | cr vatin i | cr vatpay o-i',
  { x: 'The VAT payable to IRD is the difference between VAT collected and VAT paid. If input exceeds output, the last line flips to a debit: credit carried forward.', ref: 'VAT Act 2052, sections 17 and 19' });
J('vat-deposit', 'VAT deposited with IRD', 'Payment of VAT per the monthly return.', 'a:VAT paid:39000',
  'dr vatpay a | cr bank a',
  { x: 'Settles the VAT liability. File the return and pay by the 25th of the next month.' });
J('vat-credit-cf', 'Excess input VAT carried forward', 'Input exceeds output for the month.', 'o:Output VAT:50000; i:Input VAT:80000',
  'dr vatout o | dr vatcf i-o | cr vatin i',
  { x: 'The excess is carried to the next period. A refund can be claimed after the period set in the VAT Act, or earlier by exporters.' });
J('vat-reverse-charge', 'VAT on import of services (reverse charge)', 'A foreign provider bills a service used in Nepal.', 'a:Service value in NPR:200000; V',
  'dr software a | dr vatin a*v/100 | cr bank a | cr vatpay a*v/100',
  { x: 'The Nepali buyer charges VAT on itself for services bought from abroad and pays it to IRD. The same amount can usually be claimed as input tax in the same return.', ref: 'VAT Act 2052, section 8(2)' });
J('vat-blocked', 'Input VAT not claimable', 'VAT on items where credit is denied, such as some vehicles or entertainment.', 'a:Bill excluding VAT:50000; V',
  'dr gift a*(1+v/100) | cr bank a*(1+v/100)',
  { x: 'Where the VAT Act denies credit, the VAT is part of the cost of the item.', ref: 'VAT Act 2052, section 17' });
J('vat-withheld', 'VAT withheld by a government customer', 'A government office deposits part of the VAT directly.', 'a:Invoice value excluding VAT:1000000; V; w:Share deposited by customer:30:%',
  'dr bank a*(1+v/100)-a*v/100*w/100 | dr vatwh a*v/100*w/100 | cr debtors a*(1+v/100)',
  { x: 'The customer deposits part of your VAT in your name. You still report full output VAT and claim the deposited part as paid.', ref: 'VAT Rules 2053, Rule 6Ga', verify: true });
J('vat-penalty', 'Interest and penalty on late VAT', 'VAT return filed or paid late.', 'i:Interest:3000; p:Penalty:2000',
  'dr taxinterest i+p | cr bank i+p',
  { x: 'Interest and penalties are not part of the tax itself and are charged to expenses.', tax: 'Not deductible for income tax (section 21).' });

export default list;
