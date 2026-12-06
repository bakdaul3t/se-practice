# Smart Campus availability in Google Sheets

[Open the native Google Sheets workbook](https://docs.google.com/spreadsheets/d/12R-kdgcSvnDflx0XJMzVE_2877tJg34nrwX_qO6huCQ/edit).

Use the four highlighted cells on `Checker`:

| Cell | Input |
| --- | --- |
| C6 | `start`, a same-day time displayed as HH:MM |
| C7 | `durationMinutes`, a positive whole number of minutes |
| C8 | `roomBlocked`, a native checkbox |
| C9 | `now`, a reference time displayed as HH:MM |

The results recalculate in C12:C14. The `Bookings` tab holds Room A-101 in B2 and the fixed booking rows in B6:D7. Google Sheets shows a warning if an editor changes the protected booking range. No Apps Script is used.

`formulas.json` contains the seven formulas read back from the native sheet. `bookings.csv` contains the booking data read after T7. `test-results.json` records the live responses and the before-and-after booking snapshots. For formulas entered manually, use the workbook's English (United States) locale.

`smart-campus-google-sheets.xlsx` is the export from the native Google Sheets editor. The seven formula cells and fixed booking rows were checked in the export. The acceptance results in this lab were collected from the native workbook. See `../evidence/lowcode-form.jpg`, `../evidence/lowcode-bookings.jpg`, and `../evidence/lowcode-invalid-input.jpg` for the browser evidence.
