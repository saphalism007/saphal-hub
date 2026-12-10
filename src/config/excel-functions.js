// Every Excel worksheet function, grouped by Microsoft's categories. The list of names, categories and the
// version each first appeared in follows Microsoft's "Excel functions by category" page (checked 10 Dec 2026).
// Syntax is Excel's own argument list; descriptions and examples are written for this app.
// Line format: NAME | arguments | what it does | example | version (blank = every current version).
// Versions: 2010, 2013, 2016, 2019, 2021, 2024, 365 (Microsoft 365 and Excel for the web only).

const RAW = `
# Math and trigonometry
ABS|number|Removes the sign, so negative figures become positive.|=ABS(-2500) gives 2500|
ACOS|number|Inverse cosine, in radians.|=ACOS(0.5)|
ACOSH|number|Inverse hyperbolic cosine.|=ACOSH(10)|
ACOT|number|Inverse cotangent, in radians.|=ACOT(2)|2013
ACOTH|number|Inverse hyperbolic cotangent.|=ACOTH(6)|2013
AGGREGATE|function_num, options, ref1, [ref2]...|SUM, AVERAGE, MAX, LARGE and 15 other calculations that can skip errors, hidden rows and nested subtotals.|=AGGREGATE(9,6,D2:D500) sums D while ignoring #N/A and other errors|
ARABIC|text|Turns a Roman numeral into a number.|=ARABIC("MMXXVI") gives 2026|
ASIN|number|Inverse sine, in radians.|=ASIN(1)|
ASINH|number|Inverse hyperbolic sine.|=ASINH(2)|
ATAN|number|Inverse tangent, in radians.|=ATAN(1)|
ATAN2|x_num, y_num|Angle of a point from the x axis, in radians.|=ATAN2(1,1)|
ATANH|number|Inverse hyperbolic tangent.|=ATANH(0.5)|
BASE|number, radix, [min_length]|Writes a number in another base, such as binary or hexadecimal.|=BASE(255,16) gives FF|2013
CEILING|number, significance|Rounds up to the nearest multiple. Kept for older files; prefer CEILING.MATH.|=CEILING(1234,100) gives 1300|
CEILING.MATH|number, [significance], [mode]|Rounds up to the nearest multiple, with control over negative numbers.|=CEILING.MATH(7.2) gives 8|2013
CEILING.PRECISE|number, [significance]|Rounds up to a multiple, always towards plus infinity.|=CEILING.PRECISE(-4.3) gives -4|
COMBIN|number, number_chosen|Number of ways to choose items without regard to order.|=COMBIN(10,3) gives 120|
COMBINA|number, number_chosen|Combinations where items may repeat.|=COMBINA(4,3) gives 20|2013
COS|number|Cosine of an angle in radians.|=COS(PI())|
COSH|number|Hyperbolic cosine.|=COSH(1)|
COT|number|Cotangent of an angle in radians.|=COT(1)|2013
COTH|number|Hyperbolic cotangent.|=COTH(1)|2013
CSC|number|Cosecant of an angle in radians.|=CSC(1)|2013
CSCH|number|Hyperbolic cosecant.|=CSCH(1)|2013
DECIMAL|text, radix|Turns a number written in another base into a decimal number.|=DECIMAL("FF",16) gives 255|2013
DEGREES|angle|Radians to degrees.|=DEGREES(PI()) gives 180|
EVEN|number|Rounds away from zero to the next even whole number.|=EVEN(3.1) gives 4|
EXP|number|e raised to a power.|=EXP(1)|
FACT|number|Factorial.|=FACT(5) gives 120|
FACTDOUBLE|number|Double factorial.|=FACTDOUBLE(7) gives 105|
FLOOR|number, significance|Rounds down to a multiple. Kept for older files; prefer FLOOR.MATH.|=FLOOR(1299,100) gives 1200|
FLOOR.MATH|number, [significance], [mode]|Rounds down to the nearest multiple.|=FLOOR.MATH(1299,100) gives 1200|2013
FLOOR.PRECISE|number, [significance]|Rounds down to a multiple, always towards minus infinity.|=FLOOR.PRECISE(-4.3) gives -5|
GCD|number1, [number2]...|Greatest common divisor.|=GCD(24,36) gives 12|
INT|number|Rounds down to the whole number below.|=INT(8.9) gives 8|
ISO.CEILING|number, [significance]|Rounds up to a multiple, the ISO way.|=ISO.CEILING(4.3)|2013
LCM|number1, [number2]...|Least common multiple.|=LCM(4,6) gives 12|
LET|name1, value1, [name2, value2]..., calculation|Names parts of a formula so they are worked out once and the formula reads clearly.|=LET(t,B2*0.13,B2+t)|2021
LN|number|Natural logarithm.|=LN(10)|
LOG|number, [base]|Logarithm to a base, 10 if left out.|=LOG(1000) gives 3|
LOG10|number|Base 10 logarithm.|=LOG10(100) gives 2|
MDETERM|array|Determinant of a square matrix.|=MDETERM(A1:B2)|
MINVERSE|array|Inverse of a square matrix.|=MINVERSE(A1:B2)|
MMULT|array1, array2|Multiplies two matrices.|=MMULT(A1:B2,D1:E2)|
MOD|number, divisor|Remainder after division.|=MOD(ROW(),2)=0 marks even rows|
MROUND|number, multiple|Rounds to the nearest multiple.|=MROUND(1237,5) gives 1235|
MULTINOMIAL|number1, [number2]...|Multinomial of a set of numbers.|=MULTINOMIAL(2,3)|
MUNIT|dimension|Identity matrix of a given size.|=MUNIT(3)|2013
ODD|number|Rounds away from zero to the next odd whole number.|=ODD(2) gives 3|
PERCENTOF|data_subset, data_all|Share of a subset in the total, as a fraction.|=PERCENTOF(C2,C$2:C$20)|365
PI||The value of pi to 15 digits.|=PI()|
POWER|number, power|A number raised to a power. Same as the ^ operator.|=POWER(1.1,3)|
PRODUCT|number1, [number2]...|Multiplies all the arguments.|=PRODUCT(B2:D2)|
QUOTIENT|numerator, denominator|Whole number part of a division.|=QUOTIENT(17,5) gives 3|
RADIANS|angle|Degrees to radians.|=RADIANS(180)|
RAND||Random number from 0 up to 1, new on every recalculation.|=RAND()|
RANDARRAY|[rows], [columns], [min], [max], [integer]|A spilled block of random numbers.|=RANDARRAY(5,1,1,100,TRUE)|2021
RANDBETWEEN|bottom, top|Random whole number between two limits. Handy for picking audit samples.|=RANDBETWEEN(1,500)|
ROMAN|number, [form]|Number to Roman numeral as text.|=ROMAN(2026)|
ROUND|number, num_digits|Rounds to a number of decimals. Negative digits round to tens, hundreds and so on.|=ROUND(A2*13%,2)|
ROUNDDOWN|number, num_digits|Rounds towards zero.|=ROUNDDOWN(1234.56,-1) gives 1230|
ROUNDUP|number, num_digits|Rounds away from zero.|=ROUNDUP(1234.01,0) gives 1235|
SEC|number|Secant of an angle in radians.|=SEC(1)|2013
SECH|number|Hyperbolic secant.|=SECH(1)|2013
SEQUENCE|rows, [columns], [start], [step]|Spills a list of numbers, such as 1 to 12 or every fifth row.|=SEQUENCE(12) gives 1 to 12 down a column|2021
SERIESSUM|x, n, m, coefficients|Sum of a power series.|=SERIESSUM(2,0,1,A1:A4)|
SIGN|number|1 for positive, 0 for zero, minus 1 for negative.|=SIGN(B2)|
SIN|number|Sine of an angle in radians.|=SIN(PI()/2)|
SINH|number|Hyperbolic sine.|=SINH(1)|
SQRT|number|Square root.|=SQRT(144) gives 12|
SQRTPI|number|Square root of the number times pi.|=SQRTPI(2)|
SUBTOTAL|function_num, ref1, [ref2]...|Totals that respect filters. 9 is SUM, 109 also skips manually hidden rows.|=SUBTOTAL(109,D2:D500) totals only visible rows|
SUM|number1, [number2]...|Adds numbers and ranges.|=SUM(D2:D100)|
SUMIF|range, criteria, [sum_range]|Adds the cells that meet one condition.|=SUMIF(B:B,"Rent",D:D)|
SUMIFS|sum_range, criteria_range1, criteria1, ...|Adds the cells that meet several conditions. The workhorse for ledgers.|=SUMIFS(D:D,B:B,"Rent",C:C,">="&F1)|
SUMPRODUCT|array1, [array2]...|Multiplies matching items and adds the results. Also a conditional sum that works in every version.|=SUMPRODUCT((B2:B99="Cash")*D2:D99)|
SUMSQ|number1, [number2]...|Sum of squares.|=SUMSQ(3,4) gives 25|
SUMX2MY2|array_x, array_y|Sum of the differences of squares of two arrays.|=SUMX2MY2(A1:A5,B1:B5)|
SUMX2PY2|array_x, array_y|Sum of the sums of squares of two arrays.|=SUMX2PY2(A1:A5,B1:B5)|
SUMXMY2|array_x, array_y|Sum of squared differences of two arrays.|=SUMXMY2(A1:A5,B1:B5)|
TAN|number|Tangent of an angle in radians.|=TAN(PI()/4)|
TANH|number|Hyperbolic tangent.|=TANH(1)|
TRUNC|number, [num_digits]|Cuts off decimals without rounding.|=TRUNC(8.97,1) gives 8.9|

# Logical
AND|logical1, [logical2]...|TRUE only if every test is TRUE.|=AND(C2>=500000,D2="Unpaid")|
BYCOL|array, lambda(column)|Runs a LAMBDA on each column and returns one result per column.|=BYCOL(B2:M50,LAMBDA(c,SUM(c)))|2024
BYROW|array, lambda(row)|Runs a LAMBDA on each row and returns one result per row.|=BYROW(B2:M50,LAMBDA(r,MAX(r)))|2024
FALSE||The logical value FALSE.|=FALSE()|
IF|logical_test, value_if_true, [value_if_false]|Returns one value if a test is TRUE and another if FALSE.|=IF(D2>30,"Overdue","Current")|
IFERROR|value, value_if_error|Shows something else when a formula gives any error.|=IFERROR(B2/C2,0)|
IFNA|value, value_if_na|Catches only #N/A, so other errors still show. Safer than IFERROR around lookups.|=IFNA(VLOOKUP(A2,Master,2,0),"Not found")|2013
IFS|logical_test1, value1, [test2, value2]...|Checks tests in order and returns the value for the first TRUE. Replaces nested IFs.|=IFS(D2<=30,"0 to 30",D2<=90,"31 to 90",TRUE,"Over 90")|2019
LAMBDA|[parameter1, ...], calculation|Builds your own reusable function. Save it under a name in Name Manager.|=LAMBDA(x,ROUND(x*13/113,2))(B2)|2024
MAKEARRAY|rows, cols, lambda(r, c)|Builds an array by running a LAMBDA for each row and column position.|=MAKEARRAY(3,3,LAMBDA(r,c,r*c))|2024
MAP|array1, [array2]..., lambda|Runs a LAMBDA on each item and returns an array of the same shape.|=MAP(B2:B10,LAMBDA(v,IF(v<0,0,v)))|2024
NOT|logical|Reverses TRUE and FALSE.|=NOT(ISBLANK(A2))|
OR|logical1, [logical2]...|TRUE if any test is TRUE.|=OR(B2="Cash",B2="Bank")|
REDUCE|[initial_value], array, lambda(accumulator, value)|Rolls an array down to one value by applying a LAMBDA step by step.|=REDUCE(0,B2:B10,LAMBDA(a,v,a+v))|2024
SCAN|[initial_value], array, lambda(accumulator, value)|Like REDUCE but returns every step. A running balance in one formula.|=SCAN(0,D2:D50,LAMBDA(a,v,a+v))|2024
SWITCH|expression, value1, result1, [default_or_value2, result2]...|Matches one value against a list and returns the paired result.|=SWITCH(B2,"S","Shrawan","B","Bhadra","Other")|2016
TRUE||The logical value TRUE.|=TRUE()|
XOR|logical1, [logical2]...|TRUE when an odd number of tests are TRUE.|=XOR(B2>0,C2>0)|2013

# Lookup and reference
ADDRESS|row_num, column_num, [abs_num], [a1], [sheet_text]|Builds a cell address as text.|=ADDRESS(5,3) gives $C$5|
AREAS|reference|Number of areas in a reference.|=AREAS((A1:B2,D1:E2)) gives 2|
CHOOSE|index_num, value1, [value2]...|Picks the nth value from a list.|=CHOOSE(WEEKDAY(A2),"Sun","Mon","Tue","Wed","Thu","Fri","Sat")|
CHOOSECOLS|array, col_num1, [col_num2]...|Returns chosen columns of an array.|=CHOOSECOLS(A2:F100,1,4)|2024
CHOOSEROWS|array, row_num1, [row_num2]...|Returns chosen rows of an array.|=CHOOSEROWS(A2:F100,1,-1) gives first and last row|2024
COLUMN|[reference]|Column number of a reference.|=COLUMN(D1) gives 4|
COLUMNS|array|Number of columns in a range.|=COLUMNS(A1:F1) gives 6|
DROP|array, rows, [columns]|Removes rows or columns from the start or end of an array.|=DROP(A1:F100,1) removes the header row|2024
ENTITY|...|Returns a linked data type entity (Stocks, Geography and others).|Used through the Data Types gallery|365
EXPAND|array, rows, [columns], [pad_with]|Pads an array out to a given size.|=EXPAND(A1:B2,4,3,"")|2024
FIELDVALUE|value, field_name|Pulls a field, such as Price, from a linked data type.|=FIELDVALUE(A2,"Price")|365
FILTER|array, include, [if_empty]|Returns only the rows that meet a condition, and updates as data changes.|=FILTER(A2:E500,E2:E500="Unpaid","None")|2021
FORMULATEXT|reference|Shows the formula in a cell as text. Good for documenting a working.|=FORMULATEXT(D5)|2013
GETPIVOTDATA|data_field, pivot_table, [field1, item1]...|Reads a figure out of a pivot table by its labels.|=GETPIVOTDATA("Amount",$A$3,"Ledger","Rent")|
GROUPBY|row_fields, values, function, [field_headers], [total_depth], [sort_order], [filter_array]|A pivot style summary in one formula: groups rows and aggregates values.|=GROUPBY(B2:B500,D2:D500,SUM)|365
HLOOKUP|lookup_value, table_array, row_index_num, [range_lookup]|Looks across the top row and returns a value from a row below.|=HLOOKUP("Mangsir",A1:M5,3,FALSE)|
HSTACK|array1, [array2]...|Joins arrays side by side.|=HSTACK(A2:A10,D2:D10)|2024
HYPERLINK|link_location, [friendly_name]|Creates a clickable link to a web page, file or cell.|=HYPERLINK("#Summary!A1","Back to summary")|
IMAGE|source, [alt_text], [sizing], [height], [width]|Places a picture from a web address inside a cell.|=IMAGE("https://example.com/logo.png")|2024
INDEX|array, row_num, [column_num]|Returns the value at a given row and column of a range.|=INDEX(C2:C500,MATCH(A2,B2:B500,0))|
INDIRECT|ref_text, [a1]|Turns text into a reference, for example a sheet name typed in a cell. Volatile and slows big files.|=SUM(INDIRECT("'"&B1&"'!D2:D100"))|
LOOKUP|lookup_value, lookup_vector, [result_vector]|Older approximate lookup on sorted data. Also returns the last value in a column.|=LOOKUP(2,1/(B:B<>""),B:B) gives the last entry|
MATCH|lookup_value, lookup_array, [match_type]|Position of a value in a list. Use 0 for exact match.|=MATCH("Rent",B2:B50,0)|
OFFSET|reference, rows, cols, [height], [width]|A reference shifted from a starting cell. Volatile.|=SUM(OFFSET(D2,0,0,COUNTA(D:D)-1))|
PIVOTBY|row_fields, col_fields, values, function, ...|A full cross tab (rows and columns) in one formula.|=PIVOTBY(B2:B500,C2:C500,D2:D500,SUM)|365
ROW|[reference]|Row number of a reference.|=ROW()-1 numbers rows from 1|
ROWS|array|Number of rows in a range.|=ROWS(A2:A500)|
RTD|progID, server, topic1, [topic2]...|Pulls real time data from a program that supports it.|=RTD("server.prog",,"topic")|
SORT|array, [sort_index], [sort_order], [by_col]|Returns a sorted copy of a range that updates itself.|=SORT(A2:D100,4,-1) sorts by column 4, largest first|2021
SORTBY|array, by_array1, [sort_order1]...|Sorts a range by another range, on several keys.|=SORTBY(A2:D100,C2:C100,1,D2:D100,-1)|2021
TAKE|array, rows, [columns]|Keeps rows or columns from the start or end.|=TAKE(SORT(A2:D100,4,-1),10) gives the top 10|2024
TOCOL|array, [ignore], [scan_by_column]|Turns a block into one column, optionally skipping blanks and errors.|=TOCOL(A2:D20,1)|2024
TOROW|array, [ignore], [scan_by_column]|Turns a block into one row.|=TOROW(A2:A10)|2024
TRANSPOSE|array|Flips rows into columns and columns into rows.|=TRANSPOSE(A1:M1)|
TRIMRANGE|range, [trim_rows], [trim_cols]|Cuts blank rows and columns off the edges of a range, so whole column references stay fast.|=TRIMRANGE(A:D)|365
UNIQUE|array, [by_col], [exactly_once]|Distinct values of a list, updating as data changes.|=UNIQUE(B2:B500) lists each party once|2021
VLOOKUP|lookup_value, table_array, col_index_num, [range_lookup]|Looks down the first column and returns a value from a column to the right. Always put FALSE for an exact match.|=VLOOKUP(A2,Master!A:D,3,FALSE)|
VSTACK|array1, [array2]...|Stacks arrays one on top of another. Combines monthly sheets in one formula.|=VSTACK(Shrawan!A2:E50,Bhadra!A2:E50)|2024
WRAPCOLS|vector, wrap_count, [pad_with]|Wraps a single row or column into columns.|=WRAPCOLS(A1:A12,4)|2024
WRAPROWS|vector, wrap_count, [pad_with]|Wraps a single row or column into rows.|=WRAPROWS(A1:A12,3)|2024
XLOOKUP|lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode]|Finds a value in one range and returns the item at the same position in another. Looks left or right, exact by default.|=XLOOKUP(A2,Master[PAN],Master[Name],"Not found")|2021
XMATCH|lookup_value, lookup_array, [match_mode], [search_mode]|Position of an item, exact by default, can search from the bottom.|=XMATCH(A2,B2:B500,0,-1) finds the last occurrence|2021

# Text
ARRAYTOTEXT|array, [format]|Shows an array as one text string.|=ARRAYTOTEXT(A1:A3)|2021
ASC|text|Full width characters to half width (for some Asian languages).|=ASC(A2)|
BAHTTEXT|number|A number in Thai words with Baht.|=BAHTTEXT(1234)|
CHAR|number|The character for a code number. CHAR(10) is a line break.|=A2&CHAR(10)&B2|
CLEAN|text|Removes non printing characters left by bank and software exports.|=TRIM(CLEAN(A2))|
CODE|text|Code number of the first character.|=CODE("A") gives 65|
CONCAT|text1, [text2]...|Joins text and whole ranges.|=CONCAT(A2:C2)|2019
CONCATENATE|text1, [text2]...|Joins text. Kept for older files; use CONCAT or the & operator.|=CONCATENATE(A2," ",B2)|
DBCS|text|Half width characters to full width.|=DBCS(A2)|2013
DETECTLANGUAGE|text|Names the language of a piece of text.|=DETECTLANGUAGE(A2)|365
DOLLAR|number, [decimals]|A number as text in currency format.|=DOLLAR(1234.5,2)|
EXACT|text1, text2|TRUE if two texts match exactly, case included.|=EXACT(A2,B2)|
FIND|find_text, within_text, [start_num]|Position of text inside text, case sensitive.|=FIND("-",A2)|
FINDB|find_text, within_text, [start_num]|FIND counted in bytes, for double byte languages.|=FINDB("a",A2)|
FIXED|number, [decimals], [no_commas]|A number rounded and shown as text.|=FIXED(1234.567,1)|
FORMATNUMBER|value, format_text|Formats a number as text with a format code.|=FORMATNUMBER(B2,"#,##0")|365
LEFT|text, [num_chars]|Characters from the start of text.|=LEFT(A2,3)|
LEFTB|text, [num_bytes]|LEFT counted in bytes.|=LEFTB(A2,2)|
LEN|text|Number of characters. Use it to check a PAN has 9 digits.|=LEN(A2)=9|
LENB|text|Number of bytes.|=LENB(A2)|
LOWER|text|Converts to lower case.|=LOWER(A2)|
MID|text, start_num, num_chars|Characters from the middle of text.|=MID(A2,5,3)|
MIDB|text, start_num, num_bytes|MID counted in bytes.|=MIDB(A2,1,2)|
NUMBERVALUE|text, [decimal_separator], [group_separator]|Text to number regardless of regional settings.|=NUMBERVALUE("1.234,50",",",".")|2013
PHONETIC|reference|Extracts phonetic (furigana) characters.|=PHONETIC(A2)|
PROPER|text|Capitalises the first letter of each word. Cleans party names.|=PROPER("RAM BAHADUR") gives Ram Bahadur|
REGEXEXTRACT|text, pattern, [return_mode], [case_sensitivity]|Pulls out the part of text that matches a pattern.|=REGEXEXTRACT(A2,"[0-9]{9}") pulls a 9 digit PAN|365
REGEXREPLACE|text, pattern, replacement, [occurrence], [case_sensitivity]|Replaces text that matches a pattern.|=REGEXREPLACE(A2,"[^0-9]","") keeps only digits|365
REGEXTEST|text, pattern, [case_sensitivity]|TRUE if text matches a pattern.|=REGEXTEST(A2,"^[0-9]{9}$")|365
REPLACE|old_text, start_num, num_chars, new_text|Replaces characters at a position.|=REPLACE(A2,1,3,"KTM")|
REPLACEB|old_text, start_num, num_bytes, new_text|REPLACE counted in bytes.|=REPLACEB(A2,1,2,"x")|
REPT|text, number_times|Repeats text. Makes simple in cell bar charts.|=REPT("#",B2/10000)|
RIGHT|text, [num_chars]|Characters from the end of text.|=RIGHT(A2,4)|
RIGHTB|text, [num_bytes]|RIGHT counted in bytes.|=RIGHTB(A2,2)|
SEARCH|find_text, within_text, [start_num]|Position of text inside text, not case sensitive, allows wildcards.|=ISNUMBER(SEARCH("rent",B2))|
SEARCHB|find_text, within_text, [start_num]|SEARCH counted in bytes.|=SEARCHB("a",A2)|
SUBSTITUTE|text, old_text, new_text, [instance_num]|Replaces every copy (or one copy) of some text.|=SUBSTITUTE(A2,",","")|
T|value|Returns text if the value is text, otherwise empty.|=T(A2)|
TEXT|value, format_text|A number or date shown as text in a chosen format.|=TEXT(A2,"dd mmm yyyy")|
TEXTAFTER|text, delimiter, [instance_num], [match_mode], [match_end], [if_not_found]|Text after a delimiter.|=TEXTAFTER(A2,"@") gives the email domain|2024
TEXTBEFORE|text, delimiter, [instance_num], [match_mode], [match_end], [if_not_found]|Text before a delimiter.|=TEXTBEFORE(A2," ") gives the first name|2024
TEXTJOIN|delimiter, ignore_empty, text1, [text2]...|Joins a range with a separator, skipping blanks if asked.|=TEXTJOIN(", ",TRUE,A2:A20)|2019
TEXTSPLIT|text, col_delimiter, [row_delimiter], [ignore_empty], [match_mode], [pad_with]|Splits text into columns or rows by a delimiter.|=TEXTSPLIT(A2,",")|2024
TRANSLATE|text, [source_language], [target_language]|Translates text between languages.|=TRANSLATE(A2,"en","ne")|365
TRIM|text|Removes extra spaces, leaving single spaces between words.|=TRIM(A2)|
UNICHAR|number|Character for a Unicode number.|=UNICHAR(2309) gives a Devanagari letter|2013
UNICODE|text|Unicode number of the first character.|=UNICODE("A")|2013
UPPER|text|Converts to upper case.|=UPPER(A2)|
VALUE|text|Text that looks like a number becomes a real number.|=VALUE(TRIM(A2))|
VALUETOTEXT|value, [format]|Any value as text.|=VALUETOTEXT(A2)|2021

# Date and time
DATE|year, month, day|Builds a date from year, month and day numbers.|=DATE(2026,7,16)|
DATEDIF|start_date, end_date, unit|Complete years, months or days between dates. Not listed in the formula help but works. Units "Y", "M", "D", "YM", "MD", "YD".|=DATEDIF(B2,TODAY(),"Y") gives age in years|
DATEVALUE|date_text|Text that looks like a date becomes a real date.|=DATEVALUE("16-Jul-2026")|
DAY|serial_number|Day of the month.|=DAY(A2)|
DAYS|end_date, start_date|Days between two dates.|=DAYS(C2,B2)|2013
DAYS360|start_date, end_date, [method]|Days between dates on a 360 day year, used in some interest calculations.|=DAYS360(B2,C2)|
EDATE|start_date, months|Same day a number of months before or after.|=EDATE(B2,3) gives the date 3 months later|
EOMONTH|start_date, months|Last day of the month, months before or after.|=EOMONTH(B2,0) gives month end|
HOUR|serial_number|Hour from a time.|=HOUR(A2)|
ISOWEEKNUM|date|ISO week number of the year.|=ISOWEEKNUM(A2)|2013
MINUTE|serial_number|Minute from a time.|=MINUTE(A2)|
MONTH|serial_number|Month number of a date.|=MONTH(A2)|
NETWORKDAYS|start_date, end_date, [holidays]|Working days between dates with Saturday and Sunday off. For Nepal use NETWORKDAYS.INTL.|=NETWORKDAYS(B2,C2,Holidays)|
NETWORKDAYS.INTL|start_date, end_date, [weekend], [holidays]|Working days with your own weekend. Weekend code 17 means Saturday only, which suits Nepal.|=NETWORKDAYS.INTL(B2,C2,17,Holidays)|2010
NOW||Current date and time. Volatile.|=NOW()|
SECOND|serial_number|Second from a time.|=SECOND(A2)|
TIME|hour, minute, second|Builds a time.|=TIME(17,30,0)|
TIMEVALUE|time_text|Text that looks like a time becomes a real time.|=TIMEVALUE("5:30 PM")|
TODAY||Today's date. Volatile.|=TODAY()-B2 gives days outstanding|
WEEKDAY|serial_number, [return_type]|Day of the week as a number.|=WEEKDAY(A2)=7 is TRUE on a Saturday|
WEEKNUM|serial_number, [return_type]|Week number of the year.|=WEEKNUM(A2)|
WORKDAY|start_date, days, [holidays]|Date a number of working days ahead, Saturday and Sunday off.|=WORKDAY(B2,15)|
WORKDAY.INTL|start_date, days, [weekend], [holidays]|Working day ahead with your own weekend. Code 17 is Saturday only.|=WORKDAY.INTL(B2,15,17,Holidays)|2010
YEAR|serial_number|Year of a date.|=YEAR(A2)|
YEARFRAC|start_date, end_date, [basis]|Fraction of a year between dates. Use basis 3 (actual/365) for interest.|=YEARFRAC(B2,C2,3)|

# Financial
ACCRINT|issue, first_interest, settlement, rate, par, frequency, [basis], [calc_method]|Accrued interest on a security paying periodic interest.|=ACCRINT(B1,B2,B3,10%,1000,2)|
ACCRINTM|issue, settlement, rate, par, [basis]|Accrued interest on a security paying at maturity.|=ACCRINTM(B1,B2,8%,1000)|
AMORDEGRC|cost, date_purchased, first_period, salvage, period, rate, [basis]|Depreciation per period under the French reducing system.|=AMORDEGRC(B1,B2,B3,0,1,20%)|
AMORLINC|cost, date_purchased, first_period, salvage, period, rate, [basis]|Depreciation per period under the French straight line system.|=AMORLINC(B1,B2,B3,0,1,20%)|
COUPDAYBS|settlement, maturity, frequency, [basis]|Days from the start of the coupon period to settlement.|=COUPDAYBS(B1,B2,2)|
COUPDAYS|settlement, maturity, frequency, [basis]|Days in the coupon period containing settlement.|=COUPDAYS(B1,B2,2)|
COUPDAYSNC|settlement, maturity, frequency, [basis]|Days from settlement to the next coupon date.|=COUPDAYSNC(B1,B2,2)|
COUPNCD|settlement, maturity, frequency, [basis]|Next coupon date after settlement.|=COUPNCD(B1,B2,2)|
COUPNUM|settlement, maturity, frequency, [basis]|Number of coupons left to maturity.|=COUPNUM(B1,B2,2)|
COUPPCD|settlement, maturity, frequency, [basis]|Previous coupon date before settlement.|=COUPPCD(B1,B2,2)|
CUMIPMT|rate, nper, pv, start_period, end_period, type|Total interest paid between two periods of a loan. Gives interest for a fiscal year.|=CUMIPMT(12%/12,60,500000,1,12,0)|
CUMPRINC|rate, nper, pv, start_period, end_period, type|Total principal repaid between two periods.|=CUMPRINC(12%/12,60,500000,1,12,0)|
DB|cost, salvage, life, period, [month]|Fixed rate declining balance depreciation.|=DB(1000000,100000,5,1)|
DDB|cost, salvage, life, period, [factor]|Double declining balance depreciation.|=DDB(1000000,100000,5,1)|
DISC|settlement, maturity, pr, redemption, [basis]|Discount rate of a security.|=DISC(B1,B2,97,100)|
DOLLARDE|fractional_dollar, fraction|Price written as a fraction to a decimal.|=DOLLARDE(1.02,16)|
DOLLARFR|decimal_dollar, fraction|Decimal price to a fraction.|=DOLLARFR(1.125,16)|
DURATION|settlement, maturity, coupon, yld, frequency, [basis]|Macaulay duration of a bond.|=DURATION(B1,B2,8%,9%,2)|
EFFECT|nominal_rate, npery|Effective annual rate from a nominal rate. Compares bank offers.|=EFFECT(12%,4) gives 12.55%|
FV|rate, nper, pmt, [pv], [type]|Future value of regular deposits or a lump sum.|=FV(8%/12,60,-10000) for a recurring deposit|
FVSCHEDULE|principal, schedule|Future value with a different rate each period.|=FVSCHEDULE(100000,B2:B6)|
INTRATE|settlement, maturity, investment, redemption, [basis]|Interest rate of a fully invested security.|=INTRATE(B1,B2,95000,100000)|
IPMT|rate, per, nper, pv, [fv], [type]|Interest part of a given loan instalment.|=IPMT(12%/12,1,60,-500000)|
IRR|values, [guess]|Internal rate of return for regular period cash flows.|=IRR(B2:B8)|
ISPMT|rate, per, nper, pv|Interest for a period of a loan with equal principal repayments.|=ISPMT(10%,1,5,-100000)|
MDURATION|settlement, maturity, coupon, yld, frequency, [basis]|Modified duration of a bond.|=MDURATION(B1,B2,8%,9%,2)|
MIRR|values, finance_rate, reinvest_rate|IRR with separate borrowing and reinvestment rates.|=MIRR(B2:B8,10%,8%)|
NOMINAL|effect_rate, npery|Nominal rate from an effective rate.|=NOMINAL(12.55%,4)|
NPER|rate, pmt, pv, [fv], [type]|Number of periods to repay a loan or reach a target.|=NPER(1%,-15000,500000)|
NPV|rate, value1, [value2]...|Present value of future cash flows. The first flow is discounted one period, so add the year 0 flow outside.|=NPV(10%,C2:C6)+B2|
ODDFPRICE|settlement, maturity, issue, first_coupon, rate, yld, redemption, frequency, [basis]|Price of a bond with an odd first period.|=ODDFPRICE(...)|
ODDFYIELD|settlement, maturity, issue, first_coupon, rate, pr, redemption, frequency, [basis]|Yield of a bond with an odd first period.|=ODDFYIELD(...)|
ODDLPRICE|settlement, maturity, last_interest, rate, yld, redemption, frequency, [basis]|Price of a bond with an odd last period.|=ODDLPRICE(...)|
ODDLYIELD|settlement, maturity, last_interest, rate, pr, redemption, frequency, [basis]|Yield of a bond with an odd last period.|=ODDLYIELD(...)|
PDURATION|rate, pv, fv|Periods for an investment to reach a value.|=PDURATION(8%,100000,200000)|2013
PMT|rate, nper, pv, [fv], [type]|Equal instalment (EMI) for a loan.|=PMT(12%/12,60,-500000) gives the monthly EMI|
PPMT|rate, per, nper, pv, [fv], [type]|Principal part of a given instalment.|=PPMT(12%/12,1,60,-500000)|
PRICE|settlement, maturity, rate, yld, redemption, frequency, [basis]|Price per 100 face value of a bond.|=PRICE(B1,B2,10%,11%,100,2)|
PRICEDISC|settlement, maturity, discount, redemption, [basis]|Price of a discounted security.|=PRICEDISC(B1,B2,5%,100)|
PRICEMAT|settlement, maturity, issue, rate, yld, [basis]|Price of a security paying interest at maturity.|=PRICEMAT(B1,B2,B3,6%,6.5%)|
PV|rate, nper, pmt, [fv], [type]|Present value of a series of payments or a future sum.|=PV(10%,5,-100000)|
RATE|nper, pmt, pv, [fv], [type], [guess]|Interest rate per period of a loan or annuity. Finds the real rate in a hire purchase deal.|=RATE(36,-17000,500000)*12|
RECEIVED|settlement, maturity, investment, discount, [basis]|Amount received at maturity for a fully invested security.|=RECEIVED(B1,B2,95000,5%)|
RRI|nper, pv, fv|Equivalent growth rate per period (CAGR).|=RRI(5,1000000,1800000) gives CAGR|2013
SLN|cost, salvage, life|Straight line depreciation per period.|=SLN(1000000,100000,5)|
SYD|cost, salvage, life, per|Sum of years digits depreciation.|=SYD(1000000,100000,5,1)|
TBILLEQ|settlement, maturity, discount|Bond equivalent yield of a treasury bill.|=TBILLEQ(B1,B2,4%)|
TBILLPRICE|settlement, maturity, discount|Price per 100 of a treasury bill.|=TBILLPRICE(B1,B2,4%)|
TBILLYIELD|settlement, maturity, pr|Yield of a treasury bill.|=TBILLYIELD(B1,B2,98.5)|
VDB|cost, salvage, life, start_period, end_period, [factor], [no_switch]|Declining balance depreciation for any period, switching to straight line.|=VDB(1000000,0,5,0,1)|
XIRR|values, dates, [guess]|IRR for cash flows on irregular dates. Use for real investments and SIPs.|=XIRR(C2:C20,B2:B20)|
XNPV|rate, values, dates|NPV for cash flows on irregular dates.|=XNPV(10%,C2:C20,B2:B20)|
YIELD|settlement, maturity, rate, pr, redemption, frequency, [basis]|Yield of a bond paying periodic interest.|=YIELD(B1,B2,10%,98,100,2)|
YIELDDISC|settlement, maturity, pr, redemption, [basis]|Annual yield of a discounted security.|=YIELDDISC(B1,B2,97,100)|
YIELDMAT|settlement, maturity, issue, rate, pr, [basis]|Annual yield of a security paying interest at maturity.|=YIELDMAT(B1,B2,B3,6%,99)|

# Statistical
AVEDEV|number1, [number2]...|Average of absolute deviations from the mean.|=AVEDEV(B2:B50)|
AVERAGE|number1, [number2]...|Arithmetic mean. Blank cells are ignored, zeros are counted.|=AVERAGE(D2:D13)|
AVERAGEA|value1, [value2]...|Mean that counts text as 0 and TRUE as 1.|=AVERAGEA(B2:B20)|
AVERAGEIF|range, criteria, [average_range]|Mean of cells that meet one condition.|=AVERAGEIF(B:B,"Rent",D:D)|
AVERAGEIFS|average_range, criteria_range1, criteria1, ...|Mean of cells that meet several conditions.|=AVERAGEIFS(D:D,B:B,"Sales",C:C,"Kathmandu")|
BETA.DIST|x, alpha, beta, cumulative, [A], [B]|Beta distribution.|=BETA.DIST(0.5,2,3,TRUE)|2010
BETA.INV|probability, alpha, beta, [A], [B]|Inverse of the beta distribution.|=BETA.INV(0.6,2,3)|2010
BINOM.DIST|number_s, trials, probability_s, cumulative|Binomial probability. Used in attribute sampling.|=BINOM.DIST(2,60,5%,TRUE)|2010
BINOM.DIST.RANGE|trials, probability_s, number_s, [number_s2]|Probability of a number of successes falling in a range.|=BINOM.DIST.RANGE(60,5%,0,3)|2013
BINOM.INV|trials, probability_s, alpha|Smallest count where the cumulative binomial reaches a level.|=BINOM.INV(60,5%,0.95)|2010
CHISQ.DIST|x, deg_freedom, cumulative|Left tail chi squared distribution.|=CHISQ.DIST(3,2,TRUE)|2010
CHISQ.DIST.RT|x, deg_freedom|Right tail chi squared distribution.|=CHISQ.DIST.RT(3,2)|2010
CHISQ.INV|probability, deg_freedom|Inverse of the left tail chi squared.|=CHISQ.INV(0.95,2)|2010
CHISQ.INV.RT|probability, deg_freedom|Inverse of the right tail chi squared.|=CHISQ.INV.RT(0.05,2)|2010
CHISQ.TEST|actual_range, expected_range|Chi squared test of independence. Used in a Benford digit test.|=CHISQ.TEST(B2:B10,C2:C10)|2010
CONFIDENCE.NORM|alpha, standard_dev, size|Half width of a confidence interval, normal distribution.|=CONFIDENCE.NORM(5%,B1,B2)|2010
CONFIDENCE.T|alpha, standard_dev, size|Half width of a confidence interval, t distribution.|=CONFIDENCE.T(5%,B1,B2)|2010
CORREL|array1, array2|Correlation coefficient between two series.|=CORREL(B2:B13,C2:C13)|
COUNT|value1, [value2]...|Counts cells holding numbers.|=COUNT(D2:D500)|
COUNTA|value1, [value2]...|Counts cells that are not empty.|=COUNTA(A2:A500)|
COUNTBLANK|range|Counts empty cells.|=COUNTBLANK(E2:E500)|
COUNTIF|range, criteria|Counts cells meeting one condition. Finds duplicates.|=COUNTIF(A:A,A2)>1 flags duplicate bill numbers|
COUNTIFS|criteria_range1, criteria1, ...|Counts rows meeting several conditions.|=COUNTIFS(B:B,"Ram Traders",E:E,"Unpaid")|
COVARIANCE.P|array1, array2|Population covariance.|=COVARIANCE.P(B2:B13,C2:C13)|2010
COVARIANCE.S|array1, array2|Sample covariance.|=COVARIANCE.S(B2:B13,C2:C13)|2010
DEVSQ|number1, [number2]...|Sum of squared deviations from the mean.|=DEVSQ(B2:B20)|
EXPON.DIST|x, lambda, cumulative|Exponential distribution.|=EXPON.DIST(1,0.5,TRUE)|2010
F.DIST|x, deg_freedom1, deg_freedom2, cumulative|F distribution.|=F.DIST(2,5,10,TRUE)|2010
F.DIST.RT|x, deg_freedom1, deg_freedom2|Right tail F distribution.|=F.DIST.RT(2,5,10)|2010
F.INV|probability, deg_freedom1, deg_freedom2|Inverse of the F distribution.|=F.INV(0.95,5,10)|2010
F.INV.RT|probability, deg_freedom1, deg_freedom2|Inverse of the right tail F distribution.|=F.INV.RT(0.05,5,10)|2010
F.TEST|array1, array2|F test on two samples.|=F.TEST(B2:B20,C2:C20)|2010
FISHER|x|Fisher transformation.|=FISHER(0.75)|
FISHERINV|y|Inverse Fisher transformation.|=FISHERINV(0.97)|
FORECAST|x, known_ys, known_xs|Linear forecast. Kept for older files; use FORECAST.LINEAR.|=FORECAST(13,B2:B13,A2:A13)|
FORECAST.ETS|target_date, values, timeline, [seasonality], [data_completion], [aggregation]|Forecast with exponential smoothing that picks up seasonality.|=FORECAST.ETS(A14,B2:B13,A2:A13)|2016
FORECAST.ETS.CONFINT|target_date, values, timeline, [confidence_level], ...|Confidence interval for an ETS forecast.|=FORECAST.ETS.CONFINT(A14,B2:B13,A2:A13)|2016
FORECAST.ETS.SEASONALITY|values, timeline, [data_completion], [aggregation]|Length of the repeating pattern Excel detects.|=FORECAST.ETS.SEASONALITY(B2:B37,A2:A37)|2016
FORECAST.ETS.STAT|values, timeline, statistic_type, ...|Statistics about an ETS forecast.|=FORECAST.ETS.STAT(B2:B37,A2:A37,1)|2016
FORECAST.LINEAR|x, known_ys, known_xs|Straight line forecast from past data.|=FORECAST.LINEAR(13,B2:B13,A2:A13)|2016
FREQUENCY|data_array, bins_array|Counts how many values fall in each band. Spills.|=FREQUENCY(D2:D500,{100000,500000,1000000})|
GAMMA|x|Gamma function value.|=GAMMA(2.5)|2013
GAMMA.DIST|x, alpha, beta, cumulative|Gamma distribution.|=GAMMA.DIST(10,9,2,TRUE)|2010
GAMMA.INV|probability, alpha, beta|Inverse gamma distribution.|=GAMMA.INV(0.07,9,2)|2010
GAMMALN|x|Natural log of the gamma function.|=GAMMALN(4)|
GAMMALN.PRECISE|x|Natural log of the gamma function.|=GAMMALN.PRECISE(4)|2010
GAUSS|z|Probability that a standard normal value falls between the mean and z.|=GAUSS(1)|2013
GEOMEAN|number1, [number2]...|Geometric mean. Average growth over years.|=GEOMEAN(1.08,1.12,1.05)-1|
GROWTH|known_ys, [known_xs], [new_xs], [const]|Exponential trend values.|=GROWTH(B2:B13,A2:A13,A14)|
HARMEAN|number1, [number2]...|Harmonic mean.|=HARMEAN(B2:B10)|
HYPGEOM.DIST|sample_s, number_sample, population_s, number_pop, cumulative|Hypergeometric distribution.|=HYPGEOM.DIST(1,4,8,20,TRUE)|
INTERCEPT|known_ys, known_xs|Where the regression line crosses the y axis. Fixed cost in a cost behaviour study.|=INTERCEPT(C2:C13,B2:B13)|
KURT|number1, [number2]...|Kurtosis.|=KURT(B2:B50)|
LARGE|array, k|The kth largest value.|=LARGE(D2:D500,1) gives the biggest payment|
LINEST|known_ys, [known_xs], [const], [stats]|Full linear regression statistics. Spills.|=LINEST(C2:C13,B2:B13,TRUE,TRUE)|
LOGEST|known_ys, [known_xs], [const], [stats]|Exponential curve statistics.|=LOGEST(B2:B13,A2:A13)|
LOGNORM.DIST|x, mean, standard_dev, cumulative|Lognormal distribution.|=LOGNORM.DIST(4,3.5,1.2,TRUE)|2010
LOGNORM.INV|probability, mean, standard_dev|Inverse lognormal distribution.|=LOGNORM.INV(0.04,3.5,1.2)|2010
MAX|number1, [number2]...|Largest value.|=MAX(0,B2-C2) never goes below zero|
MAXA|value1, [value2]...|Largest value counting text and logicals.|=MAXA(B2:B20)|
MAXIFS|max_range, criteria_range1, criteria1, ...|Largest value meeting conditions.|=MAXIFS(D:D,B:B,"Ram Traders")|2019
MEDIAN|number1, [number2]...|Middle value.|=MEDIAN(D2:D500)|
MIN|number1, [number2]...|Smallest value.|=MIN(B2,500000) caps at 5 lakh|
MINA|value1, [value2]...|Smallest value counting text and logicals.|=MINA(B2:B20)|
MINIFS|min_range, criteria_range1, criteria1, ...|Smallest value meeting conditions.|=MINIFS(C:C,B:B,"Ram Traders") gives the first bill date|2019
MODE.MULT|number1, [number2]...|All most frequent values. Spills.|=MODE.MULT(D2:D500)|2010
MODE.SNGL|number1, [number2]...|Most frequent value.|=MODE.SNGL(D2:D500)|2010
NEGBINOM.DIST|number_f, number_s, probability_s, cumulative|Negative binomial distribution.|=NEGBINOM.DIST(10,5,0.25,TRUE)|2010
NORM.DIST|x, mean, standard_dev, cumulative|Normal distribution.|=NORM.DIST(42,40,1.5,TRUE)|2010
NORM.INV|probability, mean, standard_dev|Inverse of the normal distribution.|=NORM.INV(0.95,40,1.5)|2010
NORM.S.DIST|z, cumulative|Standard normal distribution.|=NORM.S.DIST(1.96,TRUE)|2010
NORM.S.INV|probability|Inverse standard normal, the z value.|=NORM.S.INV(0.975) gives 1.96|2010
PEARSON|array1, array2|Pearson correlation coefficient.|=PEARSON(B2:B13,C2:C13)|
PERCENTILE.EXC|array, k|Percentile, excluding 0 and 1.|=PERCENTILE.EXC(D2:D500,0.9)|2010
PERCENTILE.INC|array, k|Percentile, including 0 and 1.|=PERCENTILE.INC(D2:D500,0.9)|2010
PERCENTRANK.EXC|array, x, [significance]|Rank of a value as a percentage, exclusive.|=PERCENTRANK.EXC(D2:D500,D2)|2010
PERCENTRANK.INC|array, x, [significance]|Rank of a value as a percentage, inclusive.|=PERCENTRANK.INC(D2:D500,D2)|2010
PERMUT|number, number_chosen|Number of ordered arrangements.|=PERMUT(10,3)|
PERMUTATIONA|number, number_chosen|Ordered arrangements where items may repeat.|=PERMUTATIONA(4,2)|2013
PHI|x|Density of the standard normal distribution.|=PHI(0.75)|2013
POISSON.DIST|x, mean, cumulative|Poisson distribution.|=POISSON.DIST(2,5,TRUE)|2010
PROB|x_range, prob_range, [lower_limit], [upper_limit]|Probability that values fall between limits.|=PROB(A2:A5,B2:B5,2,3)|
QUARTILE.EXC|array, quart|Quartile, exclusive.|=QUARTILE.EXC(D2:D500,1)|2010
QUARTILE.INC|array, quart|Quartile, inclusive.|=QUARTILE.INC(D2:D500,3)|2010
RANK.AVG|number, ref, [order]|Rank, with ties given the average rank.|=RANK.AVG(D2,D$2:D$50)|2010
RANK.EQ|number, ref, [order]|Rank, with ties given the top rank.|=RANK.EQ(D2,D$2:D$50)|2010
RSQ|known_ys, known_xs|R squared of a regression.|=RSQ(C2:C13,B2:B13)|
SKEW|number1, [number2]...|Skewness of a sample.|=SKEW(D2:D500)|
SKEW.P|number1, [number2]...|Skewness of a population.|=SKEW.P(D2:D500)|2013
SLOPE|known_ys, known_xs|Slope of the regression line. Variable cost per unit in a cost study.|=SLOPE(C2:C13,B2:B13)|
SMALL|array, k|The kth smallest value.|=SMALL(D2:D500,1)|
STANDARDIZE|x, mean, standard_dev|z score of a value.|=STANDARDIZE(D2,AVERAGE(D:D),STDEV.S(D:D))|
STDEV.P|number1, [number2]...|Standard deviation of a whole population.|=STDEV.P(D2:D500)|2010
STDEV.S|number1, [number2]...|Standard deviation of a sample.|=STDEV.S(D2:D500)|2010
STDEVA|value1, [value2]...|Sample standard deviation counting text and logicals.|=STDEVA(B2:B20)|
STDEVPA|value1, [value2]...|Population standard deviation counting text and logicals.|=STDEVPA(B2:B20)|
STEYX|known_ys, known_xs|Standard error of the predicted y in a regression.|=STEYX(C2:C13,B2:B13)|
T.DIST|x, deg_freedom, cumulative|Left tail Student t distribution.|=T.DIST(1.5,10,TRUE)|2010
T.DIST.2T|x, deg_freedom|Two tailed t distribution.|=T.DIST.2T(1.96,60)|2010
T.DIST.RT|x, deg_freedom|Right tail t distribution.|=T.DIST.RT(1.96,60)|2010
T.INV|probability, deg_freedom|Left tail inverse t.|=T.INV(0.95,10)|2010
T.INV.2T|probability, deg_freedom|Two tailed inverse t.|=T.INV.2T(0.05,10)|2010
T.TEST|array1, array2, tails, type|Probability from a t test comparing two samples.|=T.TEST(B2:B20,C2:C20,2,2)|2010
TREND|known_ys, [known_xs], [new_xs], [const]|Straight line trend values. Spills.|=TREND(B2:B13,A2:A13,A14:A16)|
TRIMMEAN|array, percent|Mean after dropping a share of the highest and lowest values.|=TRIMMEAN(D2:D500,10%)|
VAR.P|number1, [number2]...|Variance of a population.|=VAR.P(D2:D500)|2010
VAR.S|number1, [number2]...|Variance of a sample.|=VAR.S(D2:D500)|2010
VARA|value1, [value2]...|Sample variance counting text and logicals.|=VARA(B2:B20)|
VARPA|value1, [value2]...|Population variance counting text and logicals.|=VARPA(B2:B20)|
WEIBULL.DIST|x, alpha, beta, cumulative|Weibull distribution.|=WEIBULL.DIST(105,20,100,TRUE)|2010
Z.TEST|array, x, [sigma]|One tailed probability from a z test.|=Z.TEST(B2:B50,4)|2010

# Information
CELL|info_type, [reference]|Information about a cell, such as its file name or format.|=CELL("filename",A1) gives the path and sheet|
ERROR.TYPE|error_val|Number for each error type.|=ERROR.TYPE(A2)|
INFO|type_text|Information about the operating environment.|=INFO("osversion")|
ISBLANK|value|TRUE if the cell is empty.|=ISBLANK(E2)|
ISERR|value|TRUE for any error except #N/A.|=ISERR(A2)|
ISERROR|value|TRUE for any error.|=ISERROR(A2)|
ISEVEN|number|TRUE if the number is even.|=ISEVEN(ROW())|
ISFORMULA|reference|TRUE if the cell holds a formula. Use with conditional formatting to show typed over formulas.|=NOT(ISFORMULA(D2))|2013
ISLOGICAL|value|TRUE if the value is TRUE or FALSE.|=ISLOGICAL(A2)|
ISNA|value|TRUE if the value is #N/A.|=ISNA(MATCH(A2,List,0)) flags items missing from a list|
ISNONTEXT|value|TRUE if the value is not text.|=ISNONTEXT(A2)|
ISNUMBER|value|TRUE if the value is a number. Spots numbers stored as text.|=ISNUMBER(D2)|
ISODD|number|TRUE if the number is odd.|=ISODD(ROW())|
ISOMITTED|argument|Inside a LAMBDA, TRUE if an optional argument was left out.|=LAMBDA(x,[r],IF(ISOMITTED(r),x*13%,x*r))|2024
ISREF|value|TRUE if the value is a reference.|=ISREF(A1)|
ISTEXT|value|TRUE if the value is text.|=ISTEXT(D2)|
N|value|Converts a value to a number. Text becomes 0.|=N(A2)|
NA||Returns the #N/A error. Keeps blanks out of charts.|=IF(B2="",NA(),B2)|
SHEET|[value]|Sheet number of a reference.|=SHEET()|2013
SHEETS|[reference]|Number of sheets in a reference or workbook.|=SHEETS()|2013
STOCKHISTORY|stock, start_date, [end_date], [interval], [headers], [properties]...|Historical prices for listed securities covered by Microsoft. NEPSE stocks are generally not covered.|=STOCKHISTORY("MSFT","1-Jan-2026",TODAY())|365
TYPE|value|Number that tells the type of a value.|=TYPE(A2)|

# Database
DAVERAGE|database, field, criteria|Average of a column for rows meeting a criteria block.|=DAVERAGE(A1:E500,"Amount",G1:H2)|
DCOUNT|database, field, criteria|Counts numeric cells in a column for matching rows.|=DCOUNT(A1:E500,"Amount",G1:H2)|
DCOUNTA|database, field, criteria|Counts non empty cells for matching rows.|=DCOUNTA(A1:E500,"Party",G1:H2)|
DGET|database, field, criteria|The single value that matches the criteria.|=DGET(A1:E500,"PAN",G1:G2)|
DMAX|database, field, criteria|Largest value for matching rows.|=DMAX(A1:E500,"Amount",G1:H2)|
DMIN|database, field, criteria|Smallest value for matching rows.|=DMIN(A1:E500,"Amount",G1:H2)|
DPRODUCT|database, field, criteria|Product of values for matching rows.|=DPRODUCT(A1:E500,"Qty",G1:H2)|
DSTDEV|database, field, criteria|Sample standard deviation for matching rows.|=DSTDEV(A1:E500,"Amount",G1:H2)|
DSTDEVP|database, field, criteria|Population standard deviation for matching rows.|=DSTDEVP(A1:E500,"Amount",G1:H2)|
DSUM|database, field, criteria|Sum for matching rows, with the criteria typed in a small block of cells.|=DSUM(A1:E500,"Amount",G1:H2)|
DVAR|database, field, criteria|Sample variance for matching rows.|=DVAR(A1:E500,"Amount",G1:H2)|
DVARP|database, field, criteria|Population variance for matching rows.|=DVARP(A1:E500,"Amount",G1:H2)|

# Engineering
BESSELI|x, n|Modified Bessel function In(x).|=BESSELI(1.5,1)|
BESSELJ|x, n|Bessel function Jn(x).|=BESSELJ(1.9,2)|
BESSELK|x, n|Modified Bessel function Kn(x).|=BESSELK(1.5,1)|
BESSELY|x, n|Bessel function Yn(x).|=BESSELY(2.5,1)|
BIN2DEC|number|Binary to decimal.|=BIN2DEC(1101) gives 13|
BIN2HEX|number, [places]|Binary to hexadecimal.|=BIN2HEX(1111)|
BIN2OCT|number, [places]|Binary to octal.|=BIN2OCT(1001)|
BITAND|number1, number2|Bitwise AND.|=BITAND(13,25)|2013
BITLSHIFT|number, shift_amount|Shifts bits left.|=BITLSHIFT(4,2)|2013
BITOR|number1, number2|Bitwise OR.|=BITOR(23,10)|2013
BITRSHIFT|number, shift_amount|Shifts bits right.|=BITRSHIFT(13,2)|2013
BITXOR|number1, number2|Bitwise exclusive OR.|=BITXOR(5,3)|2013
COMPLEX|real_num, i_num, [suffix]|Builds a complex number.|=COMPLEX(3,4)|
CONVERT|number, from_unit, to_unit|Converts between units of measure.|=CONVERT(100,"km","mi")|
DEC2BIN|number, [places]|Decimal to binary.|=DEC2BIN(9)|
DEC2HEX|number, [places]|Decimal to hexadecimal.|=DEC2HEX(255)|
DEC2OCT|number, [places]|Decimal to octal.|=DEC2OCT(58)|
DELTA|number1, [number2]|1 if two numbers are equal, else 0.|=DELTA(B2,C2)|
ERF|lower_limit, [upper_limit]|Error function.|=ERF(1)|
ERF.PRECISE|x|Error function.|=ERF.PRECISE(1)|2010
ERFC|x|Complementary error function.|=ERFC(1)|
ERFC.PRECISE|x|Complementary error function.|=ERFC.PRECISE(1)|2010
GESTEP|number, [step]|1 if a number is at least a threshold, else 0.|=GESTEP(B2,500000)|
HEX2BIN|number, [places]|Hexadecimal to binary.|=HEX2BIN("F")|
HEX2DEC|number|Hexadecimal to decimal.|=HEX2DEC("FF")|
HEX2OCT|number, [places]|Hexadecimal to octal.|=HEX2OCT("F")|
IMABS|inumber|Absolute value of a complex number.|=IMABS("3+4i") gives 5|
IMAGINARY|inumber|Imaginary part of a complex number.|=IMAGINARY("3+4i")|
IMARGUMENT|inumber|Argument (angle) of a complex number.|=IMARGUMENT("3+4i")|
IMCONJUGATE|inumber|Complex conjugate.|=IMCONJUGATE("3+4i")|
IMCOS|inumber|Cosine of a complex number.|=IMCOS("1+i")|
IMCOSH|inumber|Hyperbolic cosine of a complex number.|=IMCOSH("1+i")|2013
IMCOT|inumber|Cotangent of a complex number.|=IMCOT("1+i")|2013
IMCSC|inumber|Cosecant of a complex number.|=IMCSC("1+i")|2013
IMCSCH|inumber|Hyperbolic cosecant of a complex number.|=IMCSCH("1+i")|2013
IMDIV|inumber1, inumber2|Divides complex numbers.|=IMDIV("3+4i","1+i")|
IMEXP|inumber|Exponential of a complex number.|=IMEXP("1+i")|
IMLN|inumber|Natural log of a complex number.|=IMLN("3+4i")|
IMLOG10|inumber|Base 10 log of a complex number.|=IMLOG10("3+4i")|
IMLOG2|inumber|Base 2 log of a complex number.|=IMLOG2("3+4i")|
IMPOWER|inumber, number|Complex number raised to a power.|=IMPOWER("2+3i",2)|
IMPRODUCT|inumber1, [inumber2]...|Multiplies complex numbers.|=IMPRODUCT("3+4i","1+i")|
IMREAL|inumber|Real part of a complex number.|=IMREAL("3+4i")|
IMSEC|inumber|Secant of a complex number.|=IMSEC("1+i")|2013
IMSECH|inumber|Hyperbolic secant of a complex number.|=IMSECH("1+i")|2013
IMSIN|inumber|Sine of a complex number.|=IMSIN("1+i")|
IMSINH|inumber|Hyperbolic sine of a complex number.|=IMSINH("1+i")|2013
IMSQRT|inumber|Square root of a complex number.|=IMSQRT("3+4i")|
IMSUB|inumber1, inumber2|Subtracts complex numbers.|=IMSUB("3+4i","1+i")|
IMSUM|inumber1, [inumber2]...|Adds complex numbers.|=IMSUM("3+4i","1+i")|
IMTAN|inumber|Tangent of a complex number.|=IMTAN("1+i")|2013
OCT2BIN|number, [places]|Octal to binary.|=OCT2BIN(7)|
OCT2DEC|number|Octal to decimal.|=OCT2DEC(17)|
OCT2HEX|number, [places]|Octal to hexadecimal.|=OCT2HEX(17)|

# Cube
CUBEKPIMEMBER|connection, kpi_name, kpi_property, [caption]|Returns a KPI property from a cube or the Data Model.|=CUBEKPIMEMBER("ThisWorkbookDataModel","Sales KPI",1)|
CUBEMEMBER|connection, member_expression, [caption]|Returns a member from a cube or the Data Model.|=CUBEMEMBER("ThisWorkbookDataModel","[Ledger].[Name].[Rent]")|
CUBEMEMBERPROPERTY|connection, member_expression, property|Returns a property of a cube member.|=CUBEMEMBERPROPERTY(...)|
CUBERANKEDMEMBER|connection, set_expression, rank, [caption]|The nth member of a set, such as the top customer.|=CUBERANKEDMEMBER("ThisWorkbookDataModel",B1,1)|
CUBESET|connection, set_expression, [caption], [sort_order], [sort_by]|Defines a set of members for other CUBE functions.|=CUBESET(...)|
CUBESETCOUNT|set|Number of items in a cube set.|=CUBESETCOUNT(B1)|
CUBEVALUE|connection, [member_expression1]...|Returns a value from a cube or the Data Model. Turns a Power Pivot report into free form formulas.|=CUBEVALUE("ThisWorkbookDataModel","[Measures].[Total Sales]",B$1,$A2)|

# Web
ENCODEURL|text|Encodes text for use in a web address.|=ENCODEURL("Saphal Hub")|2013
FILTERXML|xml, xpath|Reads items out of XML text. Windows only.|=FILTERXML(A2,"//rate")|2013
WEBSERVICE|url|Fetches data from a web address. Windows only.|=WEBSERVICE("https://example.com/data")|2013

# Compatibility
BETADIST|x, alpha, beta, [A], [B]|Older form of BETA.DIST.|=BETADIST(2,8,10,1,3)|
BETAINV|probability, alpha, beta, [A], [B]|Older form of BETA.INV.|=BETAINV(0.68,8,10,1,3)|
BINOMDIST|number_s, trials, probability_s, cumulative|Older form of BINOM.DIST.|=BINOMDIST(6,10,0.5,FALSE)|
CHIDIST|x, deg_freedom|Older form of CHISQ.DIST.RT.|=CHIDIST(18.3,10)|
CHIINV|probability, deg_freedom|Older form of CHISQ.INV.RT.|=CHIINV(0.05,10)|
CHITEST|actual_range, expected_range|Older form of CHISQ.TEST.|=CHITEST(A2:B4,A6:B8)|
CONFIDENCE|alpha, standard_dev, size|Older form of CONFIDENCE.NORM.|=CONFIDENCE(0.05,2.5,50)|
COVAR|array1, array2|Older form of COVARIANCE.P.|=COVAR(A2:A6,B2:B6)|
CRITBINOM|trials, probability_s, alpha|Older form of BINOM.INV.|=CRITBINOM(6,0.5,0.75)|
EXPONDIST|x, lambda, cumulative|Older form of EXPON.DIST.|=EXPONDIST(0.2,10,TRUE)|
FDIST|x, deg_freedom1, deg_freedom2|Older form of F.DIST.RT.|=FDIST(15,6,4)|
FINV|probability, deg_freedom1, deg_freedom2|Older form of F.INV.RT.|=FINV(0.01,6,4)|
FTEST|array1, array2|Older form of F.TEST.|=FTEST(A2:A6,B2:B6)|
GAMMADIST|x, alpha, beta, cumulative|Older form of GAMMA.DIST.|=GAMMADIST(10,9,2,FALSE)|
GAMMAINV|probability, alpha, beta|Older form of GAMMA.INV.|=GAMMAINV(0.068,9,2)|
HYPGEOMDIST|sample_s, number_sample, population_s, number_pop|Older form of HYPGEOM.DIST.|=HYPGEOMDIST(1,4,8,20)|
LOGINV|probability, mean, standard_dev|Older form of LOGNORM.INV.|=LOGINV(0.04,3.5,1.2)|
LOGNORMDIST|x, mean, standard_dev|Older form of LOGNORM.DIST.|=LOGNORMDIST(4,3.5,1.2)|
MODE|number1, [number2]...|Older form of MODE.SNGL.|=MODE(A2:A7)|
NEGBINOMDIST|number_f, number_s, probability_s|Older form of NEGBINOM.DIST.|=NEGBINOMDIST(10,5,0.25)|
NORMDIST|x, mean, standard_dev, cumulative|Older form of NORM.DIST.|=NORMDIST(42,40,1.5,TRUE)|
NORMINV|probability, mean, standard_dev|Older form of NORM.INV.|=NORMINV(0.9,40,1.5)|
NORMSDIST|z|Older form of NORM.S.DIST.|=NORMSDIST(1.33)|
NORMSINV|probability|Older form of NORM.S.INV.|=NORMSINV(0.9)|
PERCENTILE|array, k|Older form of PERCENTILE.INC.|=PERCENTILE(A2:A50,0.3)|
PERCENTRANK|array, x, [significance]|Older form of PERCENTRANK.INC.|=PERCENTRANK(A2:A50,4)|
POISSON|x, mean, cumulative|Older form of POISSON.DIST.|=POISSON(2,5,TRUE)|
QUARTILE|array, quart|Older form of QUARTILE.INC.|=QUARTILE(A2:A50,1)|
RANK|number, ref, [order]|Older form of RANK.EQ.|=RANK(D2,D$2:D$50)|
STDEV|number1, [number2]...|Older form of STDEV.S.|=STDEV(A2:A50)|
STDEVP|number1, [number2]...|Older form of STDEV.P.|=STDEVP(A2:A50)|
TDIST|x, deg_freedom, tails|Older form of T.DIST.2T and T.DIST.RT.|=TDIST(1.96,60,2)|
TINV|probability, deg_freedom|Older form of T.INV.2T.|=TINV(0.05,60)|
TTEST|array1, array2, tails, type|Older form of T.TEST.|=TTEST(A2:A10,B2:B10,2,1)|
VAR|number1, [number2]...|Older form of VAR.S.|=VAR(A2:A50)|
VARP|number1, [number2]...|Older form of VAR.P.|=VARP(A2:A50)|
WEIBULL|x, alpha, beta, cumulative|Older form of WEIBULL.DIST.|=WEIBULL(105,20,100,TRUE)|
ZTEST|array, x, [sigma]|Older form of Z.TEST.|=ZTEST(A2:A50,4)|

# User defined and add in
CALL|register_id, [argument1]...|Calls a procedure in a code library. Rarely used today.|Not used in normal work|
EUROCONVERT|number, source, target, [full_precision], [triangulation_precision]|Converts between the euro and former euro zone currencies. Needs the Euro Currency Tools add in.|=EUROCONVERT(1000,"DEM","EUR")|
REGISTER.ID|module_text, procedure, [type_text]|Register ID of a code library procedure. Rarely used today.|Not used in normal work|

# Data type methods
.GetFieldNames()|...|Lists the field names of a data type value. Used inside formulas on linked data types.|Advanced, Microsoft 365|365
.GetFields()|...|Returns the fields of a data type value.|Advanced, Microsoft 365|365
.GetFieldValues()|...|Returns the values of a data type's fields.|Advanced, Microsoft 365|365
.HasField()|...|TRUE if a data type value has a given field.|Advanced, Microsoft 365|365
.RemoveFields()|...|Returns the data type value without some fields.|Advanced, Microsoft 365|365
.SetEntityText()|...|Sets the text shown for a data type value.|Advanced, Microsoft 365|365
.SetFields()|...|Adds or changes fields on a data type value.|Advanced, Microsoft 365|365
.SetIcon()|...|Sets the icon shown for a data type value.|Advanced, Microsoft 365|365
.SetNumberFormat()|...|Sets the number format of a data type field.|Advanced, Microsoft 365|365
`;

// Functions worth learning first; shown with a mark and offered as a filter.
export const ESSENTIAL = new Set(('SUM SUMIF SUMIFS SUMPRODUCT ROUND ROUNDUP ROUNDDOWN INT MOD ABS SUBTOTAL AGGREGATE ' +
  'IF IFS IFERROR IFNA AND OR NOT SWITCH LET LAMBDA ' +
  'VLOOKUP HLOOKUP XLOOKUP INDEX MATCH XMATCH FILTER SORT SORTBY UNIQUE CHOOSECOLS VSTACK HSTACK TAKE DROP INDIRECT OFFSET TRANSPOSE GROUPBY PIVOTBY HYPERLINK GETPIVOTDATA ' +
  'LEFT RIGHT MID LEN TRIM CLEAN PROPER UPPER LOWER SUBSTITUTE TEXT TEXTJOIN TEXTSPLIT TEXTBEFORE TEXTAFTER VALUE FIND SEARCH CONCAT ' +
  'TODAY DATE EDATE EOMONTH DATEDIF NETWORKDAYS.INTL WORKDAY.INTL YEARFRAC WEEKDAY YEAR MONTH DAY ' +
  'PMT IPMT PPMT CUMIPMT NPV XNPV IRR XIRR RATE NPER FV PV EFFECT SLN DB DDB RRI ' +
  'COUNT COUNTA COUNTBLANK COUNTIF COUNTIFS AVERAGE AVERAGEIFS MAX MIN MAXIFS MINIFS MEDIAN LARGE SMALL RANK.EQ FORECAST.LINEAR SLOPE INTERCEPT STDEV.S ' +
  'ISNUMBER ISBLANK ISTEXT ISFORMULA ISNA SEQUENCE RANDBETWEEN').split(' '));

export const VERSION_LABEL = {
  '': 'All versions', 2010: 'Excel 2010 and later', 2013: 'Excel 2013 and later', 2016: 'Excel 2016 and later',
  2019: 'Excel 2019 and later', 2021: 'Excel 2021 and later', 2024: 'Excel 2024 and Microsoft 365', 365: 'Microsoft 365 only',
};

let cache = null;
export function excelFunctions() {
  if (cache) return cache;
  const out = [];
  let cat = '';
  for (const line of RAW.split('\n')) {
    if (!line.trim()) continue;
    if (line.startsWith('# ')) { cat = line.slice(2).trim(); continue; }
    const [name, args, desc, example, ver] = line.split('|');
    out.push({ name, cat, args, desc, example, ver: (ver || '').trim(), essential: ESSENTIAL.has(name) });
  }
  cache = out;
  return out;
}

export const FUNCTION_CATEGORIES = () => [...new Set(excelFunctions().map((f) => f.cat))];
