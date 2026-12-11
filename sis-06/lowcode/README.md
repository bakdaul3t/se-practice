# Low-Code Inventory Stock Checker

## Platform

Google Sheets — free personal account.

## Export

inventory-stock-checker.xlsx

## How to use

1. Open the spreadsheet in Google Sheets.
2. Enter a product ID in cell B3.
3. Enter the requested quantity in cell B4.
4. Read the calculated result in cell B5.

## Configuration

- B3: Product ID.
- B4: Requested quantity.
- B5: Result formula.
- A7:C10: Fictional inventory data.

## Output statuses

- AVAILABLE
- INSUFFICIENT_STOCK
- INVALID_INPUT
- PRODUCT_NOT_FOUND
- SYSTEM_ERROR

## Formula

The formula in B5 implements input validation,
product lookup, stock comparison and error handling.
=ЕСЛИОШИБКА(ЕСЛИ(НЕ(И(REGEXMATCH(TO_TEXT(B3),"^P[0-9]{3}$"),ЕЧИСЛО(B4),ЕСЛИОШИБКА(B4=ЦЕЛОЕ(B4),ЛОЖЬ),B4>=1,B4<=100)),"INVALID_INPUT",ЕСЛИ(СЧЁТЕСЛИ(A7:A10,B3)=0,"PRODUCT_NOT_FOUND",LET(stock,ВПР(B3,A7:C10,3,ЛОЖЬ),ЕСЛИ(НЕ(И(ЕЧИСЛО(stock),stock>=0,stock=ЦЕЛОЕ(stock))),"SYSTEM_ERROR",ЕСЛИ(stock>=B4,"AVAILABLE","INSUFFICIENT_STOCK"))))),"SYSTEM_ERROR")

## Limitations

- Internet access is required for Google Sheets.
- Formula separators depend on regional settings.
- Inventory cells can be edited manually.
- Microsoft Excel compatibility has not been tested.

## Evidence

- ../evidence/lowcode-available.png
- ../evidence/lowcode-insufficient.png

## AI usage

ChatGPT (GPT-6.2) assisted with the spreadsheet layout,
formula generation and formula troubleshooting.
The built-in Google Sheets AI was not used.
