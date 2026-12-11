// Industry entries, part 4: investment and holding companies; private equity and venture capital funds and their
// fund managers. Original wording. Capital gains rates come from rates.js through the CG token.
import { book } from '../../lib/books.js';
import { RATES } from '../rates.js';

const { list, S, I, J } = book();
const CORP = RATES.corporate.general * 100;

// Investment and holding companies ----------------------------------------
I('investment');
S('invest');
J('iv-buy-trading', 'Listed shares bought for trading (fair value through profit or loss)', 'Shares bought on NEPSE for short term gains.', 'p:Price of shares:1000000; c:Brokerage, SEBON fee and DP charge:4500',
  'dr invst p | dr brokerage c | cr bank p+c',
  { x: 'Shares held for trading are measured at fair value through profit or loss (NFRS 9). Transaction costs on these are expensed at once, not added to cost.', tax: 'For tax, cost includes the brokerage, so keep a separate tax cost register for capital gains.', mis: 'Adding brokerage to the carrying amount of trading shares, then showing it again as a fair value loss.' });
J('iv-buy-strategic', 'Shares bought as a long term holding (fair value through OCI)', 'A stake bought to hold, not to trade.', 'p:Price of shares:5000000; c:Brokerage and fees:20000',
  'dr invest p+c | cr bank p+c',
  { x: 'An equity investment not held for trading may be designated at fair value through OCI on purchase (NFRS 9). The choice cannot be reversed. Transaction costs are part of cost.' });
J('iv-ipo-allot', 'Shares allotted in an IPO or right issue', 'Allotment after applying through ASBA (C-ASBA or Mero Share).', 'u:Shares allotted:1000; p:Price per share:100',
  'dr invst u*p | cr bank u*p',
  { x: 'Under ASBA the application money stays blocked in your bank account, so there is no entry on applying. Book the investment only on allotment; unallotted money is simply released.', tip: 'Tie the allotment to the CDSC statement and the bank debit on the same date.' });
J('iv-bonus-tax', 'Bonus shares received: tax paid on them', 'A company issues bonus shares out of its profit and collects the 5% tax in cash.', 'a:Face value of bonus shares:100000; T:dividend',
  'dr taxexp a*t/100 | cr bank a*t/100',
  { x: 'Bonus shares themselves need no entry: you hold more shares at the same total cost, so the cost per share falls. Update the share register. The only entry is the tax, which is a final tax on the deemed dividend.', tax: 'Bonus shares from accumulated profit are a capitalisation of profit and so a dividend; 5% final withholding. Bonus shares issued from share premium are not a distribution.', ref: 'Income Tax Act 2058, sections 2 and 54' });
J('iv-dividend', 'Cash dividend received (investment business)', 'Dividend credited by the issuing company net of 5% tax.', 'a:Gross dividend:200000; T:dividend',
  'dr bank a-a*t/100 | dr taxexp a*t/100 | cr divrev a',
  { x: 'For an investment company dividends are revenue from its main activity, so they are shown as revenue, not other income. The 5% withheld is a final tax.', tax: 'Final withholding on dividends from resident companies (section 92); not taxed again.' });
J('iv-sell-trading', 'Trading shares sold: book gain and capital gains tax', 'Shares sold on NEPSE; the broker withholds tax on the gain over tax cost.', 'k:Carrying amount (last fair value):1100000; b:Tax cost including brokerage:1004500; s:Net sale proceeds:1200000; CG:listedEntity',
  'dr bank s-(s-b)*g/100 | dr advtax (s-b)*g/100 | cr invst k | cr gainrev s-k',
  { x: 'The book gain is proceeds less the last fair value, because earlier increases were already taken to profit. Tax is withheld on proceeds less the original cost, so the two gains differ.', tax: 'Section 95Ka(2): 10% advance tax for a resident entity on listed shares; set it off against the year\'s tax. A dealer registered to trade securities is outside this withholding.', ref: 'Income Tax Act 2058, section 95Ka(2)' });
J('iv-sell-strategic', 'Long term shares sold (fair value through OCI)', 'A strategic holding is sold.', 'k:Carrying amount (last fair value):6000000; b:Tax cost:5020000; s:Net sale proceeds:6300000; CG:listedEntity',
  'dr bank s-(s-b)*g/100 | dr advtax (s-b)*g/100 | cr invest k | cr ocifv s-k',
  { x: 'For shares at fair value through OCI the last change also goes to OCI, and nothing is recycled to profit on sale. The total gain already sits in the fair value reserve; move it to retained earnings (next entry).', also: ['iv-reserve-transfer'] });
J('iv-reserve-transfer', 'Fair value reserve moved to retained earnings after a sale', 'After a strategic holding is sold.', 'a:Reserve relating to the shares sold:1280000',
  'dr fvres a | cr retained a',
  { x: 'A transfer within equity. It does not pass through profit or OCI; show it in the statement of changes in equity.' });
J('iv-fv-trading', 'Year end fair value change on the trading portfolio', 'Shares valued at the NEPSE closing price.', 'a:Increase in market value (negative for a fall):150000',
  'dr invst a | cr fvrev a',
  { x: 'The change is taken to profit for trading shares. Enter a negative figure for a fall; the entry turns around by itself.', tax: 'Unrealised: not taxed until sale. Book it as a temporary difference for deferred tax (next entry).', also: ['iv-deferred-tax'] });
J('iv-fv-strategic', 'Year end fair value change on long term holdings', 'Strategic shares valued at market or by a valuer.', 'a:Increase in fair value (negative for a fall):400000',
  'dr invest a | cr ocifv a',
  { x: 'Changes go to OCI and build up in the fair value reserve. There is no impairment test for these shares; a fall is just a negative fair value change.' });
J('iv-deferred-tax', 'Deferred tax on unrealised gains', 'Year end: tax on gains that will be taxed when sold.', `a:Unrealised gain in the books:150000; r:Tax rate on the gain:${CORP}:%`,
  'dr dtexp a*r/100 | cr dtl a*r/100',
  { x: 'The carrying amount is above the tax cost, so tax will be payable on sale: a deferred tax liability (NAS 12). For gains taken to OCI, the deferred tax also goes to OCI.', verify: true, tax: 'Use the rate expected when the shares are sold. {{verify}}' });
J('iv-associate-buy', 'Stake bought in an associate', 'Twenty to fifty percent of a company bought, giving significant influence.', 'a:Cost of the stake:20000000',
  'dr invassoc a | cr bank a',
  { x: 'Significant influence (usually 20% to 50% of voting power) makes the company an associate, accounted for by the equity method (NAS 28).' });
J('iv-associate-profit', 'Share of an associate\'s profit for the year', 'Year end: the associate reports its profit.', 'p:Associate\'s profit for the year:10000000; h:Your holding:30:%',
  'dr invassoc p*h/100 | cr assocshare p*h/100',
  { x: 'Under the equity method the investment rises by your share of profit, and the share is shown in profit or loss. A share of loss reduces it (enter a negative profit).', tax: 'Not taxable; tax follows the dividend actually received.' });
J('iv-associate-dividend', 'Dividend received from an associate', 'The associate pays a dividend.', 'a:Gross dividend:1500000; T:dividend',
  'dr bank a-a*t/100 | dr taxexp a*t/100 | cr invassoc a',
  { x: 'Under the equity method a dividend is a return of part of the investment, so it reduces the carrying amount instead of being income. In separate financial statements at cost, it is dividend income.' });
J('iv-subsidiary', 'Investment in a subsidiary (separate financial statements)', 'Control obtained, for example over 50% of voting shares.', 'a:Cost of shares:50000000',
  'dr invsub a | cr bank a',
  { x: 'In its own separate statements a holding company may carry subsidiaries at cost, at fair value or by the equity method (NAS 27). The group statements consolidate them (NFRS 10).' });
J('iv-debenture-interest', 'Interest received on debentures or bonds', 'Half yearly coupon credited net of TDS.', 'a:Gross interest:500000; T:interest-other',
  'dr bank a-a*t/100 | dr advtax a*t/100 | cr interestinc a',
  { x: 'Debentures held to collect interest are carried at amortised cost (NFRS 9). The TDS is an advance tax for an entity.' });
J('iv-mf-units', 'Mutual fund units bought', 'Units of a SEBON approved open or closed end fund.', 'a:Amount invested:1000000',
  'dr mfunits a | cr bank a',
  { x: 'Fund units are usually measured at fair value through profit or loss, since they are not pure equity of the fund.' });
S('expense');
J('iv-dp-fee', 'Demat, DP and custody charges', 'Annual DP renewal and transaction charges.', 'a:Charges:5000',
  'dr depfee a | cr bank a',
  { x: 'Running costs of holding securities are administrative expenses.' });
S('finance');
J('iv-margin-loan', 'Margin loan taken against listed shares', 'A bank lends against pledged shares.', 'a:Loan:5000000',
  'dr bank a | cr stloan a',
  { x: 'Pledged shares stay your asset; disclose the pledge. Loan limits and margin calls follow the NRB margin lending directive. {{verify}}', verify: true });

// Private equity, venture capital and specialized investment funds -----------
I('pe');
S('opening');
J('pe-first-close', 'Fund units issued to investors at first close', 'Investors pay for units of a closed end specialized investment fund.', 'a:Money received for units:200000000',
  'dr bank a | cr unitcap a',
  { x: 'Record only money actually received or called. Total commitments are disclosed in the notes, not booked.', ref: 'Specialized Investment Fund Regulation 2075 (SEBON)', verify: true });
J('pe-capital-call', 'Capital call issued to investors', 'The fund draws down part of the commitments for a deal.', 'a:Amount called:100000000',
  'dr callrec a | cr unitcap a',
  { x: 'A call creates a receivable from investors and increases unit capital.' });
J('pe-call-receipt', 'Capital call money received', 'Investors pay the drawdown.', 'a:Amount received:100000000',
  'dr bank a | cr callrec a',
  { x: 'Clears the call receivable. Follow up defaulting investors under the fund agreement.' });
S('invest');
J('pe-invest', 'Investment in a portfolio company', 'Equity, preference shares or convertible instruments bought in an unlisted company.', 'a:Amount invested:150000000',
  'dr invfv a | cr bank a',
  { x: 'An investment entity does not consolidate the companies it controls or equity account its associates. It measures them all at fair value through profit or loss (NFRS 10 investment entity exception; NAS 28 para 18 for venture capital).', mis: 'Consolidating a controlled portfolio company in the fund\'s statements.' });
J('pe-deal-cost', 'Deal, valuation and due diligence costs', 'Legal, tax and valuation work on a deal.', 'a:Costs:3000000; T:service-vat',
  'dr dealcost a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'For investments at fair value through profit or loss, transaction costs are expensed, not added to the investment.' });
J('pe-fv-gain', 'Year end fair value change on the portfolio', 'Portfolio valued by the manager or an independent valuer.', 'a:Increase in fair value (negative for a fall):30000000',
  'dr invfv a | cr fvrev a',
  { x: 'Unlisted holdings are valued with recognised methods such as recent rounds, earnings multiples or discounted cash flow (NFRS 13, level 3). Disclose the method and key inputs.', tax: 'Unrealised: taxed only on exit.' });
J('pe-portfolio-dividend', 'Dividend from a portfolio company', 'A portfolio company pays a dividend.', 'a:Gross dividend:5000000; T:dividend',
  'dr bank a-a*t/100 | dr taxexp a*t/100 | cr divrev a',
  { x: 'Dividends are investment revenue of the fund.' });
J('pe-exit', 'Exit: stake in a portfolio company sold', 'Sale to a strategic buyer or another fund.', 'k:Carrying amount (last fair value):180000000; b:Cost of the stake:150000000; s:Sale proceeds:210000000; CG:unlistedEntity',
  'dr bank s-(s-b)*g/100 | dr advtax (s-b)*g/100 | cr invfv k | cr gainrev s-k',
  { x: 'The book gain is proceeds less the last fair value. The buyer or the person transferring title withholds tax on the gain over cost.', tax: 'Section 95Ka: 15% for a resident entity selling unlisted shares. Whether a specialized investment fund itself is taxed, or only its unit holders, needs confirming. {{verify}}', verify: true, ref: 'Income Tax Act 2058, section 95Ka' });
S('expense');
J('pe-mgmt-fee', 'Management fee to the fund manager', 'Quarterly fee on committed or invested capital.', 'c:Capital the fee is charged on:300000000; r:Annual fee rate:2:%; q:Months in the period:3',
  'dr mgmtfeeexp c*r/100*q/12 | cr mgmtfeepay c*r/100*q/12',
  { x: 'The fee follows the fund agreement, usually on commitments during the investment period and on invested capital after it.', tax: 'The manager charges VAT on its fee; a fund that is not VAT registered bears it as a cost. Deduct TDS when paying (next entry).', also: ['pe-mgmt-fee-pay'] });
J('pe-mgmt-fee-pay', 'Management fee paid', 'Payment to the manager after TDS.', 'a:Fee payable:1500000; T:service-vat',
  'dr mgmtfeepay a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'TDS of 1.5% applies when the manager is VAT registered.' });
J('pe-carry', 'Carried interest accrued to the manager', 'Year end: profit above the hurdle return shared with the manager.', 'p:Profit above the hurdle:50000000; r:Carry share:20:%',
  'dr carryexp p*r/100 | cr carrypay p*r/100',
  { x: 'Carry is the manager\'s share of profit, usually 20%, paid only after investors get back their capital and a hurdle return. Accrue it on the basis of fair values at year end, as the fund agreement sets out.', verify: true });
J('pe-sebon-fee', 'SEBON annual fee and fund administration costs', 'Regulatory renewal, custodian and audit.', 'a:Fees:500000',
  'dr taxesfees a | cr bank a',
  { x: 'Regulatory and custody costs of the fund.', verify: true });
S('finance');
J('pe-distribution', 'Distribution declared to unit holders', 'Exit proceeds distributed under the waterfall.', 'a:Distribution:100000000',
  'dr divdecl a | cr distpay a',
  { x: 'Distributions follow the waterfall in the fund agreement: return of capital, hurdle, catch up, then the profit split.' });
J('pe-distribution-pay', 'Distribution paid to unit holders', 'Payment after tax deducted at source.', 'a:Distribution payable:100000000; T:dividend',
  'dr distpay a | cr tdspay a*t/100 | cr bank a-a*t/100',
  { x: 'Deduct tax as the law requires for the type of unit holder and the nature of the distribution. {{verify}}', verify: true });
J('pe-redeem', 'Fund wound up: capital returned to unit holders', 'At the end of the fund life.', 'a:Capital returned:200000000',
  'dr unitcap a | cr bank a',
  { x: 'Unit capital is extinguished when returned. Final accounts and SEBON approval close the fund.' });
S('sales');
J('pe-fm-fee', 'Fund manager bills its management fee', 'The manager company invoices the fund.', 'a:Fee excluding VAT:1500000; V',
  'dr debtors a*(1+v/100) | cr mgmtfeeinc a | cr vatout a*v/100',
  { x: 'For the manager, fees are revenue earned over the period of management (NFRS 15).' });
J('pe-fm-carry', 'Fund manager recognises carried interest', 'Carry becomes highly probable, usually near exits.', 'a:Carried interest:10000000',
  'dr debtors a | cr carryinc a',
  { x: 'Carry is variable consideration. Recognise it only when a significant reversal is highly unlikely, which is often not until exits are done.', verify: true });
J('pe-fm-sponsor', 'Fund manager\'s own investment in the fund', 'The manager subscribes to units as sponsor.', 'a:Units bought:20000000',
  'dr invest a | cr bank a',
  { x: 'Fund rules require the manager to hold a minimum share of the fund so its interests align with investors. {{verify}}', verify: true });

export default list;
