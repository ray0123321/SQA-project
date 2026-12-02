"""Fill Actual Result / Status / Remarks in the Excel sheet from the Playwright JSON report.

Usage:  python utils/update_excel.py <workbook.xlsx> [reports/results.json] [output.xlsx] [--force]
Needs:  pip install openpyxl

- Rows are matched by the test number in the ID (TC_18_Admin_AddUser, TC_10 ... -> 18, 10).
- Only rows that are still empty (no Status) are filled, so hand-written results are kept.
  Use --force to overwrite every matched row.
- If no output file is given, the input workbook is updated in place.
"""
import json, re, sys
from datetime import datetime
import openpyxl

args = [a for a in sys.argv[1:] if not a.startswith("--")]
force = "--force" in sys.argv
xlsx = args[0]
report = args[1] if len(args) > 1 else "reports/results.json"
out = args[2] if len(args) > 2 else xlsx

ANSI = re.compile(r"\x1b\[[0-9;]*m")
data = json.load(open(report, encoding="utf-8"))
run_date = datetime.fromisoformat(data["stats"]["startTime"].replace("Z", "+00:00")).strftime("%d-%m-%Y")

results = {}
def walk(suite, spec_file=""):
    spec_file = suite.get("file", spec_file)
    for spec in suite.get("specs", []):
        m = re.match(r"TC_(\d+)", spec["title"])
        if not m:
            continue
        res = spec["tests"][0]["results"][-1]  # last attempt
        err = ANSI.sub("", res.get("error", {}).get("message", ""))
        results[int(m.group(1))] = (res["status"], res.get("duration", 0), err, spec_file)
    for s in suite.get("suites", []):
        walk(s, spec_file)
for s in data["suites"]:
    walk(s)

wb = openpyxl.load_workbook(xlsx)
ws = wb["Test Cases"] if "Test Cases" in wb.sheetnames else wb.worksheets[0]
updated = 0
for row in ws.iter_rows(min_row=2):
    m = re.match(r"TC_(\d+)", str(row[0].value or ""))
    if not m or int(m.group(1)) not in results:
        continue
    already = row[8].value and not str(row[7].value or "").startswith("[")
    if already and not force:
        continue
    status, dur, err, spec_file = results[int(m.group(1))]
    ok = status == "passed"
    row[7].value = "Result matched the expected result." if ok else "Actual behaviour differed: " + err.split("\n")[0][:200]
    row[8].value = "Pass" if ok else "Fail"
    row[9].value = f"Automated with Playwright ({spec_file.split('/')[-1]}); Chromium; executed on {run_date} in {dur/1000:.1f}s."
    updated += 1
wb.save(out)
print(f"Updated {updated} test case row(s) -> {out}")
