// Industry entries, part 1: trading, manufacturing, construction, hydropower, services, IT, law firms. Original wording.
import { book } from '../../lib/books.js';

const { list, S, I, J } = book();

// Trading -------------------------------------------------------------
I('trading');
S('purchase');
J('tr-volume-rebate', 'Volume rebate or scheme from a supplier', 'The supplier credits a rebate for reaching a purchase target.', 'a:Rebate excluding VAT:50000; V',
  'dr creditors a*(1+v/100) | cr purchases a | cr vatin a*v/100',
  { x: 'A rebate linked to purchases reduces the cost of goods, not other income (NAS 2). If the supplier issues a credit note with VAT, reduce input tax too.', mis: 'Showing supplier schemes as other income, which overstates both sales margin and cost.' });
J('tr-free-goods', 'Free goods received under a scheme', 'Buy 10 get 1 free from the distributor.', 'a:Invoice value of goods paid for:100000; V',
  'dr purchases a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'Free goods have no separate cost; the price paid covers all units, so the cost per unit falls. Record the quantity in the stock register at nil value.' });
J('tr-git', 'Goods in transit at year end', 'Goods invoiced and dispatched by the supplier but not yet received.', 'a:Invoice excluding VAT:300000; V',
  'dr git a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'When control passed at dispatch, the goods belong to the buyer even while on the road, so they are inventory.' });
S('sales');
J('tr-pos-card', 'Sales by card or QR through a POS terminal', 'Daily card and QR sales.', 'a:Sales excluding VAT:200000; V',
  'dr gatewayrec a*(1+v/100) | cr sales a | cr vatout a*v/100',
  { x: 'Card and QR sales are receivable from the acquiring bank until settled, usually the next day.', also: ['wallet-settle'] });
J('tr-gift-voucher-sell', 'Gift voucher sold', 'A customer buys a shop voucher.', 'a:Voucher value:10000',
  'dr cash a | cr unearned a',
  { x: 'A voucher is a promise of future goods, so it is a contract liability until redeemed.', tax: 'VAT arises when the voucher is redeemed for goods. {{verify}}', verify: true });
J('tr-gift-voucher-redeem', 'Gift voucher redeemed', 'The holder uses the voucher.', 'g:Voucher value used, VAT inclusive:10000; V',
  'dr unearned g | cr sales g/(1+v/100) | cr vatout g-g/(1+v/100)',
  { x: 'Revenue and output VAT are recognised when the goods are handed over.' });
J('tr-loyalty', 'Loyalty points given on a sale', 'Points that customers can redeem later.', 's:Sale excluding VAT:100000; p:Value of points granted:2000; V',
  'dr cash s*(1+v/100) | cr sales s-p | cr unearned p | cr vatout s*v/100',
  { x: 'NFRS 15 treats points as a separate promise: part of the price is deferred until the points are used or expire.' });
J('tr-scrap-sale', 'Sale of cartons and scrap', 'Packing waste sold to a scrap dealer.', 'a:Amount received:3000',
  'dr cash a | cr miscinc a',
  { x: 'Incidental sales outside the main trade are other income.' });
S('inventory');
J('tr-expiry', 'Expired or damaged goods destroyed', 'Goods past expiry removed from stock.', 'a:Cost:25000',
  'dr lossstock a | cr stock a',
  { x: 'Destroyed goods leave inventory as a loss.', tax: 'Keep a destruction record, ideally witnessed, to support the deduction; reverse input VAT if the VAT Act requires. {{verify}}', verify: true });
J('tr-branch-transfer', 'Stock sent to a branch', 'Goods transferred from head office to a branch at cost.', 'a:Cost of goods:200000',
  'dr stock a | cr stock a',
  { x: 'Inside one legal entity a transfer is not a sale. Use separate stock ledgers for each location so the books show where the goods are.' });

// Manufacturing ---------------------------------------------------------
I('manufacturing');
S('purchase');
J('mf-rm-buy', 'Raw materials bought', 'Raw materials received into store.', 'a:Cost excluding VAT:800000; V',
  'dr rm a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'Raw materials are inventory until issued to production.' });
S('ops');
J('mf-rm-issue', 'Raw materials issued to production', 'Materials requisitioned by the factory.', 'a:Cost of materials issued:600000',
  'dr wip a | cr rm a',
  { x: 'Issued materials become part of work in progress. Use FIFO or weighted average cost consistently.' });
J('mf-wages-apply', 'Direct wages charged to production', 'Production workers\' wages for the month.', 'a:Direct wages:250000',
  'dr wip a | cr salpay a',
  { x: 'Wages of workers who make the product are part of the cost of production.' });
J('mf-overhead', 'Factory overheads incurred', 'Power, fuel, repairs and factory staff costs.', 'a:Overheads excluding VAT:180000; V',
  'dr factoryexp a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'Factory overheads are collected first and then absorbed into production at a predetermined rate.' });
J('mf-overhead-absorb', 'Overheads absorbed into work in progress', 'Overheads applied at the budgeted rate.', 'a:Overheads absorbed:170000',
  'dr wip a | cr factoryexp a',
  { x: 'NAS 2 requires fixed production overheads to be absorbed on normal capacity. Unabsorbed overhead from low production is expensed.' });
J('mf-underabsorbed', 'Under absorbed overheads written off', 'Actual overheads exceed the amount absorbed.', 'a:Under absorption:10000',
  'dr cogs a | cr factoryexp a',
  { x: 'The shortfall is charged to cost of sales of the period, not added to stock.' });
J('mf-fg', 'Finished goods completed', 'Production transferred to the finished goods store.', 'a:Cost of goods completed:1000000',
  'dr fg a | cr wip a',
  { x: 'Completed units move out of work in progress at their accumulated cost.' });
J('mf-normal-loss', 'Normal process loss sold as scrap', 'Expected wastage sold.', 'a:Scrap proceeds:15000',
  'dr cash a | cr wip a',
  { x: 'The proceeds of normal loss reduce the cost of good production.' });
J('mf-abnormal-loss', 'Abnormal loss in production', 'Wastage beyond normal levels.', 'a:Cost of abnormal loss:40000',
  'dr lossstock a | cr wip a',
  { x: 'Abnormal losses are not part of inventory cost; they are expensed at once.' });
S('sales');
J('mf-sale-excise', 'Sale of excisable goods', 'Sale of a product subject to excise duty.', 'a:Price excluding excise and VAT:500000; e:Excise rate:10:%; V',
  'dr debtors (a+a*e/100)*(1+v/100) | cr sales a | cr excisepay a*e/100 | cr vatout (a+a*e/100)*v/100',
  { x: 'Excise collected for the government is a liability, not revenue. VAT is charged on the price including excise.', ref: 'Excise Duty Act 2058', verify: true });
J('mf-cogs', 'Cost of finished goods sold', 'Goods dispatched to customers.', 'a:Cost:700000',
  'dr cogs a | cr fg a',
  { x: 'The cost of goods sold moves from finished goods to cost of sales.' });
S('assets');
J('mf-grant-machine', 'Government grant towards machinery', 'A subsidy received for buying plant.', 'a:Grant received:500000',
  'dr bank a | cr grantdef a',
  { x: 'NAS 20: a grant related to an asset is deferred and released to income over the asset\'s life (or deducted from its cost).' });
J('mf-grant-release', 'Deferred grant released to income', 'Year end.', 'a:Release for the year:50000',
  'dr grantdef a | cr miscinc a',
  { x: 'The release matches the depreciation of the asset the grant paid for.' });
S('fx');
J('mf-duty-drawback', 'Duty drawback claimed on export', 'Customs duty on imported inputs refunded on export of the product.', 'a:Duty refundable:60000',
  'dr dutyrec a | cr customs a',
  { x: 'A refund of duty that was part of cost reduces cost of sales.' });

// Construction ----------------------------------------------------------
I('construction');
S('ops');
J('cn-bid-bond', 'Bid security deposited for a tender', 'A bid bond or cash deposit for a public tender.', 'a:Bid security:200000; c:Bank guarantee commission:2000',
  'dr lcmargin a | dr bankcharge c | cr bank a+c',
  { x: 'Bid security returned after award is an asset while held. Guarantee commission is a bank charge.', ref: 'Public Procurement Act 2063' });
J('cn-mob-receive', 'Mobilisation advance received', 'The employer pays an advance against a guarantee.', 'a:Advance received:2000000; c:Guarantee commission:20000',
  'dr bank a-c | dr bankcharge c | cr mobrec a',
  { x: 'A mobilisation advance is money for work not yet done, so it is a contract liability. It is recovered from running bills.' });
J('cn-ipc', 'Running bill (interim payment certificate) from a government employer', 'The engineer certifies a running bill; the office pays after deductions.', 'a:Certified work excluding VAT:5000000; V; r:Retention:5:%; m:Mobilisation recovery:10:%; T:contract; w:VAT share deposited by the office:30:%',
  'dr bank a*(1+v/100)-a*r/100-a*m/100-a*t/100-a*v/100*w/100 | dr retrec a*r/100 | dr mobrec a*m/100 | dr advtax a*t/100 | dr vatwh a*v/100*w/100 | cr contractrev a | cr vatout a*v/100',
  { x: 'A running bill is revenue for work certified. The employer keeps retention money, recovers part of the advance, withholds 1.5% TDS and deposits part of the VAT. Each deduction is booked separately so that nothing is lost.', tax: 'Report full output VAT; claim the VAT share deposited by the office as paid.', ref: 'Income Tax Act section 89; VAT Rules Rule 6Ga', verify: true });
J('cn-unbilled', 'Work done but not yet certified at year end', 'Percentage of completion exceeds bills raised.', 'a:Revenue for work done, not billed:800000',
  'dr unbilled a | cr contractrev a',
  { x: 'NFRS 15 recognises revenue over time as the work is done. Work completed but not yet billed is a contract asset.', tax: 'Long term contracts are taxed on the percentage of completion method (section 26).' });
J('cn-overbilled', 'Billing ahead of work done', 'Bills raised exceed revenue for work performed.', 'a:Excess billing:400000',
  'dr contractrev a | cr advcust a',
  { x: 'When billing runs ahead of work done, the excess is a contract liability.' });
J('cn-foreseeable-loss', 'Provision for a loss making contract', 'Total contract costs are expected to exceed revenue.', 'a:Expected loss:500000',
  'dr sitecost a | cr provision a',
  { x: 'An onerous contract loss is recognised in full as soon as it is expected (NAS 37).' });
J('cn-retention-release', 'Retention money released', 'Retention paid after the defects liability period.', 'a:Retention released:250000',
  'dr bank a | cr retrec a',
  { x: 'Collecting retention clears the receivable.' });
J('cn-escalation', 'Price escalation approved', 'The employer approves a price adjustment for inflation.', 'a:Escalation excluding VAT:300000; V',
  'dr debtors a*(1+v/100) | cr contractrev a | cr vatout a*v/100',
  { x: 'Approved escalation is additional revenue. Unapproved claims are recognised only when it is highly probable they will not reverse.' });
S('purchase');
J('cn-site-material', 'Materials delivered to site', 'Cement, rods and aggregates for a project.', 'a:Cost excluding VAT:1200000; V',
  'dr stores a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'Materials at site but not yet used are inventory of the contract.' });
J('cn-material-used', 'Site materials consumed', 'Month end: materials used in the works.', 'a:Materials used:900000',
  'dr matcons a | cr stores a',
  { x: 'Consumed materials are contract costs.' });
J('cn-subcontract', 'Subcontractor bill with retention and TDS', 'A subcontractor\'s running bill.', 'a:Bill excluding VAT:1000000; V; r:Retention kept:5:%; T:contract',
  'dr subcontract a | dr vatin a*v/100 | cr retpay a*r/100 | cr tdspay a*t/100 | cr creditors a*(1+v/100)-a*r/100-a*t/100',
  { x: 'The main contractor keeps retention from the subcontractor and withholds TDS, mirroring what the employer does to the main contractor.' });
J('cn-sub-mob', 'Mobilisation advance given to a subcontractor', 'Advance paid against the subcontractor\'s guarantee.', 'a:Advance:300000',
  'dr subadv a | cr bank a',
  { x: 'An asset recovered from the subcontractor\'s bills.' });
J('cn-labour-naike', 'Labour paid through a labour contractor (naike)', 'Weekly labour bill paid to a labour group leader.', 'a:Labour bill:150000; T:contract',
  'dr directwage a | cr tdspay a*t/100 | cr cash a-a*t/100',
  { x: 'Labour on site is a direct contract cost.', tax: 'Payments in cash above the cash limit are not deductible; pay through bank where possible and get the contractor\'s PAN.' });
S('assets');
J('cn-equipment', 'Construction equipment bought', 'An excavator or roller purchased.', 'a:Cost excluding VAT:8000000; V',
  'dr equipment a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'Heavy equipment is property, plant and equipment, depreciated over its working life.' });
J('cn-equipment-hire', 'Equipment hired out to another contractor', 'Hire income from idle equipment.', 'a:Hire excluding VAT:200000; V; T:contract',
  'dr bank a*(1+v/100)-a*t/100 | dr advtax a*t/100 | cr miscinc a | cr vatout a*v/100',
  { x: 'Hire of idle equipment is other income for a contractor.' });

// Hydropower ------------------------------------------------------------
I('hydropower');
S('opening');
J('hp-promoter', 'Promoter share capital received', 'Promoters invest equity in the project company.', 'a:Promoter equity:100000000',
  'dr bank a | cr sharecap a',
  { x: 'Equity from promoters funds the project before debt is drawn.' });
J('hp-local-ipo', 'Shares issued to project affected locals and the public', 'IPO proceeds received and allotted.', 'a:IPO proceeds:50000000; c:Issue costs:1500000',
  'dr bank a-c | dr sharepremium c | cr sharecap a',
  { x: 'Shares to locals and the public are share capital. Direct issue costs are deducted from equity (here from share premium if available, otherwise retained earnings), not expensed.', ref: 'SEBON Securities Issue and Allotment Directive', verify: true });
S('assets');
J('hp-licence', 'Survey and generation licence costs', 'Licence fees and feasibility studies for the project.', 'a:Licence and study costs:5000000',
  'dr cwip a | cr bank a',
  { x: 'Costs directly needed to develop the project are capitalised once it is probable the project will go ahead. Early exploratory studies before that point are expensed.', tip: 'Some companies show the generation licence as an intangible under the service concession approach.' });
J('hp-land', 'Land acquired for the project', 'Land bought or compensated for the powerhouse and access road.', 'a:Cost:20000000',
  'dr land a | cr bank a',
  { x: 'Land is not depreciated, but land that reverts to the government after the licence period is amortised over that period. {{verify}}', verify: true });
J('hp-civil', 'Civil contractor running bill during construction', 'Payment to the civil contractor.', 'a:Bill excluding VAT:30000000; V; T:contract',
  'dr cwip a*(1+v/100) | cr tdspay a*t/100 | cr creditors a*(1+v/100)-a*t/100',
  { x: 'While building, every directly attributable cost goes to capital work in progress. Sale of electricity is exempt from VAT, so input VAT cannot be recovered and becomes part of the project cost.', tax: 'Check the VAT position on electricity in the VAT Act schedule and any project specific concession. {{verify}}', verify: true });
J('hp-em-import', 'Electromechanical equipment imported', 'Turbines and generators cleared at customs.', 'g:Invoice value in NPR:150000000; d:Customs duty:1:%',
  'dr cwip g+g*d/100 | cr bank g+g*d/100',
  { x: 'Imported plant and the duty on it are part of the project cost.', tax: 'Hydropower projects get a concessional customs duty on plant and machinery; confirm the current rate in the Finance Act. {{verify}}', verify: true });
J('hp-idc', 'Interest during construction capitalised', 'Interest on the consortium loan before commercial operation.', 'a:Interest for the period:12000000',
  'dr cwip a | cr interestpay a',
  { x: 'NAS 23: interest on borrowings used for the project is capitalised until the plant is ready for use.' });
J('hp-cod', 'Commercial operation date: project capitalised', 'The plant starts commercial operation.', 'a:Total project cost:900000000',
  'dr powerplant a | cr cwip a',
  { x: 'At COD the project moves from capital work in progress to property, plant and equipment; depreciation and interest expense start.' });
J('hp-depn', 'Depreciation of the power plant', 'Year end.', 'a:Depreciation for the year:30000000',
  'dr depn a | cr accdep a',
  { x: 'The plant is depreciated over the shorter of its useful life and the remaining licence period, since it is handed to the government at the end.' });
S('sales');
J('hp-energy-bill', 'Monthly energy sale to NEA', 'Invoice for energy delivered under the PPA.', 'a:Energy delivered value:25000000',
  'dr debtors a | cr energyrev a',
  { x: 'Revenue is recognised as energy is delivered at the PPA rate.', tax: 'Electricity sales are exempt from VAT. Tax holiday rules apply after commercial operation (section 11).', ref: 'Income Tax Act 2058, section 11(3Gha)', verify: true });
J('hp-nea-receipt', 'NEA pays the energy bill', 'Payment received, sometimes after months.', 'a:Amount received:25000000',
  'dr bank a | cr debtors a',
  { x: 'Long delays in NEA payments make the receivable ageing a key audit area.' });
J('hp-shortfall', 'PPA deduction for energy shortfall or outage', 'NEA deducts for not meeting contract energy.', 'a:Deduction:500000',
  'dr salesret a | cr debtors a',
  { x: 'A contractual deduction reduces revenue rather than being a fine.' });
S('ops');
J('hp-royalty', 'Royalty provided', 'Capacity royalty and energy royalty for the year.', 'k:Installed capacity in kW:20000; c:Capacity royalty per kW:100; e:Energy revenue:300000000; r:Energy royalty rate:2:%',
  'dr royaltyexp k*c+e*r/100 | cr royaltypay k*c+e*r/100',
  { x: 'The Electricity Act charges a royalty on installed capacity and a percentage of energy revenue, with higher rates after the first 15 years.', tax: 'Royalty is deductible.', ref: 'Electricity Act 2049 and Electricity Rules 2050', verify: true });
J('hp-royalty-pay', 'Royalty paid to government', 'Deposit of royalty.', 'a:Royalty paid:6100000',
  'dr royaltypay a | cr bank a',
  { x: 'Clears the royalty liability.' });
J('hp-dsra', 'Debt service reserve deposit', 'Money set aside as required by the lenders.', 'a:Reserve deposit:20000000',
  'dr fdlong a | cr bank a',
  { x: 'Restricted deposits are not cash equivalents; disclose the restriction.' });
J('hp-flood', 'Flood damage and insurance claim', 'A flood damages the headworks.', 'c:Carrying amount damaged:40000000; k:Claim admitted:35000000',
  'dr claimrec k | dr lossevent c-k | cr powerplant c',
  { x: 'Damaged parts are derecognised; the claim is recognised when it is virtually certain.' });

// Services and consulting -----------------------------------------------
I('services', 'professional');
S('sales');
J('sv-invoice', 'Service invoice with VAT', 'A consulting or service job billed.', 'a:Fee excluding VAT:200000; V',
  'dr debtors a*(1+v/100) | cr servicerev a | cr vatout a*v/100',
  { x: 'Service revenue is recognised as the service is performed (NFRS 15).' });
J('sv-retainer', 'Retainer received in advance', 'A client pays a monthly retainer before the work.', 'a:Retainer received:120000',
  'dr bank a | cr advcust a',
  { x: 'A retainer is earned as the service period passes.' });
J('sv-retainer-earn', 'Retainer earned for the month', 'Month end.', 'a:Fee excluding VAT:100000; V',
  'dr advcust a*(1+v/100) | cr servicerev a | cr vatout a*v/100',
  { x: 'Revenue and output VAT are recognised as the work is done and billed.' });
J('sv-unbilled', 'Work in progress not yet billed', 'Year end: hours worked on unfinished jobs.', 'a:Value of work done:150000',
  'dr unbilled a | cr servicerev a',
  { x: 'Revenue for work performed but not billed is a contract asset.' });
J('sv-reimburse', 'Out of pocket expenses recharged to a client', 'Travel incurred for a client and billed back.', 'a:Expenses paid:20000',
  'dr disbrec a | cr bank a',
  { x: 'Pure reimbursements where the firm acts as agent are receivables, not revenue and expense.', tax: 'If billed as part of the fee, VAT applies to the whole amount.' });
J('sv-subconsultant', 'Fee to a sub consultant not registered for VAT', 'An individual expert engaged for a job.', 'a:Fee:80000; T:service-other',
  'dr sitecost a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Costs directly linked to delivering services are cost of sales.', tax: '15% TDS when the payee is not VAT registered.' });

// IT and software -------------------------------------------------------
I('it');
S('sales');
J('it-saas-advance', 'Annual SaaS subscription received', 'A customer pays for 12 months of software access.', 'a:Subscription excluding VAT:120000; V',
  'dr bank a*(1+v/100) | cr unearned a | cr vatout a*v/100',
  { x: 'Subscription revenue is earned evenly over the subscription period; the unearned part is a contract liability.' });
J('it-saas-earn', 'Subscription revenue recognised for the month', 'Month end.', 'a:Monthly portion:10000',
  'dr unearned a | cr servicerev a',
  { x: 'One twelfth of the annual subscription each month.' });
J('it-milestone', 'Software project milestone billed', 'A development milestone is accepted.', 'a:Milestone excluding VAT:500000; V',
  'dr debtors a*(1+v/100) | cr servicerev a | cr vatout a*v/100',
  { x: 'For fixed price projects revenue follows progress; milestones are billing points.' });
J('it-export', 'Software or IT service exported, paid in foreign currency', 'A foreign client pays through the bank.', 'a:Amount in NPR:1000000; t:Tax withheld by bank:5:%',
  'dr bank a-a*t/100 | dr advtax a*t/100 | cr servicerev a',
  { x: 'Export of services is zero rated for VAT. Banks withhold tax on foreign currency receipts for software and IT services under the 2083 rules.', tax: 'Check whether the withholding is final for your type of taxpayer. {{verify}}', verify: true });
S('assets');
J('it-dev-capitalise', 'Development cost capitalised', 'Staff cost on a product that meets the NAS 38 criteria.', 'a:Development salary capitalised:400000',
  'dr intang a | cr salary a',
  { x: 'Research is always expensed. Development is capitalised only when feasibility, intention, ability, future benefit and reliable measurement are shown.' });
S('expense');
J('it-cloud', 'Cloud hosting bill from a foreign provider', 'AWS, Google or Microsoft bill paid by card.', 'a:Bill in NPR:50000; V',
  'dr software a | dr vatin a*v/100 | cr bank a | cr vatpay a*v/100',
  { x: 'Services bought from abroad carry reverse charge VAT, claimable as input tax in the same return.' });
J('it-freelancer', 'Freelancer paid for a module', 'An individual developer not registered for VAT.', 'a:Fee:60000; T:service-other',
  'dr sitecost a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Freelancers are not employees; withhold 15% TDS on their fee.' });

// Law firms ------------------------------------------------------------
I('lawyer');
S('sales');
J('lw-fee-note', 'Fee note raised to a client', 'Bill for legal services.', 'a:Fee excluding VAT:150000; V',
  'dr debtors a*(1+v/100) | cr servicerev a | cr vatout a*v/100',
  { x: 'Legal fees are revenue when the service is performed.' });
J('lw-retainer', 'Retainer received before the case', 'A client deposits a retainer.', 'a:Retainer:100000',
  'dr bank a | cr advcust a',
  { x: 'A retainer is unearned until work is done.' });
J('lw-success-fee', 'Success fee earned on winning a case', 'The court rules in the client\'s favour.', 'a:Success fee excluding VAT:500000; V',
  'dr debtors a*(1+v/100) | cr servicerev a | cr vatout a*v/100',
  { x: 'A contingent fee is recognised only when the outcome is known; until then it is not highly probable that it will not reverse (NFRS 15 constraint).' });
S('ops');
J('lw-trust-in', 'Client money received into the trust account', 'Settlement or escrow money received for a client.', 'a:Client money:2000000',
  'dr trustbank a | cr clientmoney a',
  { x: 'Client money is held in trust. It is an asset and an equal liability, and must never be mixed with the firm\'s own money.', tip: 'Keep a separate bank account and a ledger for each client.' });
J('lw-trust-out', 'Client money paid out', 'Settlement paid to the other party on the client\'s instruction.', 'a:Amount paid:1800000',
  'dr clientmoney a | cr trustbank a',
  { x: 'Paying from trust reduces both the trust bank and the liability to the client.' });
J('lw-court-fee', 'Court fees paid on a client\'s behalf', 'Filing fees advanced from the office account.', 'a:Court fees:15000',
  'dr disbrec a | cr bank a',
  { x: 'Disbursements recoverable from the client are receivables, not expenses.' });
J('lw-disb-bill', 'Disbursements billed to the client', 'Court fees added to the fee note.', 'a:Disbursements:15000',
  'dr debtors a | cr disbrec a',
  { x: 'Billing transfers the recoverable amount to the client\'s receivable.' });
J('lw-trust-to-office', 'Fees transferred from trust to office after billing', 'With the client\'s consent, billed fees are taken from client money.', 'a:Fees settled:169500',
  'dr clientmoney a | cr trustbank a | dr bank a | cr debtors a',
  { x: 'Two movements: the trust account and client liability fall, and the office bank rises as the receivable is settled.' });
S('expense');
J('lw-bar-renewal', 'Bar Council licence renewal', 'Annual practising licence fee.', 'a:Renewal fee:5000',
  'dr taxesfees a | cr bank a',
  { x: 'Professional licence renewals are ordinary expenses.' });

export default list;
