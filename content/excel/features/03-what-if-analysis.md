---
title: "What if analysis: Goal Seek, Data Tables, Scenarios and Solver"
section: features
order: 3
summary: "Answering 'what would it take' questions: Goal Seek for a target profit, gross up of a net payment and break even, one and two variable Data Tables for sensitivity, Scenario Manager for best, base and worst cases, Solver for allocation and optimisation, and building a simple sensitivity model a client can read."
act: Microsoft Excel
refs: ["Intermediate to advanced"]
last_updated: 2026-12-10
last_verified: 2026-12-10
updated_fy: "2083/84"
verify: false
sources:
  - label: Microsoft support, introduction to what if analysis
    url: https://support.microsoft.com/excel
tags: [excel, what if analysis, goal seek, data table, sensitivity analysis, scenario manager, solver, break even, gross up, optimisation, projections, circular reference, iterative calculation]
related: [excel/functions/07-financial-functions, advisory/projections/01-projected-statements-and-dscr, excel/practice/03-tips-tricks-and-good-modelling]
---

## Key points

- Goal Seek changes one input to reach one target. Data Tables show many inputs at once. Scenarios store whole sets of inputs. Solver changes several inputs under limits.
- All of them need a model with inputs in cells and outputs calculated by formula. A hard typed result cannot be analysed.

## Goal Seek

Data, What If Analysis, Goal Seek.

- Set cell: the formula cell (net profit).
- To value: the target (10,00,000).
- By changing cell: one input (sales units).

### Uses in practice

| Question | Set cell | To value | By changing |
| --- | --- | --- | --- |
| Units to break even | Profit | 0 | Units |
| Gross amount so the payee receives 1,00,000 after 15% TDS | Net payable | 100000 | Gross |
| Price to earn a 25% margin | Margin % | 0.25 | Price |
| Loan amount for an EMI of 50,000 | EMI | 50000 | Loan |
| Rent that gives a 10% yield | Yield | 0.10 | Rent |

Simple gross ups have a formula too: gross = net / (1 - rate). Goal Seek is handy when the chain has several steps, such as TDS and VAT on the same payment.

## Data Tables

### One variable

Inputs down a column (growth rates 0% to 20%), and in the cell above and to the right of the first input, a link to the output (`=NetProfit`). Select the block, Data, What If Analysis, Data Table, Column input cell: the growth rate input cell on the model.

### Two variable

Prices across the top row, volumes down the left column, the output link in the top left corner. Data Table, Row input cell: price; Column input cell: volume. Every combination is calculated.

Data Tables recalculate with every change and slow large files. File, Options, Formulas, "Automatic except for data tables", then press F9 when you want them refreshed.

The input cells must be on the same sheet as the Data Table. Put a link from the model's input to a cell on the table sheet if needed.

## Scenario Manager

Data, What If Analysis, Scenario Manager. Add a scenario for each case, each with the same changing cells (sales growth, gross margin, interest rate) and different values. Summary creates a sheet comparing results side by side.

Many modellers prefer a scenario switch they can see: a cell with 1, 2 or 3 and each input as `=CHOOSE(Switch, Base, Best, Worst)`. Readers can follow it without opening a dialog.

## Solver

File, Options, Add ins, Manage Excel Add ins, tick Solver. It appears on the Data tab.

- Objective: the cell to maximise, minimise or hit.
- Variable cells: the inputs Solver may change.
- Constraints: limits such as capacity, budget, whole numbers, at least or at most.
- Method: Simplex LP for linear problems, GRG Nonlinear for smooth non linear ones, Evolutionary for the rest.

### Examples

| Problem | Objective | Variables | Constraints |
| --- | --- | --- | --- |
| Product mix | Maximise contribution | Units of each product | Machine hours, labour hours, demand caps |
| Find which invoices make up a payment | Difference = 0 | 1 or 0 for each invoice | Binary |
| Least cost transport | Minimise cost | Quantity per route | Supply, demand |
| Budget allocation | Maximise return | Amount per project | Total budget, minimums |

The invoice matching use is a common reconciliation rescue: a customer paid 4,37,850 against a dozen open bills; Solver picks the combination. If several combinations work, Solver finds one; confirm with the customer.

## Circular references and iteration

Interest on an overdraft that depends on the closing balance, or a bonus that depends on profit after bonus, creates a circular reference. Either solve it algebraically (bonus = profit before bonus x rate / (1 + rate)) or turn on File, Options, Formulas, Enable iterative calculation. Add a switch cell that breaks the loop when needed, and note it on the cover sheet.

## Common mistakes

- Running Goal Seek on a cell that contains a typed number.
- Leaving a Data Table on automatic in a big model and wondering why every edit takes seconds.
- Accepting a Solver answer without checking that the constraints make business sense.
