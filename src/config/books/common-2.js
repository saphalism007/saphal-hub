// Entries every business uses, part 2: TDS to reopening. Original wording.
import { book } from '../../lib/books.js';

const { list, S, I, J } = book();
I('all');

S('tds');
J('tds-deposit', 'TDS deposited with IRD', 'Deposit of all tax withheld in the month.', 'a:TDS deposited:25000',
  'dr tdspay a | cr bank a',
  { x: 'Tax withheld from others is held for the government. Depositing it clears the liability.', tax: 'Deposit and file the e-TDS return by the 25th of the next month; late deposit carries interest under section 119 and a fee under section 117.', ref: 'Income Tax Act 2058, section 90' });
J('tds-received-fee', 'Customer pays your invoice after deducting TDS', 'A client pays your fee net of TDS.', 'a:Invoice excluding VAT:100000; V; T:service-vat',
  'dr bank a*(1+v/100)-a*t/100 | dr advtax a*t/100 | cr debtors a*(1+v/100)',
  { x: 'Tax deducted by a customer is your advance tax: a credit you claim against your own income tax at year end.', tip: 'Check that the customer has deposited it in your PAN on the IRD portal before claiming.' });
J('tds-interest-received', 'Bank interest received net of TDS', 'Interest credited on a deposit.', 'a:Gross interest:40000; T:interest-other',
  'dr bank a-a*t/100 | dr advtax a*t/100 | cr interestinc a',
  { x: 'Interest is income in full; the tax deducted is an advance tax credit for an entity.', tax: 'For a natural person the 6% deducted by a bank is a final tax, not a credit.' });
J('tds-contract-paid', 'Contract payment with TDS', 'Payment to a contractor for work over NPR 50,000.', 'a:Contract amount excluding VAT:500000; V; T:contract',
  'dr repairs a | dr vatin a*v/100 | cr tdspay a*t/100 | cr creditors a*(1+v/100)-a*t/100',
  { x: 'Withholding on contracts is 1.5% of the amount before VAT.', ref: 'Income Tax Act 2058, section 89' });
J('tds-meeting-fee', 'Board meeting fee paid', 'Directors or committee members paid a sitting fee.', 'a:Meeting fees:30000; T:meeting',
  'dr legal a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Meeting fees are an expense of the company.', tax: '15% final withholding on meeting fees.' });
J('tds-vehicle-rent', 'Vehicle hire from a VAT registered company', 'A hired vehicle for business use.', 'a:Hire charge excluding VAT:40000; V; T:vehicle-rent',
  'dr travel a | dr vatin a*v/100 | cr tdspay a*t/100 | cr bank a*(1+v/100)-a*t/100',
  { x: 'Vehicle hire is a running cost; TDS is on the hire before VAT.' });
J('tds-nonresident', 'Payment to a non resident for services', 'A foreign consultant is paid for work in Nepal.', 'a:Fee in NPR:300000; r:Withholding rate:15:%',
  'dr legal a | cr tdspay a*r/100 | cr bank a-a*r/100',
  { x: 'Payments to non residents for services carry final withholding unless a tax treaty gives a lower rate.', tax: 'Check the treaty and keep a tax residence certificate if a lower rate is used. Reverse charge VAT also applies.', ref: 'Income Tax Act 2058, section 88' });
J('tds-short-interest', 'Interest on late TDS deposit', 'TDS deposited after the due date.', 'a:Interest:1500',
  'dr taxinterest a | cr bank a',
  { x: 'Interest on late deposit is an expense of the business, not part of the tax deducted from others.', tax: 'Not deductible (section 21).' });

S('tax');
J('advance-tax-pay', 'Advance tax instalment paid', 'Instalments in Poush, Chaitra and Ashadh.', 'a:Instalment paid:150000',
  'dr advtax a | cr bank a',
  { x: 'Advance tax is a prepayment of the year\'s income tax, so it is an asset until set off.', tax: 'Instalments reach 40%, 70% and 100% of the estimated tax by the end of Poush, Chaitra and Ashadh.', ref: 'Income Tax Act 2058, section 94' });
J('tax-provision', 'Income tax provided for the year', 'Year end: current tax on taxable income.', 'p:Taxable income:2000000; r:Tax rate:25:%',
  'dr taxexp p*r/100 | cr taxpay p*r/100',
  { x: 'Current tax is the tax on this year\'s taxable income, which differs from accounting profit because of add backs and tax deductions.', tax: 'Income tax itself is never deductible.', ref: 'Income Tax Act 2058, Schedule 1' });
J('tax-setoff', 'Advance tax and TDS set off against tax payable', 'Closing: credits offset against the liability.', 'a:Credits available:420000',
  'dr taxpay a | cr advtax a',
  { x: 'TDS deducted by customers and advance instalments are credits against the year\'s tax.', ref: 'Income Tax Act 2058, section 93' });
J('tax-balance-pay', 'Balance income tax paid with the return', 'Remaining tax paid when filing.', 'a:Tax paid:80000',
  'dr taxpay a | cr bank a',
  { x: 'Clears the remaining current tax liability.' });
J('tax-refund', 'Income tax refund received', 'IRD refunds excess tax.', 'a:Refund received:50000',
  'dr bank a | cr advtax a',
  { x: 'A refund recovers excess advance tax; it is not income.' });
J('tax-interest-advance', 'Interest on short payment of advance tax', 'Instalments were less than required.', 'a:Interest under section 118:12000',
  'dr taxinterest a | cr taxpay a',
  { x: 'Interest for short paid instalments is a charge for late payment.', tax: 'Not deductible (section 21).', ref: 'Income Tax Act 2058, section 118' });
J('tax-assessment', 'Additional tax on assessment', 'IRD amends the return and raises extra tax for a past year.', 't:Extra tax:100000; i:Interest and penalty:30000',
  'dr taxexp t | dr taxinterest i | cr taxpay t+i',
  { x: 'Extra tax for an earlier year is income tax expense of the year it is assessed (unless it corrects a material error, which is restated). Interest and penalty are shown separately.' });
J('tax-prior-under', 'Under provision of tax for the previous year', 'Last year\'s tax turned out higher than provided.', 'a:Shortfall:25000',
  'dr taxexp a | cr taxpay a',
  { x: 'Small differences from last year\'s estimate are adjusted in this year\'s tax expense as a prior year adjustment.' });
J('dt-liability', 'Deferred tax liability created', 'Tax depreciation runs ahead of book depreciation.', 'd:Taxable temporary difference:400000; r:Tax rate:25:%',
  'dr dtexp d*r/100 | cr dtl d*r/100',
  { x: 'When tax deductions come earlier than book expenses, less tax is paid now and more later. NAS 12 records that future tax as a liability.' });
J('dt-asset', 'Deferred tax asset created', 'Provisions not yet deductible for tax.', 'd:Deductible temporary difference:300000; r:Tax rate:25:%',
  'dr dta d*r/100 | cr dtexp d*r/100',
  { x: 'Expenses booked now but deductible later (gratuity, ECL, warranties) reduce future tax. Record the asset only if future taxable profit is probable.' });
J('tax-presumptive', 'Presumptive tax paid by a small taxpayer', 'A small business pays a fixed or turnover based tax.', 'a:Tax paid:7500',
  'dr taxexp a | cr bank a',
  { x: 'Small taxpayers under the presumptive scheme pay a fixed amount or a rate on turnover instead of computing profit.', ref: 'Income Tax Act 2058, section 4(4)', verify: true });

S('assets');
J('asset-buy', 'Machinery bought with VAT', 'A fixed asset bought on credit.', 'a:Cost excluding VAT:1000000; V',
  'dr plant a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'An asset used over more than one year is capitalised at cost, including transport, installation and testing.', tax: 'Added to tax pool D (15%).', mis: 'Charging an asset purchase to repairs or expenses.' });
J('asset-installation', 'Installation and transport of a new asset', 'Costs to bring an asset into working condition.', 'a:Installation cost:60000',
  'dr plant a | cr bank a',
  { x: 'Costs needed to make an asset ready for use are part of its cost (NAS 16).' });
J('asset-vehicle-loan', 'Vehicle bought on hire purchase or vehicle loan', 'A vehicle financed by the bank.', 'c:Vehicle cost:4000000; d:Down payment:1200000',
  'dr vehicle c | cr bank d | cr loan c-d',
  { x: 'The vehicle is recorded at full cost; the financed part is a loan.', tax: 'VAT on private passenger vehicles is generally not claimable; check the VAT Act list.' });
J('cwip-add', 'Spending on capital work in progress', 'Building or plant under construction.', 'a:Amount spent:2500000',
  'dr cwip a | cr bank a',
  { x: 'Costs of an asset still being built are held in capital work in progress and are not depreciated yet.' });
J('cwip-capitalise', 'Capital work in progress completed', 'The building is ready for use.', 'a:Total cost transferred:8000000',
  'dr building a | cr cwip a',
  { x: 'When the asset is ready for its intended use, it moves to property, plant and equipment and depreciation starts.' });
J('borrowing-cost-cap', 'Interest capitalised on a qualifying asset', 'Interest on a loan used to build an asset.', 'a:Interest during construction:300000',
  'dr cwip a | cr interestpay a',
  { x: 'NAS 23 requires borrowing costs directly attributable to a qualifying asset to be added to its cost until it is ready.' });
J('depreciation', 'Depreciation for the year', 'Year end: wear and tear on assets.', 'a:Depreciation:250000',
  'dr depn a | cr accdep a',
  { x: 'Depreciation spreads an asset\'s cost over its useful life. The asset is shown net of accumulated depreciation.', tax: 'Book depreciation is added back; Schedule 2 pool depreciation is deducted instead.' });
J('asset-sale', 'Asset sold, gain or loss', 'An old asset is sold.', 'c:Original cost:500000; d:Accumulated depreciation:300000; s:Sale price excluding VAT:250000; V',
  'dr bank s*(1+v/100) | dr accdep d | cr plant c | cr vatout s*v/100 | cr gainasset s-(c-d)',
  { x: 'Remove the asset\'s cost and accumulated depreciation; the difference between the sale price and carrying amount is a gain or loss. A negative result flips the last line to a debit (a loss).', tax: 'For tax, the sale price reduces the pool balance (Schedule 2).' });
J('asset-scrap', 'Asset scrapped with no value', 'A fully damaged asset is written off.', 'c:Cost:150000; d:Accumulated depreciation:120000',
  'dr accdep d | dr gainasset c-d | cr computer c',
  { x: 'The remaining carrying amount is a loss.' });
J('asset-revalue', 'Land revalued upwards', 'Land is revalued under the revaluation model.', 'a:Increase in value:2000000',
  'dr land a | cr ocigain a',
  { x: 'Under NAS 16, a revaluation gain goes to other comprehensive income and builds the revaluation reserve. It is not profit.', tax: 'Unrealised gains are not taxed; a deferred tax liability may arise.' });
J('asset-impair', 'Impairment of an asset', 'An asset\'s recoverable amount falls below its carrying amount.', 'a:Impairment loss:200000',
  'dr impairexp a | cr accdep a',
  { x: 'NAS 36 requires the asset to be written down to its recoverable amount.', tax: 'Not deductible until realised.' });
J('intangible-buy', 'Software licence bought', 'Accounting or ERP software with a multi year licence.', 'a:Cost:300000',
  'dr intang a | cr bank a',
  { x: 'Software that gives benefit over several years is an intangible asset, amortised over its useful life.' });
J('amortisation', 'Amortisation of intangibles', 'Year end: spreading the cost of software or licences.', 'a:Amortisation:60000',
  'dr amort a | cr accamort a',
  { x: 'Amortisation is depreciation for intangible assets.' });
J('lease-start', 'Lease recognised under NFRS 16', 'A multi year office lease begins.', 'a:Present value of lease payments:2400000',
  'dr rou a | cr leaseliab a',
  { x: 'NFRS 16 puts most leases on the balance sheet: a right of use asset and a lease liability.', tip: 'Small entities using NFRS for SMEs may simply expense rent.' });
J('lease-payment', 'Lease rent paid under NFRS 16', 'Monthly or yearly lease payment.', 'p:Payment:300000; i:Interest part:180000; T:rent',
  'dr leaseliab p-i | dr leaseint i | cr tdspay p*t/100 | cr bank p-p*t/100',
  { x: 'Each payment is part interest and part repayment of the lease liability.', tax: 'For tax, the rent paid is deductible as rent; the book split creates a deferred tax difference.' });
J('lease-rou-depn', 'Depreciation of the right of use asset', 'Year end.', 'a:Depreciation:400000',
  'dr depn a | cr accdep a',
  { x: 'The right of use asset is depreciated over the lease term.' });
J('insurance-claim-asset', 'Insurance claim for a damaged asset', 'A vehicle damaged in an accident is claimed.', 'c:Carrying amount lost:300000; k:Claim accepted:250000',
  'dr claimrec k | dr lossevent c-k | cr vehicle c',
  { x: 'The damaged asset is removed. The accepted claim is a receivable; the uninsured part is a loss.' });

S('inventory');
J('stock-closing', 'Closing stock recorded (periodic system)', 'Year end physical count valued.', 'o:Opening stock:600000; c:Closing stock:750000',
  'dr stock c-o | cr changeinv c-o',
  { x: 'Under the periodic system purchases go to expense during the year. At year end the change in stock adjusts cost of sales: an increase reduces it, a decrease increases it.', tax: 'Stock is valued at cost or market value, whichever is lower (section 15).' });
J('cogs-perpetual', 'Cost of goods sold (perpetual system)', 'Goods leave the store on a sale.', 'a:Cost of goods sold:70000',
  'dr cogs a | cr stock a',
  { x: 'Under the perpetual system inventory is updated on each sale and the cost is charged at once.' });
J('purchase-perpetual', 'Purchase straight into inventory (perpetual)', 'Goods received into store.', 'a:Cost excluding VAT:100000; V',
  'dr stock a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'With a perpetual system purchases go directly to the inventory account.' });
J('stock-writedown', 'Stock written down to net realisable value', 'Old or damaged stock worth less than cost.', 'a:Write down:40000',
  'dr lossstock a | cr stock a',
  { x: 'NAS 2: inventory is carried at the lower of cost and net realisable value.' });
J('stock-shortage', 'Stock shortage found in a count', 'The physical count is less than the books.', 'a:Shortage at cost:15000',
  'dr lossstock a | cr stock a',
  { x: 'Unexplained shortages are a loss. Investigate before writing off.', tax: 'Normal losses are deductible; losses from theft by staff may need a police report to support the claim.' });
J('stock-surplus', 'Stock surplus found in a count', 'More stock than the records show.', 'a:Surplus at cost:5000',
  'dr stock a | cr lossstock a',
  { x: 'A surplus usually means an earlier recording error. Correct it and find the cause.' });
J('stock-samples', 'Goods given as free samples', 'Stock distributed for promotion.', 'a:Cost of samples:10000',
  'dr advert a | cr purchases a',
  { x: 'Free samples are a promotion cost taken out of purchases at cost.' });
J('stock-fire', 'Stock lost in a fire, insurance claim', 'Goods destroyed and a claim lodged.', 'c:Cost of stock lost:500000; k:Claim admitted:400000',
  'dr claimrec k | dr lossevent c-k | cr purchases c',
  { x: 'Remove the destroyed goods at cost; the insured part becomes a claim receivable and the rest is a loss.' });

S('bank');
J('cash-deposit', 'Cash deposited into the bank', 'Daily takings banked.', 'a:Cash deposited:80000',
  'dr bank a | cr cash a',
  { x: 'A transfer between two cash accounts; total cash is unchanged.' });
J('cash-withdraw', 'Cash withdrawn from the bank for office use', 'A cheque cashed for petty expenses.', 'a:Cash withdrawn:20000',
  'dr cash a | cr bank a',
  { x: 'Another transfer between cash accounts.' });
J('bank-transfer', 'Transfer between two bank accounts', 'Money moved from one bank to another.', 'a:Amount transferred:500000',
  'dr bank a | cr bank a',
  { x: 'Use separate ledgers for each bank in practice. The entry only moves money between them.' });
J('bank-charges', 'Bank charges and SMS fees', 'Charges debited by the bank.', 'a:Charges:850',
  'dr bankcharge a | cr bank a',
  { x: 'Bank charges are expenses. Book them from the bank statement during reconciliation.' });
J('bank-interest-credit', 'Interest credited on a savings account', 'Small interest added by the bank.', 'a:Gross interest:5000; T:interest-other',
  'dr bank a-a*t/100 | dr advtax a*t/100 | cr interestinc a',
  { x: 'Found during bank reconciliation; book it with the TDS credit.' });
J('wallet-settle', 'Wallet or QR collections settled to bank', 'eSewa, Khalti or Fonepay balance transferred.', 'a:Collections:50000; c:Gateway charge:500',
  'dr bank a-c | dr bankcharge c | cr wallet a',
  { x: 'Collections first sit in the wallet. Settlement moves them to the bank net of charges.' });
J('fd-open', 'Fixed deposit opened for 6 months', 'Surplus money placed in a fixed deposit.', 'a:Deposit:1000000',
  'dr fdlong a | cr bank a',
  { x: 'A deposit longer than 3 months is a financial asset, not a cash equivalent.' });
J('fd-mature', 'Fixed deposit matures with interest', 'Deposit and interest return to the bank account.', 'a:Principal:1000000; i:Gross interest:40000; T:interest-other',
  'dr bank a+i-i*t/100 | dr advtax i*t/100 | cr fdlong a | cr interestinc i',
  { x: 'The principal comes back and the interest is income, with the TDS as a tax credit.' });

S('fx');
J('lc-margin', 'LC opened with margin', 'A letter of credit opened for an import.', 'm:Margin deposited:500000; c:LC commission:15000',
  'dr lcmargin m | dr bankcharge c | cr bank m+c',
  { x: 'The margin is money held by the bank, so it is an asset. LC charges are part of the import cost or a bank charge.', tip: 'Many traders add LC charges to the cost of the goods; both are acceptable if consistent.' });
J('import-goods', 'Imported goods cleared at customs', 'Goods arrive and customs duty and VAT are paid.', 'g:Invoice value in NPR:2000000; d:Customs duty:300000; V; m:Margin adjusted:500000',
  'dr purchases g | dr customs d | dr vatin (g+d)*v/100 | cr lcmargin m | cr creditors g-m | cr bank d+(g+d)*v/100',
  { x: 'Customs duty is part of the cost of the goods. VAT paid at customs is input tax claimable with the customs declaration (pragyapan patra).', ref: 'Customs Act 2082; VAT Act 2052, section 17' });
J('import-pay', 'Foreign supplier paid at a different rate', 'The bank pays the supplier; the rate has moved.', 'b:Booked liability in NPR:1500000; p:Amount paid in NPR:1530000',
  'dr creditors b | dr fxgain p-b | cr bank p',
  { x: 'A foreign currency payable is booked at the rate on the transaction date. Paying at a different rate gives an exchange gain or loss (NAS 21).' });
J('export-receipt', 'Export proceeds received', 'A foreign customer pays; the rate has moved.', 'b:Receivable booked in NPR:1000000; r:Amount received in NPR:1020000',
  'dr bank r | cr debtors b | cr fxgain r-b',
  { x: 'The difference from the booked rate is an exchange gain or loss.' });
J('fx-restate', 'Year end restatement of foreign currency balances', 'Receivables or payables in foreign currency at the closing rate.', 'a:Increase in NPR value of receivables:30000',
  'dr debtors a | cr fxgain a',
  { x: 'Monetary items in foreign currency are retranslated at the closing rate on the reporting date.', tax: 'Unrealised exchange gains and losses are generally taxed when realised. {{verify}}', verify: true });

S('invest');
J('shares-buy', 'Listed shares bought', 'Shares bought through a broker.', 'a:Price paid:200000; c:Broker commission and fees:1000',
  'dr invst a+c | cr bank a+c',
  { x: 'Investments are recorded at cost including transaction costs (except those measured at fair value through profit or loss, where costs are expensed).' });
J('shares-sell', 'Listed shares sold, capital gain', 'Shares sold through a broker; capital gains tax deducted.', 'c:Cost:201000; s:Net sale proceeds:260000; CG:listedEntity',
  'dr bank s-(s-c)*g/100 | dr advtax (s-c)*g/100 | cr invst c | cr gainasset s-c',
  { x: 'The gain is the difference between the net proceeds and cost. The broker deducts capital gains tax and deposits it.', tax: 'Section 95Ka(2) as amended by the Finance Act 2083: listed shares 7.5% (held over 365 days) or 10% for individuals, 10% for resident entities, 25% for others. Unlisted shares: 10% individuals, 15% entities. For a resident entity the tax withheld is a credit against its tax.', ref: 'Income Tax Act 2058, section 95Ka(2)' });
J('dividend-received', 'Dividend received from a company', 'Cash dividend credited after withholding.', 'a:Gross dividend:50000; T:dividend',
  'dr bank a-a*t/100 | dr taxexp a*t/100 | cr divinc a',
  { x: 'Dividend is other income. The 5% withheld is a final tax, so it is shown as tax expense, not a credit.', tax: 'Final withholding (section 92); not included again in taxable income.' });
J('fv-gain', 'Fair value gain on trading shares', 'Year end: listed shares valued at market.', 'a:Increase in market value:25000',
  'dr invst a | cr fvgain a',
  { x: 'Investments held for trading are measured at fair value through profit or loss (NFRS 9).', tax: 'Unrealised gains are not taxed until sale.' });
J('fv-oci', 'Fair value gain on strategic shares (OCI)', 'Long term shares designated at fair value through OCI.', 'a:Increase in fair value:100000',
  'dr invest a | cr ocifv a',
  { x: 'For equity investments designated at fair value through OCI, gains never pass through profit, even when sold.' });
J('loan-given', 'Loan given to another party', 'The business lends money.', 'a:Loan:500000',
  'dr loangiven a | cr bank a',
  { x: 'A loan given is a financial asset.', tip: 'Companies need board approval and must check the Companies Act limits on loans to directors.' });

S('penalty');
J('fine-traffic', 'Traffic fine on a company vehicle', 'Police fine paid by the driver from company money.', 'a:Fine:1500',
  'dr fineexp a | cr cash a',
  { x: 'Fines for breaking the law are an expense in the books when the business bears them.', tax: 'Not deductible: add back in the tax computation (section 21).' });
J('fine-municipal', 'Municipal or regulatory fine', 'A fine from the municipality or a regulator.', 'a:Fine:10000',
  'dr fineexp a | cr bank a',
  { x: 'Recorded as an expense when imposed.', tax: 'Not deductible (section 21).' });
J('fine-ocr', 'OCR late filing fee and penalty', 'Annual return filed late with the Company Registrar.', 'f:Normal fee:1000; p:Late fee and penalty:6000',
  'dr taxesfees f | dr fineexp p | cr bank f+p',
  { x: 'The normal filing fee is an ordinary expense; the late fee is a penalty.', tax: 'The penalty part is not deductible.' });
J('fine-tax', 'Penalty for late income tax return', 'Fee under section 117 for late filing.', 'a:Fee:5000',
  'dr taxinterest a | cr bank a',
  { x: 'Fees and penalties under tax laws are booked separately from the tax itself.', tax: 'Not deductible (section 21).', ref: 'Income Tax Act 2058, section 117' });
J('fine-tax-interest', 'Interest on late payment of income tax', 'Tax paid after the due date.', 'a:Interest under section 119:8000',
  'dr taxinterest a | cr bank a',
  { x: 'Interest for late payment of tax.', tax: 'Not deductible.', ref: 'Income Tax Act 2058, section 119' });
J('fine-ssf', 'Interest or penalty on late SSF deposit', 'SSF deposited after the 15th.', 'a:Interest and penalty:2000',
  'dr fineexp a | cr bank a',
  { x: 'A charge for late deposit is a penalty expense, not part of the employee benefit.' });
J('fine-customs', 'Customs penalty on an import', 'A penalty for misdeclaration or late clearance.', 'a:Penalty:25000',
  'dr fineexp a | cr bank a',
  { x: 'Customs penalties are never part of the cost of the goods.', tax: 'Not deductible.' });
J('fine-contract-ld', 'Liquidated damages deducted by a customer', 'A customer deducts a penalty for late delivery.', 'b:Bill amount:1000000; l:Liquidated damages:50000',
  'dr bank b-l | dr salesret l | cr debtors b',
  { x: 'Contractual penalties for late delivery reduce the transaction price (variable consideration under NFRS 15), so they reduce revenue rather than being a fine.', tax: 'A contractual deduction is not a fine for breaking the law, so it is not caught by section 21.' });
J('fine-employee-recover', 'Fine recovered from the employee responsible', 'The driver repays a traffic fine.', 'a:Recovered:1500',
  'dr salpay a | cr fineexp a',
  { x: 'Recovering the fine from salary reverses the expense.' });
J('fine-provide', 'Provision for a penalty under dispute', 'A penalty is likely to be payable after an appeal.', 'a:Probable penalty:100000',
  'dr fineexp a | cr provision a',
  { x: 'NAS 37: provide when payment is probable and the amount can be estimated; otherwise disclose a contingent liability.' });

S('donation');
J('donation-approved', 'Donation to an approved tax exempt organisation', 'A donation to a body registered as tax exempt with IRD.', 'a:Donation:200000',
  'dr donationexp a | cr bank a',
  { x: 'A donation gives no business return, so it is an expense outside cost of sales.', tax: 'Deductible up to NPR 3 lakh or 5% of adjusted taxable income, whichever is lower (section 12). Keep the exemption certificate and receipt.' });
J('donation-other', 'Donation to a body not tax exempt', 'A contribution to a local club, temple committee or event.', 'a:Donation:25000',
  'dr donationexp a | cr cash a',
  { x: 'Recorded as a donation expense in the books.', tax: 'Not deductible: added back in full.' });
J('donation-pm-fund', 'Contribution to a government relief fund', 'A contribution to a fund the Act names for full deduction.', 'a:Contribution:500000',
  'dr donationexp a | cr bank a',
  { x: 'Some government funds named in the Act are fully deductible.', tax: 'Check section 12Ka and the list of funds in force for the year. {{verify}}', verify: true });
J('donation-in-kind', 'Donation of goods from stock', 'Goods given free to a charity.', 'a:Cost of goods:30000',
  'dr donationexp a | cr purchases a',
  { x: 'Goods given away leave stock at cost.', tax: 'VAT may apply on goods given free; input VAT on them may need reversal. {{verify}}', verify: true });
J('csr-provide', 'CSR fund set aside', 'Year end: 1% of net profit for corporate social responsibility.', 'p:Net profit:5000000; r:CSR share:1:%',
  'dr csrexp p*r/100 | cr csrpay p*r/100',
  { x: 'Industries covered by the Industrial Enterprise Act set aside 1% of annual net profit for CSR.', tax: 'Deductible within the section 12Gha limit when spent as the law allows.', ref: 'Industrial Enterprise Act 2076, section 54', verify: true });
J('csr-spend', 'CSR fund spent', 'Money spent on a CSR programme.', 'a:Amount spent:50000',
  'dr csrpay a | cr bank a',
  { x: 'Spending is charged against the fund already set aside.' });
J('sponsorship', 'Sponsorship of an event', 'A business sponsors a sports event with its logo displayed.', 'a:Sponsorship excluding VAT:100000; V',
  'dr sponsor a | dr vatin a*v/100 | cr bank a*(1+v/100)',
  { x: 'Sponsorship that advertises the business is a selling expense.', tax: 'Deductible as advertising when there is real publicity; without it, treat as donation.' });
J('gift-clients', 'Gifts to clients at festivals', 'Dashain or Tihar gifts to customers.', 'a:Gifts:40000',
  'dr gift a | cr bank a',
  { x: 'Business gifts are a promotion expense.', tax: 'Keep the list of recipients and bills; lavish or personal gifts are not deductible.' });

S('adjust');
J('accrue-expense', 'Expense incurred but not paid (accrual)', 'Year end: electricity for the last month not yet billed.', 'a:Estimated expense:18000',
  'dr utilities a | cr accrued a',
  { x: 'The matching principle puts the cost in the year it relates to.', also: ['reverse-accrual'] });
J('prepaid-expense', 'Expense paid in advance (prepayment)', 'Rent paid for months after year end.', 'a:Rent for next year:120000',
  'dr prepaid a | cr rent a',
  { x: 'The part that relates to next year is moved out of expense and carried as an asset.' });
J('accrue-income', 'Income earned but not received', 'Interest or fees earned up to year end.', 'a:Income earned:25000',
  'dr accrinc a | cr interestinc a',
  { x: 'Income belongs to the year it is earned.' });
J('unearned-income', 'Income received in advance', 'Rent or subscriptions received for next year.', 'a:Amount for next year:60000',
  'dr rentinc a | cr unearned a',
  { x: 'Money received for future periods is a liability until earned.' });
J('ecl-provide', 'Allowance for doubtful debts (expected credit loss)', 'Year end: estimated loss on receivables.', 'a:Allowance needed:45000',
  'dr baddebt a | cr ecl a',
  { x: 'NFRS 9 requires expected credit losses to be provided on receivables, usually with an ageing based matrix.', tax: 'A general provision is not deductible; it creates a deferred tax asset.' });
J('ecl-writeoff', 'Bad debt written off against the allowance', 'A provided debt is finally written off.', 'a:Debt written off:20000',
  'dr ecl a | cr debtors a',
  { x: 'Writing off against an existing allowance has no further effect on profit.' });
J('provision-warranty', 'Warranty provision', 'Year end: expected repairs for goods sold under warranty.', 'a:Provision:35000',
  'dr carriageout a | cr provision a',
  { x: 'A warranty obligation is provided when sales are made (NAS 37). Many entities show it under selling expenses.' });
J('provision-reverse', 'Unused provision written back', 'A provision is no longer needed.', 'a:Amount written back:15000',
  'dr provision a | cr writeback a',
  { x: 'Release unused provisions to income.' });
J('liability-writeback', 'Old creditor balance written back', 'A supplier balance unclaimed for years.', 'a:Balance written back:12000',
  'dr creditors a | cr writeback a',
  { x: 'A liability that will never be paid is written back to income.', tax: 'Taxable as income when written back.' });
J('reclass-advance', 'Debtors with credit balances reclassified', 'Year end: some customers have paid in advance.', 'a:Credit balances:40000',
  'dr debtors a | cr advcust a',
  { x: 'A presentation entry: customers with credit balances are liabilities, not negative receivables (NAS 1 prohibits offsetting).' });
J('depn-month', 'Monthly depreciation in management accounts', 'Month end for monthly profit reports.', 'a:Depreciation for the month:20000',
  'dr depn a | cr accdep a',
  { x: 'Monthly depreciation keeps monthly profit realistic.' });

S('errors');
J('err-wrong-account', 'Correcting a posting to the wrong account', 'Office repairs were posted to furniture.', 'a:Amount:15000',
  'dr repairs a | cr furniture a',
  { x: 'Reverse the wrong account and post to the right one in a single correcting entry.' });
J('err-capital-revenue', 'Asset wrongly charged to expense', 'A laptop was booked as stationery.', 'a:Cost:90000',
  'dr computer a | cr stationery a',
  { x: 'Errors of principle between capital and revenue distort both profit and assets.' });
J('err-suspense-park', 'Difference in the trial balance parked in suspense', 'The trial balance does not agree.', 'a:Difference (debits short):5000',
  'dr suspense a | cr miscinc a',
  { x: 'A suspense account holds an unexplained difference temporarily. Here debits were short, so the difference is debited to suspense against a temporary line. In practice post the opposite side to the account found in error once identified; never leave suspense in the final accounts.' , tip: 'Search for transposed digits (difference divisible by 9), missed postings and one sided entries.' });
J('err-suspense-clear', 'Suspense cleared when the error is found', 'A sale of 5,000 was not posted to the customer.', 'a:Amount:5000',
  'dr debtors a | cr suspense a',
  { x: 'Once the error is found, post the missing side and clear suspense.' });
J('err-omission', 'Transaction missed entirely', 'A purchase invoice was never recorded.', 'a:Invoice excluding VAT:30000; V',
  'dr purchases a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'An omitted transaction is simply recorded now; check the VAT month for the input claim.' });
J('err-prior-period', 'Material prior year error restated', 'An expense of last year was missed.', 'a:Amount:200000',
  'dr retained a | cr accrued a',
  { x: 'NAS 8: material prior period errors are corrected by restating opening retained earnings and comparatives, not through this year\'s profit.' });
J('err-duplicate', 'Duplicate payment entry reversed', 'A supplier payment was entered twice.', 'a:Amount:50000',
  'dr bank a | cr creditors a',
  { x: 'Reverse the second entry so the supplier and bank balances are right.' });

S('closing');
J('close-income', 'Close income accounts to the profit and loss summary', 'Year end: revenue accounts transferred.', 's:Sales:5000000; o:Other income:100000',
  'dr sales s | dr miscinc o | cr pl s+o',
  { x: 'Income accounts are temporary. At year end their balances move to the profit and loss summary so they start next year at nil.' });
J('close-expenses', 'Close expense accounts to the profit and loss summary', 'Year end: expenses transferred.', 'c:Cost of sales:3000000; e:Operating expenses:1200000; t:Income tax:200000',
  'dr pl c+e+t | cr purchases c | cr salary e | cr taxexp t',
  { x: 'Expenses move to the summary the same way. The summary now shows profit (credit balance) or loss (debit balance).' });
J('close-trading', 'Trading account closing (traditional method)', 'Year end: opening stock, purchases and closing stock to the trading account.', 'o:Opening stock:600000; p:Purchases:3000000; c:Closing stock:750000',
  'dr trading o+p | cr stock o | cr purchases p | dr stock c | cr trading c',
  { x: 'The traditional method: opening stock and purchases are debited to the trading account, closing stock is credited to it and becomes the new stock asset. The trading account then shows gross profit, which moves to the profit and loss summary.' });
J('close-profit-company', 'Company: profit to retained earnings', 'Year end: net profit transferred.', 'a:Net profit:600000',
  'dr pl a | cr retained a',
  { x: 'A company\'s profit adds to retained earnings. A loss reduces them.' });
J('close-profit-proprietor', 'Proprietor: profit to capital', 'Year end: net profit added to the owner\'s capital.', 'a:Net profit:600000',
  'dr pl a | cr capital a',
  { x: 'For a sole trader the profit belongs to the owner and increases capital.' });
J('close-loss', 'Loss for the year transferred', 'The year ends in a loss.', 'a:Net loss:150000',
  'dr retained a | cr pl a',
  { x: 'A loss reduces retained earnings (or capital).', tax: 'A tax loss can be carried forward for the years allowed under section 20.' });
J('close-drawings', 'Drawings closed to capital', 'Year end: total drawings deducted from capital.', 'a:Drawings for the year:300000',
  'dr capital a | cr drawings a',
  { x: 'Drawings are collected during the year and reduce capital at closing.' });
J('close-dividend', 'Dividend declared closed to retained earnings', 'Year end.', 'a:Dividend declared:800000',
  'dr retained a | cr divdecl a',
  { x: 'Dividends are appropriations of retained earnings.' });
J('close-general-reserve', 'Transfer to general reserve', 'The board sets aside profit as a reserve.', 'a:Transfer:200000',
  'dr retained a | cr genres a',
  { x: 'A transfer within equity; total equity does not change.' });

S('reopen');
J('reverse-accrual', 'Reversing last year\'s accrual', 'First day of the new year.', 'a:Accrued expense reversed:18000',
  'dr accrued a | cr utilities a',
  { x: 'Reversing entries let the actual bill be booked normally when it arrives, without double counting. The expense line will net to the real cost of the new year.' });
J('reverse-prepaid', 'Prepaid expense charged in the new year', 'New year: last year\'s prepayment becomes this year\'s expense.', 'a:Prepayment:120000',
  'dr rent a | cr prepaid a',
  { x: 'The prepayment carried forward is now used up and becomes an expense.' });
J('reverse-unearned', 'Income received in advance earned in the new year', 'New year: the advance becomes income.', 'a:Amount:60000',
  'dr unearned a | cr rentinc a',
  { x: 'The liability is released as the income is earned.' });
J('reopen-balances', 'Opening balances brought forward', 'First day of the new year: closing balances become opening balances.', 'b:Bank:520000; d:Debtors:410000; s:Stock:750000; c:Creditors:300000',
  'dr bank b | dr debtors d | dr stock s | cr creditors c | cr capital b+d+s-c',
  { x: 'Only balance sheet accounts carry forward. Every income and expense account starts at nil. Most software does this automatically when a new fiscal year is opened.' });

export default list;
