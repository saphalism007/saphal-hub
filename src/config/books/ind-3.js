// Industry entries, part 3: real estate, transport, agriculture, pharmacy, petrol pumps, e-commerce, import and export,
// media and events, remittance, manpower agencies, stock brokers, landlords, individuals, mining. Original wording.
import { book } from '../../lib/books.js';

const { list, S, I, J } = book();

// Real estate -------------------------------------------------------------
I('realestate');
S('inventory');
J('re-land-buy', 'Land bought for plotting and sale', 'A large plot bought to divide and sell.', 'a:Land price:20000000; r:Registration fee and charges:1000000',
  'dr propinv a+r | cr bank a+r',
  { x: 'Land a developer holds to sell is inventory, not property, plant and equipment. Registration fees paid on purchase are part of its cost.' });
J('re-development', 'Development costs: roads, drains, plotting', 'Costs of making plots ready.', 'a:Development costs:3000000',
  'dr propinv a | cr bank a',
  { x: 'Costs of developing the land into plots add to the inventory cost.' });
S('sales');
J('re-booking', 'Booking advance from a plot or apartment buyer', 'A buyer pays a booking amount.', 'a:Booking amount:1000000',
  'dr bank a | cr advcust a',
  { x: 'Revenue is recognised when control passes, usually at registration of ownership (rajinama). Until then, buyer money is a contract liability.' });
J('re-registration-sale', 'Sale completed on transfer of ownership', 'Ownership registered in the buyer\'s name.', 'p:Sale price:5000000; b:Booking adjusted:1000000',
  'dr advcust b | dr bank p-b | cr sales p',
  { x: 'The sale is recognised on transfer. Land and buildings are VAT exempt under Schedule 1.', ref: 'VAT Act 2052, Schedule 1 (land and building group)' });
J('re-cost-of-plot', 'Cost of the plot sold', 'Cost of the plot transferred out of inventory.', 'a:Cost of plot sold:3200000',
  'dr cogs a | cr propinv a',
  { x: 'Allocate total land and development cost to plots by area or relative value.' });
J('re-apartment-progress', 'Apartment project: revenue over time', 'Where the contract gives the buyer control as the building is built.', 'a:Revenue for progress made:4000000',
  'dr unbilled a | cr sales a',
  { x: 'Under NFRS 15 revenue is recognised over time only if the buyer controls the work in progress or the developer has an enforceable right to payment; otherwise at completion.', verify: true });

// Transport and logistics -------------------------------------------------
I('transport');
S('sales');
J('tp-freight', 'Freight bill to a business customer', 'Goods transported for a company that deducts TDS.', 'a:Freight:100000; T:transport',
  'dr bank a-a*t/100 | dr advtax a*t/100 | cr freightrev a',
  { x: 'Transport of passengers and goods falls in the VAT exempt group, so no VAT is charged. The customer withholds 2.5% (1.5% if you are VAT registered).', tax: 'Check the exempt list for the type of transport (air transport differs). {{verify}}', verify: true });
J('tp-fares', 'Passenger fares collected', 'Daily ticket collections.', 'a:Fares:80000',
  'dr cash a | cr freightrev a',
  { x: 'Fares are revenue when the trip is made.' });
S('ops');
J('tp-vehicle-run', 'Vehicle running costs', 'Fuel, tyres, driver allowances and tolls for the fleet.', 'f:Fuel:150000; t:Tyres and parts:40000; d:Driver allowances:30000',
  'dr vehrun f+t+d | cr bank f+t+d',
  { x: 'For a transport business, fleet costs are the cost of the service.' });
J('tp-vehicle-tax', 'Vehicle tax, route permit and renewal', 'Annual vehicle tax and permits.', 'a:Taxes and permits:60000',
  'dr taxesfees a | cr bank a',
  { x: 'Vehicle tax is a deductible business tax, unlike income tax.' });
J('tp-accident', 'Accident claim paid to a third party', 'Compensation paid after an accident.', 'a:Compensation:200000; k:Recovered from insurer:150000',
  'dr lossevent a | cr bank a | dr claimrec k | cr lossevent k',
  { x: 'Book the payment as a loss and the insurer\'s share as a claim receivable.' });

// Agriculture, poultry and dairy -----------------------------------------
I('agriculture');
S('ops');
J('ag-chicks', 'Day old chicks bought for a poultry farm', 'A new batch placed in the shed.', 'a:Cost of chicks:300000',
  'dr bio a | cr bank a',
  { x: 'Living animals and plants are biological assets under NAS 41.' });
J('ag-feed', 'Feed and medicines for livestock', 'Feed bought for the batch.', 'a:Feed and medicines:500000',
  'dr feed a | cr creditors a',
  { x: 'Feed is a production cost. Agricultural inputs are exempt from VAT.' });
J('ag-fv', 'Fair value change of livestock at year end', 'Birds or animals valued at market price less selling costs.', 'a:Increase in fair value:200000',
  'dr bio a | cr fvbio a',
  { x: 'NAS 41 measures biological assets at fair value less costs to sell, with changes in profit or loss.' });
J('ag-sale', 'Sale of birds, milk or crops', 'Produce sold to a dealer or dairy.', 'a:Sale proceeds:900000; c:Carrying amount of birds sold:700000',
  'dr bank a | cr sales a | dr cogs c | cr bio c',
  { x: 'Revenue is the sale price; the carrying amount of the produce or animals sold becomes cost of sales.', tax: 'Agricultural income of an individual is exempt; income of a firm, company or cooperative is taxable. {{verify}}', ref: 'Income Tax Act 2058, section 11(1)', verify: true });
J('ag-subsidy', 'Government agricultural subsidy received', 'A grant for a cold store or for production.', 'a:Subsidy:400000',
  'dr bank a | cr grantdef a',
  { x: 'A grant related to an asset is deferred; a grant for income support is income when the conditions are met (NAS 20).' });
J('ag-mortality', 'Death of birds or animals', 'Mortality beyond the normal rate.', 'a:Value lost:50000',
  'dr lossstock a | cr bio a',
  { x: 'Losses reduce the biological asset.' });

// Pharmacy and medical distribution --------------------------------------
I('pharmacy');
S('sales');
J('ph-sale', 'Medicines sold over the counter', 'Daily retail sales.', 'a:Sales:150000',
  'dr cash a | cr sales a',
  { x: 'Most medicines are exempt from VAT; cosmetics and some products are taxable. Split sales accordingly.', verify: true });
S('inventory');
J('ph-expiry-return', 'Expired medicines returned to the distributor', 'Near expiry stock returned for credit.', 'a:Credit received:20000',
  'dr creditors a | cr stock a',
  { x: 'A return under the supplier\'s expiry policy reduces stock and the amount owed.' });
J('ph-expiry-destroy', 'Expired medicines destroyed', 'Stock that cannot be returned.', 'a:Cost:15000',
  'dr lossstock a | cr stock a',
  { x: 'Destroy expired drugs as the regulator requires and keep the record.', ref: 'Drug Act 2035', verify: true });
S('expense');
J('ph-licence', 'DDA licence renewal', 'Department of Drug Administration renewal fee.', 'a:Fee:5000',
  'dr taxesfees a | cr bank a',
  { x: 'Licence renewals are ordinary expenses.', verify: true });

// Petrol pumps and LPG dealers -------------------------------------------
I('petrol');
S('purchase');
J('pp-fuel-buy', 'Fuel bought from the oil corporation', 'A tanker load received.', 'a:Cost excluding VAT:2000000; V',
  'dr fuelstock a | dr vatin a*v/100 | cr bank a*(1+v/100)',
  { x: 'A fuel dealer whose main business is selling fuel can claim input VAT on it in full.', ref: 'VAT Rules 2053, Rule 41' });
S('sales');
J('pp-fuel-sale', 'Daily fuel sales by meter reading', 'Sales from opening and closing meter readings.', 'a:Sales excluding VAT:2100000; V',
  'dr cash a*(1+v/100) | cr sales a | cr vatout a*v/100',
  { x: 'Sales come from nozzle meter readings, checked against tank dips.' });
J('pp-cogs', 'Cost of fuel sold', 'Month end.', 'a:Cost:2000000',
  'dr cogs a | cr fuelstock a',
  { x: 'The dealer margin is the difference between selling price and cost, set by the oil corporation.' });
J('pp-evaporation', 'Evaporation and handling loss', 'Dip reading shows less than the books.', 'n:Normal loss within allowance:8000; x:Excess loss:4000',
  'dr cogs n | dr lossstock x | cr fuelstock n+x',
  { x: 'Loss within the allowed evaporation rate is part of cost of sales; any excess is a separate loss to investigate.' });
J('pp-lpg-deposit', 'Cylinder deposit received from a new customer', 'Refundable deposit for an LPG cylinder.', 'a:Deposit:3500',
  'dr cash a | cr depin a',
  { x: 'A refundable deposit is a liability.' });

// E-commerce ----------------------------------------------------------------
I('ecommerce');
S('sales');
J('ec-cod-sale', 'Order delivered by courier on cash on delivery', 'The courier collects cash from the buyer.', 'a:Order value excluding VAT:5000; V',
  'dr codrec a*(1+v/100) | cr sales a | cr vatout a*v/100',
  { x: 'The sale happens on delivery. The courier owes the cash until it settles.' });
J('ec-cod-settle', 'Courier settles COD collections', 'Weekly settlement net of delivery charges.', 'a:Collections:56500; d:Delivery charges excluding VAT:5000; V',
  'dr bank a-d*(1+v/100) | dr carriageout d | dr vatin d*v/100 | cr codrec a',
  { x: 'Delivery charges are selling expenses; record the courier\'s VAT invoice for input tax.' });
J('ec-gateway-sale', 'Online payment through a gateway', 'Customer pays by wallet or card at checkout.', 'a:Order value excluding VAT:10000; V',
  'dr gatewayrec a*(1+v/100) | cr sales a | cr vatout a*v/100',
  { x: 'Gateway money is a receivable until settled.' });
J('ec-return', 'Customer returns an online order', 'Goods returned within the return window.', 'a:Value excluding VAT:3000; V',
  'dr salesret a | dr vatout a*v/100 | cr gatewayrec a*(1+v/100)',
  { x: 'Expected returns can be estimated and deducted from revenue at the time of sale (refund liability under NFRS 15).' });
J('ec-marketplace-fee', 'Marketplace commission deducted', 'A platform sells your goods and keeps a commission.', 'g:Gross sales collected by platform:100000; c:Commission excluding VAT:10000; V',
  'dr bank g-c*(1+v/100) | dr commission c | dr vatin c*v/100 | cr debtors g',
  { x: 'As principal you record the full sale; the platform\'s cut is a selling expense.' });
J('ec-ads', 'Online advertising bought from a foreign platform', 'Social media ads paid by card.', 'a:Ad spend in NPR:30000; V',
  'dr advert a | dr vatin a*v/100 | cr bank a | cr vatpay a*v/100',
  { x: 'Foreign digital services carry reverse charge VAT.' });

// Import and export --------------------------------------------------------
I('import');
S('fx');
J('ix-advance-payment', 'Advance paid to a foreign supplier by TT', 'Telegraphic transfer before shipment.', 'a:Advance in NPR:1000000',
  'dr advsup a | cr bank a',
  { x: 'A non monetary prepayment stays at the rate on the day paid (it is not retranslated at year end).' });
J('ix-git', 'Goods shipped, documents received', 'Bill of lading received; goods on the way.', 'a:Invoice value in NPR:1000000',
  'dr git a | cr advsup a',
  { x: 'When control passes at shipment, the goods are inventory in transit.' });
J('ix-customs', 'Customs clearance: duty, VAT and agent charges', 'Goods cleared at the border.', 'g:Goods value in NPR:1000000; d:Customs duty:150000; c:Agent and transport charges:30000; V',
  'dr purchases g+d+c | dr vatin (g+d)*v/100 | cr git g | cr bank d+c+(g+d)*v/100',
  { x: 'Customs duty and clearing charges are part of the landed cost. VAT at customs is input tax on the customs declaration.' });
J('ix-export-invoice', 'Export invoice to a foreign buyer', 'Goods shipped under an export contract.', 'a:Invoice in NPR at the day\'s rate:2000000',
  'dr debtors a | cr sales a',
  { x: 'Exports are zero rated for VAT.' });
J('ix-export-incentive', 'Cash incentive on exports', 'Government cash incentive received.', 'a:Incentive:40000',
  'dr bank a | cr miscinc a',
  { x: 'Export incentives are government grants related to income.', verify: true });
J('ix-forward', 'Exchange loss on a foreign currency loan at year end', 'A USD loan retranslated at a higher rate.', 'a:Increase in NPR value of the loan:120000',
  'dr fxgain a | cr loan a',
  { x: 'Monetary liabilities are retranslated at the closing rate; the increase is an exchange loss.' });

// Media, advertising and events --------------------------------------------
I('media');
S('sales');
J('md-campaign', 'Advertising campaign billed to a client', 'Agency bills a campaign including media cost.', 'a:Bill excluding VAT:500000; V',
  'dr debtors a*(1+v/100) | cr servicerev a | cr vatout a*v/100',
  { x: 'An agency that buys media in its own name and bears the risk is a principal and shows the gross bill as revenue.' });
J('md-media-cost', 'Media bought for a client campaign', 'TV, FM and online slots bought.', 'a:Media cost excluding VAT:350000; V',
  'dr mediacost a | dr vatin a*v/100 | cr creditors a*(1+v/100)',
  { x: 'Media buying is the direct cost of the campaign.' });
J('md-event-advance', 'Advance received for an event', 'A client pays an advance for organising an event.', 'a:Advance:300000',
  'dr bank a | cr advcust a',
  { x: 'Revenue is recognised when the event takes place.' });
J('md-artist-fee', 'Fee paid to an artist or performer', 'An individual artist is paid.', 'a:Fee:100000; T:service-other',
  'dr mediacost a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Fees to individual performers carry TDS.' });
J('md-ad-revenue', 'Advertisement revenue for a newspaper or channel', 'Ads published or broadcast.', 'a:Ads excluding VAT:200000; V; c:Agency commission allowed:15:%',
  'dr debtors a*(1-c/100)*(1+v/100) | dr commission a*c/100 | cr servicerev a | cr vatout a*(1-c/100)*v/100',
  { x: 'Media houses show ad revenue gross and the agency commission as an expense, or net if commission is a price reduction; follow the contract. VAT is on the amount actually charged.', verify: true });

// Remittance and money changers ------------------------------------------
I('remittance');
S('ops');
J('rm-payout', 'Remittance paid out to a beneficiary', 'Money sent from abroad is paid in Nepal.', 'a:Amount paid out:100000',
  'dr agentpay a | cr cash a',
  { x: 'The foreign partner pre funds or later reimburses payouts; the balance is a payable or receivable with the partner.' });
J('rm-fund', 'Fund received from the foreign principal', 'Partner settles the payouts.', 'a:Fund received:500000',
  'dr bank a | cr agentpay a',
  { x: 'Pre funding increases the liability to pay out on the partner\'s behalf.' });
J('rm-commission', 'Commission earned from the remittance partner', 'Monthly commission statement.', 'a:Commission:30000',
  'dr agentpay a | cr commrev a',
  { x: 'Only the commission is revenue; the remitted money is never income.' });
J('rm-fx-margin', 'Money changer: exchange margin on buying and selling currency', 'Dollars bought and sold during the day.', 'b:Cost of currency sold:500000; s:Sale proceeds:507000',
  'dr cash s | cr cash b | cr fxgain s-b',
  { x: 'A licensed money changer earns the spread between buying and selling rates.', ref: 'NRB Foreign Exchange Directive', verify: true });

// Foreign employment agencies -----------------------------------------------
I('manpower');
S('opening');
J('mp-licence-deposit', 'Licence deposit with the Department of Foreign Employment', 'Deposit required for the licence.', 'a:Deposit:5000000',
  'dr depgov a | cr bank a',
  { x: 'A refundable licence deposit is a non current asset.', ref: 'Foreign Employment Act 2064', verify: true });
S('sales');
J('mp-service-fee', 'Service fee collected from a worker', 'Fee within the government ceiling.', 'a:Fee excluding VAT:10000; V',
  'dr cash a*(1+v/100) | cr servicerev a | cr vatout a*v/100',
  { x: 'Fees are capped by government rules; collect only the permitted amount and issue a bill.', verify: true });
J('mp-employer-fee', 'Fee received from a foreign employer', 'Recruitment fee from the overseas company.', 'a:Fee in NPR:300000',
  'dr bank a | cr servicerev a',
  { x: 'A fee from a foreign employer for services used abroad may be zero rated as an export of service. {{verify}}', verify: true });
S('expense');
J('mp-agent-commission', 'Commission to a local sub agent', 'Agent who referred workers.', 'a:Commission:20000; T:commission',
  'dr commission a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Commission paid carries 15% TDS.' });
J('mp-welfare-fund', 'Contribution to the foreign employment welfare fund', 'Deposit collected from workers and paid in.', 'a:Contribution collected:50000',
  'dr cash a | cr feepay a',
  { x: 'Amounts collected from workers for a government fund are pass through liabilities.', verify: true });

// Stock brokers ----------------------------------------------------------------
I('broker');
S('ops');
J('bk2-buy-client', 'Client buys shares through the broker', 'Purchase trade settled.', 'a:Share value:500000; c:Broker commission:2000',
  'dr debtors a+c | cr clearingrec a | cr commrev c',
  { x: 'The broker collects from the buying client and pays the clearing house. Only commission is revenue.' });
J('bk2-pay-clearing', 'Payment to the clearing house', 'Settlement of client purchases.', 'a:Amount:500000',
  'dr clearingrec a | cr bank a',
  { x: 'Settles the obligation to the clearing house.' });
J('bk2-sell-client', 'Client sells shares; proceeds and capital gains tax', 'Sale trade settled.', 's:Sale value:600000; c:Commission:2400; g:Capital gains tax withheld:7500',
  'dr clearingrec s | cr clientpay s-c-g | cr commrev c | cr tdspay g',
  { x: 'The broker withholds capital gains tax on the client\'s gain and deposits it; the client is paid net.', tax: 'Withhold at the rate for the client\'s type and holding period.', verify: true });
J('bk2-sebon-fee', 'SEBON and stock exchange fees', 'Regulatory fees on turnover.', 'a:Fees:5000',
  'dr taxesfees a | cr bank a',
  { x: 'Regulatory fees are operating costs, or recovered from clients when charged to them.', verify: true });

// Landlords and property rental ------------------------------------------
I('rental');
S('sales');
J('rt-rent-company', 'Rent received from a company tenant', 'Tenant pays net of 10% TDS.', 'a:Monthly rent:100000; T:rent',
  'dr bank a-a*t/100 | dr advtax a*t/100 | cr rentrev a',
  { x: 'For an individual landlord, the 10% withheld on house rent is a final tax; for an entity it is an advance tax credit.', tax: 'Individuals: 10% final on rent from a business tenant (section 88).' });
J('rt-deposit', 'Security deposit from a tenant', 'Deposit taken at the start of a lease.', 'a:Deposit:300000',
  'dr bank a | cr depin a',
  { x: 'A refundable deposit is a liability until returned or adjusted.' });
J('rt-rent-advance', 'Rent received in advance', 'A tenant pays six months ahead.', 'a:Rent for future months:500000',
  'dr bank a | cr unearned a',
  { x: 'Rent for future months is a liability until earned.' });
J('rt-local-tax', 'Rental tax to the municipality', 'Some municipalities collect a tax on rent.', 'a:Tax:10000',
  'dr taxesfees a | cr bank a',
  { x: 'Local rental taxes are separate from income tax.', verify: true });

// Individuals and sole proprietors -----------------------------------------
I('individual');
S('finance');
J('in-personal-bill', 'Personal bill paid from the business account', 'Household electricity paid from the shop account.', 'a:Personal bill:5000',
  'dr drawings a | cr bank a',
  { x: 'Personal spending is drawings, even when paid from the business account. Keep the business and personal accounts separate.', tax: 'Not deductible (section 21).' });
J('in-own-salary', 'Proprietor pays himself or herself a monthly amount', 'The owner takes a fixed "salary".', 'a:Monthly withdrawal:80000',
  'dr drawings a | cr bank a',
  { x: 'A proprietor cannot be his or her own employee; the amount is drawings, not salary expense.', tax: 'Not deductible.' });
J('in-family-salary', 'Salary paid to a family member working in the business', 'A spouse or child works in the shop.', 'a:Salary:30000',
  'dr salary a | cr bank a',
  { x: 'Pay to a family member who genuinely works is an expense if it is at a market rate and documented.', tax: 'IRD can disallow excess payments to related persons; keep attendance and payment records.' });
J('in-vehicle-mixed', 'Vehicle used for both business and personal trips', 'Year end: personal share of vehicle costs.', 'a:Personal share of running costs:40000',
  'dr drawings a | cr fuel a',
  { x: 'Move the personal share out of business expenses to drawings.' });

// Mining, quarry and crusher -------------------------------------------
I('mining');
S('sales');
J('mn-sale', 'Sale of aggregates and sand', 'Crushed stone sold to contractors.', 'a:Sales excluding VAT:500000; V',
  'dr debtors a*(1+v/100) | cr sales a | cr vatout a*v/100',
  { x: 'Aggregates are taxable supplies.' });
S('ops');
J('mn-royalty', 'Royalty and local tax on extraction', 'Royalty to the local government on volume extracted.', 'a:Royalty:60000',
  'dr royaltyexp a | cr royaltypay a',
  { x: 'Extraction royalties are a production cost.', ref: 'Local Government Operation Act 2074 and the local tax law', verify: true });
J('mn-restoration', 'Provision for site restoration', 'Obligation to restore the quarry site.', 'a:Present value of restoration:500000',
  'dr plant a | cr provision a',
  { x: 'An obligation to restore a site is provided when the damage is done and added to the asset cost (NAS 16 and NAS 37).' });

export default list;
