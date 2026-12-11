// Chart of accounts for the Books by industry section. Each account knows which statement it lands in, so every
// journal line can say where it goes. Format: key|Account name|class|heading in the statement|tax or practice note.
// Classes: CA current asset, NCA non current asset, CL current liability, NCL non current liability, EQ equity,
// FUND fund balance (NGO), REV revenue, OI other income, COS cost of sales, OPX operating expense, FIN finance cost,
// TAX income tax expense, OCI other comprehensive income, TMP closing working account, SUS suspense.
// A trailing c (CAc, NCAc, EQc, REVc, COSc) marks a contra account that reduces its group.
import { RATES } from '../rates.js';

const B = RATES.business;
const lakh = (n) => (n / 100000).toLocaleString('en-IN');

const RAW = `
# Cash and bank
cash|Cash in hand|CA|Cash and cash equivalents|Cash payments above NPR ${B.cashPaymentLimit.toLocaleString('en-IN')} in a day to one person are not deductible where turnover exceeds NPR ${lakh(B.cashTurnoverThreshold)} lakh (Income Tax Act section 21).
petty|Petty cash|CA|Cash and cash equivalents|Keep an imprest float; top it up by the amount spent.
bank|Bank account|CA|Cash and cash equivalents|Reconcile with the bank statement every month.
wallet|Digital wallet (eSewa, Khalti, Fonepay)|CA|Cash and cash equivalents|Wallet settlements carry gateway charges; book them as bank charges.
chq|Cheques in hand|CA|Cash and cash equivalents|
cit|Cash in transit|CA|Cash and cash equivalents|
trustbank|Client trust bank account|CA|Cash and cash equivalents (restricted)|Money that belongs to clients. Disclose as restricted cash.
fdlong|Fixed deposits (more than 3 months)|CA|Other financial assets|Deposits with original maturity over 3 months are not cash equivalents (NAS 7).
od|Bank overdraft|CL|Borrowings|Interest is deductible under section 14 when the money is used in the business.

# Receivables and advances
debtors|Trade receivables (customers)|CA|Trade and other receivables|
billsrec|Bills receivable|CA|Trade and other receivables|
ecl|Allowance for doubtful debts (expected credit loss)|CAc|Trade and other receivables|A general provision is not deductible. A debt is deductible only when written off after every reasonable recovery effort has failed (deemed disposal of a debt obligation).
retrec|Retention money receivable|CA|Trade and other receivables|
unbilled|Contract asset (unbilled revenue)|CA|Contract assets|Work done but not yet billed (NFRS 15).
accrinc|Accrued income (income receivable)|CA|Other current assets|
advsup|Advance to suppliers|CA|Advances and prepayments|
subadv|Mobilisation advance to subcontractors|CA|Advances and prepayments|
advstaff|Staff advances and loans|CA|Loans and advances|
prepaid|Prepaid expenses|CA|Advances and prepayments|
related|Due from related parties|CA|Loans and advances|Disclose under NAS 24. Interest free loans to related parties draw IRD attention.
othrec|Other receivables|CA|Trade and other receivables|
callrec|Capital called from fund investors, not yet received|CA|Trade and other receivables|Only money called is recorded; uncalled commitments are disclosed, not booked.
claimrec|Insurance claim receivable|CA|Other current assets|
grantrec|Grant receivable|CA|Other current assets|
disbrec|Client disbursements recoverable|CA|Trade and other receivables|
codrec|Cash on delivery receivable from couriers|CA|Trade and other receivables|
gatewayrec|Receivable from payment gateways|CA|Trade and other receivables|
clearingrec|Receivable from clearing house|CA|Trade and other receivables|
lcmargin|LC margin and bank guarantee margin|CA|Other current assets|
vatin|VAT receivable (input tax)|CA|Other current assets: VAT|Claim within one year of the invoice date with a valid tax invoice (VAT Act section 17).
vatcf|VAT credit carried forward|CA|Other current assets: VAT|
vatwh|VAT deposited by customers (VAT withheld)|CA|Other current assets: VAT|Claim in the return of the month it was deposited.
advtax|Advance income tax (TDS receivable and instalments)|CA|Current tax assets|Set off against the year's tax at closing (section 93).
dutyrec|Customs and excise refund receivable|CA|Other current assets|
deposit|Security deposits paid|NCA|Other non current assets|Rent, utility and tender deposits. Not an expense.
depgov|Licence deposit with government|NCA|Other non current assets|
loangiven|Loans given|NCA|Loans and advances|
memloan|Loans to members|CA|Loans and advances|
loanloss|Loan loss provision|CAc|Loans and advances|Banks and cooperatives provide by loan ageing under NRB or Department of Cooperatives directives.
intrec|Interest receivable on loans|CA|Other current assets|
custloan|Loans and advances to customers|CA|Loans and advances|Classified by ageing as pass, watch list, substandard, doubtful and loss under NRB directives.
intsusp|Interest suspense (interest not recognised)|CAc|Other current assets|Interest accrued on bad loans is held here, not taken to income, until received.
nrbbal|Balance with Nepal Rastra Bank|CA|Cash and cash equivalents|Includes the cash reserve ratio balance.

# Inventories
stock|Inventory (stock in trade)|CA|Inventories|Value at the lower of cost and net realisable value (NAS 2). Tax: section 15, cost or market value, lower.
rm|Raw materials|CA|Inventories|
wip|Work in progress|CA|Inventories|
fg|Finished goods|CA|Inventories|
stores|Stores, spares and consumables|CA|Inventories|
packing|Packing materials|CA|Inventories|
git|Goods in transit|CA|Inventories|
fuelstock|Fuel stock|CA|Inventories|
medstock|Medicines and medical consumables|CA|Inventories|
fnbstock|Food and beverage stock|CA|Inventories|
propinv|Property held for sale|CA|Inventories|Land and apartments a real estate business builds or buys to sell are inventory, not property, plant and equipment.
bio|Biological assets (livestock, crops)|CA|Biological assets|Measured at fair value less costs to sell (NAS 41).

# Non current assets
land|Land|NCA|Property, plant and equipment|Land is not depreciated.
building|Buildings|NCA|Property, plant and equipment|Tax pool A, 5% diminishing balance.
plant|Plant and machinery|NCA|Property, plant and equipment|Tax pool D, 15%.
furniture|Furniture and fixtures|NCA|Property, plant and equipment|Tax pool B, 25%.
computer|Computers and office equipment|NCA|Property, plant and equipment|Tax pool B, 25%.
vehicle|Vehicles|NCA|Property, plant and equipment|Tax pool C, 20%.
equipment|Construction and site equipment|NCA|Property, plant and equipment|Tax pool D, 15%.
medequip|Medical equipment|NCA|Property, plant and equipment|Tax pool D, 15%.
powerplant|Power plant (civil works, electromechanical, transmission)|NCA|Property, plant and equipment|Depreciate over the licence period or useful life, whichever is shorter.
leasehold|Leasehold improvements|NCA|Property, plant and equipment|Amortise over the lease term.
cwip|Capital work in progress|NCA|Capital work in progress|Not depreciated until the asset is ready for use.
rou|Right of use asset|NCA|Right of use assets|NFRS 16.
intang|Intangible assets (software, licences)|NCA|Intangible assets|
goodwill|Goodwill|NCA|Intangible assets|Not amortised under NFRS; tested for impairment every year.
accdep|Accumulated depreciation|NCAc|Property, plant and equipment|
accamort|Accumulated amortisation|NCAc|Intangible assets|
invprop|Investment property|NCA|Investment property|NAS 40.
invest|Long term investments in shares|NCA|Investments|
invsub|Investment in subsidiaries and associates|NCA|Investments|
invst|Short term investments (listed shares)|CA|Investments|
mfunits|Mutual fund units|CA|Investments|Income of a SEBON approved mutual fund is exempt in the fund (section 10).
invfv|Investments at fair value through profit or loss (portfolio companies)|NCA|Investments|Investment entities and venture capital funds measure their holdings at fair value (NFRS 10 investment entity exception, NAS 28 para 18).
invassoc|Investment in associates (equity method)|NCA|Investments|NAS 28: cost plus share of profit less dividends received.
bond|Bonds and debentures held|NCA|Investments|
dta|Deferred tax asset|NCA|Deferred tax|NAS 12.

# Liabilities
creditors|Trade payables (suppliers)|CL|Trade and other payables|
billspay|Bills payable|CL|Trade and other payables|
accrued|Accrued expenses (expenses payable)|CL|Trade and other payables|
advcust|Advance from customers (contract liability)|CL|Contract liabilities|
unearned|Income received in advance|CL|Contract liabilities|
mobrec|Mobilisation advance received|CL|Contract liabilities|Recovered from running bills as the work proceeds.
retpay|Retention money payable|CL|Trade and other payables|
feeadv|Fees received in advance|CL|Contract liabilities|
caution|Caution money and refundable deposits|CL|Other liabilities|Refundable, so never income until forfeited.
depin|Security deposits received|CL|Other liabilities|
clientmoney|Client money held in trust|CL|Other liabilities|Belongs to the client, not to the firm.
clientpay|Payable to clients|CL|Trade and other payables|
airlinepay|Payable to airlines (BSP and ticketing)|CL|Trade and other payables|
agentpay|Payable to remittance partners and agents|CL|Trade and other payables|
salpay|Salaries payable|CL|Employee benefit obligations|
ssfpay|SSF contributions payable|CL|Employee benefit obligations|Deposit by the 15th of the next month; late deposit carries interest.
bonuspay|Staff bonus payable|CL|Employee benefit obligations|Pay within the period set by the Bonus Act.
gratpay|Gratuity payable|NCL|Employee benefit obligations|
leavepay|Leave encashment provision|NCL|Employee benefit obligations|
svcpay|Service charge payable to staff|CL|Employee benefit obligations|
vatout|VAT payable (output tax)|CL|Other current liabilities: VAT|
vatpay|VAT payable to IRD|CL|Other current liabilities: VAT|Return and payment by the 25th of the next month.
tdspay|TDS payable|CL|Other current liabilities: taxes withheld|Deposit and file e-TDS by the 25th of the next month.
excisepay|Excise duty payable|CL|Other current liabilities: taxes|
taxpay|Income tax payable|CL|Current tax liabilities|
dtl|Deferred tax liability|NCL|Deferred tax|NAS 12.
royaltypay|Royalty payable to government|CL|Other current liabilities|
csrpay|CSR fund payable|CL|Other current liabilities|
divpay|Dividend payable|CL|Other current liabilities|
distpay|Distributions payable to fund unit holders|CL|Other current liabilities|
mgmtfeepay|Management fee payable to the fund manager|CL|Other current liabilities|
carrypay|Carried interest payable to the fund manager|CL|Other current liabilities|Owed only after investors get their capital and the hurdle return.
interestpay|Interest payable|CL|Other current liabilities|
provision|Provisions (claims, warranties, litigation)|CL|Provisions|NAS 37. Deductible only when actually paid, so it creates a deferred tax asset.
loan|Term loan from bank|NCL|Borrowings|
loancur|Current portion of term loan|CL|Borrowings|
stloan|Working capital loan|CL|Borrowings|
dirloan|Loan from owners or directors|NCL|Borrowings|
debenture|Debentures issued|NCL|Borrowings|
leaseliab|Lease liability|NCL|Lease liabilities|NFRS 16.
grantdef|Deferred grant income|NCL|Deferred income|
advdonor|Grant received in advance (unspent)|CL|Deferred income|
memdep|Member savings deposits|CL|Deposits from members|
custdeposit|Customer deposits|CL|Deposits from customers|
coopfund|Cooperative development and other statutory funds payable|CL|Other liabilities|
patronpay|Patronage refund payable to members|CL|Other liabilities|
feepay|Government fees collected from customers (permits, TIMS)|CL|Other liabilities|Collected on behalf of the government; never income.
suspense|Suspense account|SUS|Clear before closing; it must be nil in the final accounts|

# Equity and funds
capital|Capital (proprietor or partners)|EQ|Owners' capital|
drawings|Drawings|EQc|Owners' capital|Personal withdrawals. Never an expense; closed to capital at year end.
partcur|Partners' current accounts|EQ|Owners' capital|
sharecap|Share capital|EQ|Share capital|
shareapp|Share application money pending allotment|EQ|Share capital|
callsarrear|Calls in arrears|EQc|Share capital|
sharepremium|Share premium|EQ|Reserves|
retained|Retained earnings|EQ|Reserves and surplus|
genres|General reserve|EQ|Reserves|
statres|Statutory reserve fund|EQ|Reserves|
regres|Regulatory reserve|EQ|Reserves|Set aside from retained earnings as NRB directs; not distributable.
revres|Revaluation reserve|EQ|Other components of equity|Through other comprehensive income.
fvres|Fair value reserve (OCI)|EQ|Other components of equity|
unitcap|Unit capital of the fund|EQ|Unit capital|Equity for closed end fund units that investors cannot put back; puttable units can be liabilities under NAS 32.
divdecl|Dividend or distribution declared|EQc|Retained earnings|Appropriation of profit, not an expense. Recorded in the statement of changes in equity.
memshare|Member share capital|EQ|Share capital|
genfund|General fund (unrestricted)|FUND|Funds|
restfund|Restricted fund (donor)|FUND|Funds|
capfund|Capital fund (assets bought from grants)|FUND|Funds|

# Income
sales|Sales of goods|REV|Revenue from operations|
salesret|Sales returns and allowances|REVc|Revenue from operations|
servicerev|Service revenue (fees)|REV|Revenue from operations|
contractrev|Contract revenue|REV|Revenue from operations|Taxed on percentage of completion for long term contracts (section 26).
energyrev|Sale of electricity|REV|Revenue from operations|
feerev|Tuition and academic fees|REV|Revenue from operations|
otherfeerev|Admission, exam, transport and hostel fees|REV|Revenue from operations|
feewaiver|Scholarships and fee waivers|REVc|Revenue from operations|
roomrev|Room revenue|REV|Revenue from operations|
fnbrev|Food and beverage revenue|REV|Revenue from operations|
medrev|Hospital and clinic revenue|REV|Revenue from operations|Health services are exempt from VAT (VAT Act Schedule 1).
pharmarev|Pharmacy sales|REV|Revenue from operations|
commrev|Commission income|REV|Revenue from operations|
tourrev|Tour and trekking package revenue|REV|Revenue from operations|
freightrev|Freight and fare revenue|REV|Revenue from operations|
rentrev|Rental revenue (property business)|REV|Revenue from operations|
loaninterest|Interest income on loans|REV|Revenue from operations|Main revenue for banks, finance companies and cooperatives.
grantinc|Grant income|REV|Income|NGO and INGO income, recognised as the grant conditions are met.
donationinc|Donations received|REV|Income|
membershipinc|Membership and service fees|REV|Income|
rentinc|Rental income|OI|Other income|TDS of 10% is deducted by a business tenant.
interestinc|Interest income|OI|Other income|
divrev|Dividend income (investment business)|REV|Revenue from investments|5% withholding on dividend from resident companies is a final tax.
gainrev|Gain on sale of investments (investment business)|REV|Revenue from investments|Capital gains tax withheld at sale is an advance tax for a resident entity.
fvrev|Fair value change on investments (investment business)|REV|Revenue from investments|Unrealised; taxed only when sold.
mgmtfeeinc|Fund management and advisory fees|REV|Revenue|
carryinc|Performance fee and carried interest|REV|Revenue|Recognise only when it is highly probable it will not reverse (NFRS 15 variable consideration).
assocshare|Share of profit of associates|OI|Other income|Equity method. Not taxable; tax follows the dividend actually received.
divinc|Dividend income|OI|Other income|5% final withholding on dividend from resident companies.
gainasset|Gain or loss on sale of assets|OI|Other income|For tax, pool sale proceeds reduce the pool (Schedule 2), not this book gain.
fxgain|Foreign exchange gain or loss|OI|Other income|
discrec|Discount received|OI|Other income|
badrecovery|Bad debts recovered|OI|Other income|Taxable when recovered if the write off was deducted earlier.
writeback|Liabilities and provisions written back|OI|Other income|
fvgain|Fair value gain or loss on investments|OI|Other income|
fvbio|Fair value change of biological assets|OI|Other income|
miscinc|Miscellaneous income|OI|Other income|
ocigain|Revaluation and fair value gains (OCI)|OCI|Other comprehensive income|Shown below profit; never part of profit.
ocifv|Fair value change on equity investments (OCI)|OCI|Other comprehensive income|Never recycled to profit, even on sale; closed to the fair value reserve.

# Cost of sales
purchases|Purchases|COS|Cost of sales|
purret|Purchase returns|COSc|Cost of sales|
cogs|Cost of goods sold|COS|Cost of sales|Used with a perpetual inventory system.
changeinv|Change in inventories|COS|Cost of sales|Opening stock less closing stock, used with a periodic system.
freightin|Carriage and freight inward|COS|Cost of sales|
customs|Customs duty and import charges|COS|Cost of sales|Part of the cost of the goods imported.
matcons|Materials consumed|COS|Cost of sales|
directwage|Direct wages|COS|Cost of sales|
factoryexp|Factory overheads (power, fuel, repairs)|COS|Cost of sales|
subcontract|Subcontract and labour contract costs|COS|Cost of sales|
sitecost|Site and project expenses|COS|Cost of sales|
fnbcost|Food and beverage cost|COS|Cost of sales|
medcost|Medicines and consumables used|COS|Cost of sales|
docfee|Visiting doctor and consultant fees|COS|Cost of sales|TDS applies to the fee paid to each doctor.
ticketcost|Cost of tickets and tour services|COS|Cost of sales|
mediacost|Media buying and event production cost|COS|Cost of sales|
feed|Feed, seeds, fertiliser and veterinary|COS|Cost of sales|
royaltyexp|Royalty to government|COS|Cost of sales|
vehrun|Vehicle running and fleet expenses|COS|Cost of sales|
interestdep|Interest expense on deposits|COS|Cost of sales (interest expense)|For banks and cooperatives interest on deposits is the main cost.

# Operating expenses
salary|Salaries and wages|OPX|Employee benefits expense|Remuneration above NPR 1 lakh a month must be paid through a bank to be deductible (section 21).
ssfexp|Employer SSF contribution|OPX|Employee benefits expense|
bonusexp|Staff bonus|OPX|Employee benefits expense|Bonus Act 2030: 10% of net profit for covered employers.
gratexp|Gratuity and leave expense|OPX|Employee benefits expense|
staffwelfare|Staff welfare, festival allowance and medical|OPX|Employee benefits expense|
training|Training and development|OPX|Administrative expenses|
rent|Rent|OPX|Administrative expenses|Deduct 10% TDS when a business pays rent.
utilities|Electricity, water, phone and internet|OPX|Administrative expenses|
stationery|Printing and stationery|OPX|Administrative expenses|
repairs|Repairs and maintenance|OPX|Administrative expenses|For tax, repairs above 7% of the pool's written down value are added to the pool (section 16).
insurance|Insurance premium|OPX|Administrative expenses|
travel|Travel and conveyance|OPX|Administrative expenses|
fuel|Fuel|OPX|Administrative expenses|
software|Software and subscriptions|OPX|Administrative expenses|
security|Security and housekeeping|OPX|Administrative expenses|
legal|Legal and professional fees|OPX|Administrative expenses|
auditfee|Audit fee|OPX|Administrative expenses|
bankcharge|Bank and gateway charges|OPX|Administrative expenses|
taxesfees|Rates, taxes, renewals and registration fees|OPX|Administrative expenses|House and land tax, business tax to the municipality, OCR and licence renewals. Not income tax.
membership|Membership and subscription fees|OPX|Administrative expenses|
preop|Pre operating and formation expenses|OPX|Administrative expenses|Under NFRS these are expensed. For tax, check whether the cost must be capitalised under Schedule 2 before claiming it in full.
progexp|Programme expenses|OPX|Programme expenditure|NGO spending on the programme itself.
advert|Advertising and promotion|OPX|Selling and distribution|
commission|Commission paid|OPX|Selling and distribution|Deduct 15% TDS on commission to a resident.
brokerage|Brokerage, SEBON and exchange fees on trades|OPX|Administrative expenses|Expensed for investments at fair value through profit or loss; added to cost for others.
depfee|Depository, demat and custody fees|OPX|Administrative expenses|
mgmtfeeexp|Fund management fee|OPX|Administrative expenses|
carryexp|Carried interest to the fund manager|OPX|Administrative expenses|
dealcost|Deal, valuation and due diligence costs|OPX|Administrative expenses|
carriageout|Carriage outward and delivery|OPX|Selling and distribution|
discallowed|Discount allowed|OPX|Selling and distribution|
gift|Gifts, entertainment and business promotion|OPX|Selling and distribution|Keep bills and purpose; personal entertainment is not deductible.
depn|Depreciation|OPX|Depreciation and amortisation|Book depreciation is added back for tax; Schedule 2 depreciation is deducted instead.
amort|Amortisation|OPX|Depreciation and amortisation|
impairexp|Impairment loss|OPX|Other expenses|Not deductible until realised.
baddebt|Bad debts and expected credit loss|OPX|Other expenses|A write off is deductible only after every reasonable recovery effort has failed; a later recovery is income (section 25).
lossstock|Stock shortage, damage and write off|OPX|Other expenses|
lossevent|Loss by fire, theft or accident|OPX|Other expenses|
fineexp|Fines and penalties|OPX|Other expenses|Not deductible: fines and penalties for breaking any law are added back (Income Tax Act section 21).
taxinterest|Interest, late fees and penalties on taxes|OPX|Other expenses|Treated as tax under the tax laws, so not deductible (section 21).
donationexp|Donations|OPX|Other expenses|Deductible only when paid to an approved tax exempt body, up to NPR ${lakh(B.donationCap)} lakh or ${B.donationFraction * 100}% of adjusted taxable income, whichever is lower (section 12).
csrexp|Corporate social responsibility (CSR)|OPX|Other expenses|Industries covered by the Industrial Enterprise Act set aside ${B.csrFraction * 100}% of net profit; deductible within the limit of section 12Gha.
sponsor|Sponsorship|OPX|Selling and distribution|Deductible as advertising when it promotes the business; otherwise treat as donation.
priorexp|Prior period items (small, not restated)|OPX|Other expenses|Material prior period errors are restated through retained earnings (NAS 8).
interestexp|Interest expense|FIN|Finance costs|Deductible under section 14 when the borrowing is used in the business.
leaseint|Interest on lease liabilities|FIN|Finance costs|

# Tax
taxexp|Income tax expense (current)|TAX|Income tax expense|Never deductible for income tax.
dtexp|Deferred tax expense or income|TAX|Income tax expense|

# Closing working accounts
trading|Trading account|TMP|Closing working account|Used only at closing; nil afterwards.
pl|Profit and loss summary|TMP|Closing working account|Collects every income and expense at closing; nil afterwards.
`;

export const ACCOUNTS = {};
export const ACCOUNT_GROUPS = [];
let grp = '';
for (const line of RAW.split('\n')) {
  const t = line.trim();
  if (!t) continue;
  if (t.startsWith('#')) { grp = t.slice(1).trim(); ACCOUNT_GROUPS.push(grp); continue; }
  const [key, name, cls, head, note] = t.split('|');
  ACCOUNTS[key] = { key, name, cls, head, note: note || '', group: grp };
}

export const CASH_KEYS = new Set(['cash', 'petty', 'bank', 'wallet', 'chq', 'cit', 'trustbank', 'nrbbal']);

// Where each class lands. stmt: short code; name: for display.
export const CLASS_INFO = {
  CA: { stmt: 'BS', side: 'dr', kind: 'Asset', part: 'Current assets' },
  CAc: { stmt: 'BS', side: 'cr', kind: 'Contra asset', part: 'Current assets (deduction)' },
  NCA: { stmt: 'BS', side: 'dr', kind: 'Asset', part: 'Non current assets' },
  NCAc: { stmt: 'BS', side: 'cr', kind: 'Contra asset', part: 'Non current assets (deduction)' },
  CL: { stmt: 'BS', side: 'cr', kind: 'Liability', part: 'Current liabilities' },
  NCL: { stmt: 'BS', side: 'cr', kind: 'Liability', part: 'Non current liabilities' },
  EQ: { stmt: 'BS', side: 'cr', kind: 'Equity', part: 'Equity' },
  EQc: { stmt: 'BS', side: 'dr', kind: 'Contra equity', part: 'Equity (deduction)' },
  FUND: { stmt: 'BS', side: 'cr', kind: 'Fund', part: 'Funds' },
  SUS: { stmt: 'SUS', side: 'dr', kind: 'Suspense', part: 'Suspense (must be cleared)' },
  REV: { stmt: 'PL', side: 'cr', kind: 'Income', part: 'Revenue' },
  REVc: { stmt: 'PL', side: 'dr', kind: 'Contra income', part: 'Revenue (deduction)' },
  OI: { stmt: 'PL', side: 'cr', kind: 'Income', part: 'Other income' },
  COS: { stmt: 'PL', side: 'dr', kind: 'Expense', part: 'Cost of sales' },
  COSc: { stmt: 'PL', side: 'cr', kind: 'Contra expense', part: 'Cost of sales (deduction)' },
  OPX: { stmt: 'PL', side: 'dr', kind: 'Expense', part: 'Operating expenses' },
  FIN: { stmt: 'PL', side: 'dr', kind: 'Expense', part: 'Finance costs' },
  TAX: { stmt: 'PL', side: 'dr', kind: 'Expense', part: 'Income tax expense' },
  OCI: { stmt: 'OCI', side: 'cr', kind: 'Income', part: 'Other comprehensive income' },
  TMP: { stmt: 'TMP', side: 'dr', kind: 'Closing account', part: 'Closing working' },
};

export const STATEMENT_NAMES = {
  BS: 'Balance sheet (statement of financial position)',
  PL: 'Profit or loss (income statement)',
  OCI: 'Other comprehensive income',
  TMP: 'Closing working only',
  SUS: 'Suspense, to be cleared',
};
