// Industry entries, part 2: schools, hospitals, hotels, travel, NGO and INGO, cooperatives, banks. Original wording.
import { book } from '../../lib/books.js';

const { list, S, I, J } = book();

// Schools and colleges --------------------------------------------------
I('school');
S('sales');
J('sc-fee-bill', 'Monthly tuition fees billed to students', 'Fee bills issued at the start of the month.', 'a:Tuition fees:1500000',
  'dr debtors a | cr feerev a',
  { x: 'Tuition is earned over the month of teaching. Education services are exempt from VAT, so no output tax is charged.', ref: 'VAT Act 2052, Schedule 1' });
J('sc-fee-advance', 'Fees received in advance for the next term', 'Parents pay fees for future months.', 'a:Advance fees:600000',
  'dr bank a | cr feeadv a',
  { x: 'Fees for terms not yet taught are a liability.' });
J('sc-fee-advance-earn', 'Advance fees earned as the term runs', 'Month end.', 'a:Fees earned:200000',
  'dr feeadv a | cr feerev a',
  { x: 'Release advance fees as teaching is delivered.' });
J('sc-admission', 'Admission, exam, transport and hostel fees', 'Other fees collected.', 'a:Fees:400000',
  'dr bank a | cr otherfeerev a',
  { x: 'Show non tuition fees separately so the mix of income is clear. A one time admission fee is earned over the period it relates to under NFRS 15; many schools recognise it on admission when the effect is small.' });
J('sc-scholarship', 'Scholarships and fee waivers given', 'Fees waived for scholarship students.', 'a:Fees waived:150000',
  'dr feewaiver a | cr debtors a',
  { x: 'A scholarship that reduces the fee charged is a reduction of revenue, not an expense. Schools are required to give a share of seats as scholarships under education law.', ref: 'Education Act 2028 and Education Rules', verify: true });
J('sc-caution', 'Caution money received from new students', 'Refundable deposit collected on admission.', 'a:Caution money:300000',
  'dr bank a | cr caution a',
  { x: 'Refundable deposits are liabilities. They become income only if forfeited under the school\'s rules.' });
J('sc-caution-refund', 'Caution money refunded on leaving', 'A student leaves and the deposit is returned.', 'r:Refunded:9000; f:Forfeited for dues:1000',
  'dr caution r+f | cr bank r | cr miscinc f',
  { x: 'Any amount kept against dues or damage becomes other income.' });
J('sc-fee-default', 'Unpaid fees written off when a student leaves', 'Dues that cannot be recovered.', 'a:Fees written off:25000',
  'dr baddebt a | cr debtors a',
  { x: 'Treat unrecoverable fees like any bad debt.' });
S('purchase');
J('sc-books', 'Textbooks and uniforms bought for resale to students', 'Stock bought for the school shop.', 'a:Cost:300000',
  'dr stock a | cr creditors a',
  { x: 'Books are VAT exempt; uniforms usually carry VAT, which is claimable only if the school is VAT registered for the shop.' });
S('payroll');
J('sc-teacher-salary', 'Teacher salaries with SSF', 'Monthly payroll for teachers.', 'g:Gross salaries:1200000; b:Basic salaries:800000; x:Salary TDS:40000; SSF',
  'dr salary g | dr ssfexp b*er/100 | cr ssfpay b*(er+ee)/100 | cr tdspay x | cr salpay g-b*ee/100-x',
  { x: 'Teachers are employees; the same SSF and salary tax rules apply as for any employer.' });
J('sc-part-time', 'Part time teacher paid per class', 'A visiting lecturer paid per lecture.', 'a:Fee:30000; T:meeting',
  'dr salary a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Part time teaching fees carry a 15% final withholding.' });
S('tax');
J('sc-tax-guthi', 'Income tax for a school run by a company', 'Year end tax provision.', 'p:Taxable income:3000000; r:Tax rate:25:%',
  'dr taxexp p*r/100 | cr taxpay p*r/100',
  { x: 'A school company pays tax on its profit. Schools run as a public guthi pay a lower rate; community schools and approved trusts may be exempt.', tax: 'Use the rate that applies to the school\'s legal form (Schedule 1).', verify: true });

// Hospitals and clinics ------------------------------------------------
I('hospital');
S('sales');
J('hs-opd', 'OPD and diagnostic income received', 'Daily cash and card collections at the counter.', 'a:Collections:350000',
  'dr cash a | cr medrev a',
  { x: 'Health services are exempt from VAT. Revenue is recognised when the service is given.', ref: 'VAT Act 2052, Schedule 1' });
J('hs-ipd', 'In patient bill on discharge', 'A patient is discharged after treatment.', 'a:Total bill:180000; d:Deposit adjusted:100000',
  'dr advcust d | dr debtors a-d | cr medrev a',
  { x: 'Deposits taken on admission are liabilities, adjusted against the final bill.' });
J('hs-deposit', 'Admission deposit taken', 'Deposit collected when a patient is admitted.', 'a:Deposit:100000',
  'dr cash a | cr advcust a',
  { x: 'A refundable deposit is a liability until the bill is raised.' });
J('hs-insurance-claim', 'Bill raised to the health insurance board or an insurer', 'Treatment under government or private insurance.', 'a:Claim amount:250000',
  'dr debtors a | cr medrev a',
  { x: 'Amounts due from insurers are receivables. Track rejected claims separately; they reduce revenue or become bad debts.' });
J('hs-pharmacy', 'Hospital pharmacy sales', 'Medicines sold at the in house pharmacy.', 'a:Sales:200000',
  'dr cash a | cr pharmarev a',
  { x: 'Most medicines are exempt from VAT. Keep pharmacy sales separate from treatment income.', verify: true });
S('ops');
J('hs-doctor-fee', 'Visiting doctor fees', 'Fees shared with visiting consultants.', 'a:Fees due:300000; T:service-other',
  'dr docfee a | cr tdspay a*t/100 | cr creditors a-a*t/100',
  { x: 'Fees to visiting doctors are a direct cost of the service. Doctors who are employees are paid through payroll instead.', tax: '15% TDS on fees to individual doctors not registered for VAT.' });
J('hs-consumables', 'Medicines and consumables used in treatment', 'Month end issue from the medical store.', 'a:Cost of items used:150000',
  'dr medcost a | cr medstock a',
  { x: 'Medicines used on patients are a cost of service.' });
J('hs-free-treatment', 'Free treatment given to poor patients', 'Treatment waived under the hospital\'s free bed policy.', 'a:Charges waived:80000',
  'dr feewaiver a | cr debtors a',
  { x: 'Waived charges reduce revenue. Track them to show compliance with free bed requirements.', verify: true });
S('assets');
J('hs-equipment', 'Medical equipment bought', 'An X ray or CT machine purchased.', 'a:Cost:15000000',
  'dr medequip a | cr creditors a',
  { x: 'Equipment is capitalised. Because the hospital makes exempt supplies, VAT paid is part of the cost.' });

// Hotels and restaurants -----------------------------------------------
I('hotel');
S('sales');
J('ht-room', 'Room and food bill with service charge and VAT', 'Guest checks out and pays the bill.', 'r:Room charges:20000; f:Food and beverage:10000; s:Service charge:10:%; V',
  'dr bank (r+f)*(1+s/100)*(1+v/100) | cr roomrev r | cr fnbrev f | cr svcpay (r+f)*s/100 | cr vatout (r+f)*(1+s/100)*v/100',
  { x: 'Service charge collected from guests belongs to staff and is a liability, distributed under the labour law. VAT is charged on the bill including service charge.', ref: 'Labour Act 2074 (service charge distribution)', verify: true });
J('ht-advance-booking', 'Advance booking received', 'A tour operator pays a deposit for rooms.', 'a:Deposit:200000',
  'dr bank a | cr advcust a',
  { x: 'Booking deposits are liabilities until the stay happens.' });
J('ht-ota-commission', 'Commission to an online travel agency', 'A booking platform deducts its commission.', 'b:Booking value:50000; c:Commission:9000; V',
  'dr bank b-c-c*v/100 | dr commission c | dr vatin c*v/100 | cr debtors b',
  { x: 'Book the full room revenue and the platform commission as a selling expense. Commission billed from abroad carries reverse charge VAT instead of a VAT invoice.' });
J('ht-fx-receipt', 'Room bill paid in foreign currency', 'A foreign guest pays in dollars.', 'a:Bill in NPR:113000',
  'dr bank a | cr debtors a',
  { x: 'Hotels record foreign currency receipts at the bank\'s rate on the day.' });
S('ops');
J('ht-svc-distribute', 'Service charge distributed to staff', 'Monthly distribution of service charge.', 'a:Service charge distributed:300000; x:TDS:15000',
  'dr svcpay a | cr tdspay x | cr bank a-x',
  { x: 'Distribution settles the liability. Service charge is employment income for staff.' });
J('ht-fnb-cost', 'Food and beverage cost for the month', 'Kitchen issues and stock count.', 'a:Cost of food and beverage consumed:400000',
  'dr fnbcost a | cr fnbstock a',
  { x: 'Food cost is the key ratio for a restaurant: cost of food consumed against food revenue.' });
J('ht-complimentary', 'Complimentary room or meal', 'A free stay given for promotion.', 'a:Cost of food and room service:5000',
  'dr advert a | cr fnbstock a',
  { x: 'Complimentary services are promotion costs at cost, not revenue.' });
J('ht-breakage', 'Crockery and linen breakage', 'Damaged operating supplies written off.', 'a:Cost:15000',
  'dr lossstock a | cr stores a',
  { x: 'Operating supplies used up or broken are expenses.' });

// Travel, tours and trekking -------------------------------------------
I('travel');
S('sales');
J('tv-ticket', 'Air ticket sold as agent', 'A ticket issued through BSP for a customer.', 'f:Fare collected:60000; c:Agent commission:3000; s:Service fee charged:1000; V',
  'dr debtors f+s*(1+v/100) | cr airlinepay f-c | cr commrev c+s | cr vatout s*v/100',
  { x: 'An agent records only its commission and service fee as revenue. The fare belongs to the airline and is a payable.', tax: 'VAT applies to the agent\'s own service fee. {{verify}}', verify: true });
J('tv-bsp-pay', 'BSP settlement to airlines', 'Fortnightly settlement through IATA BSP.', 'a:Amount settled:57000',
  'dr airlinepay a | cr bank a',
  { x: 'Clears the amount owed to airlines.' });
J('tv-package', 'Tour or trekking package sold to a foreign tourist', 'A full package sold as principal.', 'a:Package price in NPR:500000',
  'dr bank a | cr advcust a',
  { x: 'When the agency organises and controls the whole trip it is the principal: the full price is revenue, recognised as the trip happens.' });
J('tv-package-earn', 'Package revenue recognised on completing the trip', 'Trip completed.', 'a:Package price:500000',
  'dr advcust a | cr tourrev a',
  { x: 'Revenue moves from contract liability to revenue as the service is delivered.', tax: 'Check the VAT and foreign currency rules for tourism services. {{verify}}', verify: true });
J('tv-package-cost', 'Costs of the tour paid to hotels, guides and transport', 'Suppliers paid for the trip.', 'h:Hotels:150000; g:Guides and porters:80000; t:Transport:60000',
  'dr ticketcost h+g+t | cr bank h+g+t',
  { x: 'Direct trip costs are cost of sales.', tax: 'Withhold TDS where it applies (transport, service fees to individuals).' });
J('tv-permits', 'Trekking permits and TIMS collected from clients', 'Fees collected and paid to the government.', 'a:Permit fees:40000',
  'dr bank a | cr feepay a',
  { x: 'Government fees collected from tourists are passed through; they are never the agency\'s revenue.' });
J('tv-permits-pay', 'Permit fees paid to the government', 'Permits issued.', 'a:Permit fees:40000',
  'dr feepay a | cr bank a',
  { x: 'Clears the pass through liability.' });
J('tv-guide-insurance', 'Insurance for guides and porters', 'Mandatory insurance premium.', 'a:Premium:20000',
  'dr insurance a | cr bank a',
  { x: 'Required insurance for trekking staff is an operating cost.', verify: true });

// NGO and INGO ----------------------------------------------------------
I('ngo');
S('opening');
J('ng-general-fund', 'Opening general fund from members', 'Membership fees and initial contributions.', 'a:Contributions:200000',
  'dr bank a | cr genfund a',
  { x: 'An NGO has no owners. Its net assets are funds: unrestricted (general) or restricted by donors.' });
S('sales');
J('ng-grant-receive', 'Restricted grant received from a donor', 'A donor transfers money for a specific project.', 'a:Grant received:5000000',
  'dr bank a | cr advdonor a',
  { x: 'Under NAS 20 and the grant agreement, a restricted grant is deferred and recognised as income as it is spent on the project. Unspent money is a liability because it may have to be returned.', tip: 'Foreign grants need Social Welfare Council approval before use.', ref: 'Social Welfare Act 2049', verify: true });
J('ng-grant-recognise', 'Grant income recognised as spent', 'Month or year end: income matched to programme spending.', 'a:Grant used:3000000',
  'dr advdonor a | cr grantinc a',
  { x: 'Income equals the eligible spending in the period, so the project nets to nil and the unspent balance stays as a liability.' });
J('ng-donation', 'Unrestricted donation received', 'A general donation with no conditions.', 'a:Donation:100000',
  'dr bank a | cr donationinc a',
  { x: 'Unrestricted donations are income when received.' });
J('ng-membership', 'Membership fees received', 'Annual fees from members.', 'a:Fees:50000',
  'dr bank a | cr membershipinc a',
  { x: 'Membership fees are unrestricted income of the year they cover.' });
S('ops');
J('ng-programme', 'Programme expenses on a project', 'Field activities, trainings and materials.', 'a:Programme spending:2500000; T:service-other; s:Part paid to individual trainers:200000',
  'dr progexp a | cr tdspay s*t/100 | cr bank a-s*t/100',
  { x: 'Spending on the project\'s purpose is programme expenditure, shown apart from administration so donors can see how much reaches beneficiaries.', tax: 'An NGO exempt from income tax must still deduct TDS on its payments.' });
J('ng-asset-grant', 'Asset bought from a project grant', 'A vehicle bought from donor money.', 'a:Cost:3500000',
  'dr vehicle a | cr bank a | dr advdonor a | cr capfund a',
  { x: 'The asset is capitalised; the grant used for it moves to a capital fund, released as the asset is depreciated (the deferred income approach).' });
J('ng-capfund-release', 'Capital fund released with depreciation', 'Year end.', 'd:Depreciation:700000',
  'dr depn d | cr accdep d | dr capfund d | cr grantinc d',
  { x: 'Depreciation is matched by an equal release of the capital fund, so donor funded assets do not create a deficit.' });
J('ng-refund-donor', 'Unspent grant returned to the donor', 'Project closes with money left.', 'a:Refund:200000',
  'dr advdonor a | cr bank a',
  { x: 'Returning unspent funds reduces the liability; it is never an expense.' });
J('ng-cost-share', 'Shared office costs allocated to projects', 'Rent and admin shared between donors.', 'a:Cost allocated:300000',
  'dr progexp a | cr rent a',
  { x: 'Allocate shared costs on a documented basis (staff time, floor area) agreed with donors.' });
S('closing');
J('ng-surplus', 'Surplus for the year to the general fund', 'Year end.', 'a:Surplus:150000',
  'dr pl a | cr genfund a',
  { x: 'An NGO\'s surplus belongs to its funds, not to owners. The income statement is called the income and expenditure account.' });
J('ng-restricted-transfer', 'Transfer between restricted and general funds', 'A donor releases a restriction.', 'a:Amount released:100000',
  'dr restfund a | cr genfund a',
  { x: 'Transfers between funds show in the statement of changes in funds; they are not income.' });

// Saving and credit cooperatives ---------------------------------------
I('coop');
S('opening');
J('cp-share', 'Member share capital collected', 'New members buy shares.', 'a:Share capital:500000',
  'dr bank a | cr memshare a',
  { x: 'Member shares are equity of the cooperative.', ref: 'Cooperative Act 2074' });
S('ops');
J('cp-saving', 'Member savings deposited', 'Members deposit regular or fixed savings.', 'a:Savings:2000000',
  'dr bank a | cr memdep a',
  { x: 'Member savings are liabilities: the cooperative owes them back with interest.' });
J('cp-saving-interest', 'Interest credited on member savings', 'Quarterly interest on deposits.', 'a:Gross interest:80000; t:TDS on interest:6:%',
  'dr interestdep a | cr tdspay a*t/100 | cr memdep a-a*t/100',
  { x: 'Interest on deposits is the main cost of a savings cooperative.', tax: 'Withholding on interest paid to members follows section 88; check the current rate for cooperative members. {{verify}}', verify: true });
J('cp-loan', 'Loan disbursed to a member', 'A member borrows against security.', 'a:Loan:500000; s:Service charge:1:%',
  'dr memloan a | cr bank a-a*s/100 | cr miscinc a*s/100',
  { x: 'Loans to members are the cooperative\'s main asset. A service charge on disbursement is income (strictly part of the effective rate).' });
J('cp-loan-interest', 'Interest on member loans collected', 'Monthly instalments with interest.', 'p:Principal collected:40000; i:Interest collected:6000',
  'dr bank p+i | cr memloan p | cr loaninterest i',
  { x: 'Interest income is the main revenue. Many cooperatives recognise interest on a cash basis for bad loans as the regulator directs.' });
J('cp-interest-accrue', 'Interest accrued on good loans', 'Year end: interest due but not collected on performing loans.', 'a:Accrued interest:50000',
  'dr intrec a | cr loaninterest a',
  { x: 'Accrue interest on performing loans only. Interest on overdue loans goes to interest suspense.' });
J('cp-loan-loss', 'Loan loss provision by ageing', 'Year end: provision as the Department of Cooperatives directs.', 'a:Provision required:120000',
  'dr baddebt a | cr loanloss a',
  { x: 'Provisions rise with the age of overdue loans (for example good, doubtful and bad categories).', ref: 'Department of Cooperatives directives', verify: true });
S('closing');
J('cp-appropriation', 'Appropriation of net surplus', 'Year end distribution required by the Cooperative Act.', 'p:Net surplus:1000000; r:Statutory reserve:25:%; f:Cooperative development fund:0.5:%; d:Patronage refund:10:%',
  'dr retained p*(r+f+d)/100 | cr statres p*r/100 | cr coopfund p*f/100 | cr patronpay p*d/100',
  { x: 'A cooperative must transfer a minimum share of its surplus to the statutory reserve and other funds before distributing to members.', ref: 'Cooperative Act 2074, section 63', verify: true });
J('cp-dividend', 'Dividend on member shares', 'General assembly approves dividend.', 'a:Dividend:150000; t:Tax withheld:5:%',
  'dr divdecl a | cr divpay a-a*t/100 | cr tdspay a*t/100',
  { x: 'Dividend on member shares is an appropriation of surplus.', verify: true });

// Banks and microfinance ----------------------------------------------
I('bank');
S('ops');
J('bk-deposit', 'Customer deposit received', 'Saving, current or fixed deposits.', 'a:Deposits:10000000',
  'dr nrbbal a | cr custdeposit a',
  { x: 'Deposits are the bank\'s liabilities. Part of them must be kept with NRB as the cash reserve ratio.' });
J('bk-loan', 'Loan disbursed to a customer', 'A term or working capital loan.', 'a:Loan:5000000',
  'dr custloan a | cr nrbbal a',
  { x: 'Loans and advances are the bank\'s main assets, measured at amortised cost under NFRS 9.' });
J('bk-interest-accrue', 'Interest accrued on performing loans', 'Month end.', 'a:Interest accrued:45000',
  'dr intrec a | cr loaninterest a',
  { x: 'Interest on performing loans is income on accrual.' });
J('bk-interest-suspense', 'Interest on a non performing loan held in suspense', 'Interest due on an overdue loan.', 'a:Interest due:30000',
  'dr intrec a | cr intsusp a',
  { x: 'NRB directives keep interest on non performing loans out of income until it is actually received.' , ref: 'NRB Unified Directives', verify: true });
J('bk-suspense-received', 'Suspended interest received in cash', 'The borrower pays overdue interest.', 'a:Interest received:30000',
  'dr nrbbal a | cr intrec a | dr intsusp a | cr loaninterest a',
  { x: 'When cash arrives the receivable is collected and the suspended interest becomes income.' });
J('bk-deposit-interest', 'Interest paid on deposits', 'Quarterly interest to depositors.', 'a:Gross interest:200000; T:interest-other',
  'dr interestdep a | cr tdspay a*t/100 | cr custdeposit a-a*t/100',
  { x: 'Interest on deposits is the bank\'s main cost.', tax: '6% final for natural persons, 15% for others (section 88). Use the right rate for each depositor.' });
J('bk-llp', 'Loan loss provision', 'Year end: provision on loans by NRB classification and NFRS 9 expected loss.', 'a:Additional provision:500000',
  'dr baddebt a | cr loanloss a',
  { x: 'Banks provide the higher of the NRB regulatory provision and the NFRS 9 expected credit loss.', tax: 'Banks may deduct loan loss provision within the limits set in the Act and IRD circulars.', ref: 'NRB Unified Directives; Income Tax Act section 59', verify: true });
J('bk-regulatory-reserve', 'Transfer to regulatory reserve', 'Year end as NRB requires (for example on accrued interest and deferred tax).', 'a:Transfer:300000',
  'dr retained a | cr regres a',
  { x: 'A regulatory reserve is set aside from retained earnings and cannot be distributed.' });
J('bk-statutory-reserve', 'Transfer to general reserve required by the Bank and Financial Institution Act', 'Year end.', 'p:Net profit:10000000; r:Transfer rate:20:%',
  'dr retained p*r/100 | cr statres p*r/100',
  { x: 'Banks must transfer a share of each year\'s profit to the general reserve.', ref: 'Bank and Financial Institution Act 2073, section 44', verify: true });

export default list;
