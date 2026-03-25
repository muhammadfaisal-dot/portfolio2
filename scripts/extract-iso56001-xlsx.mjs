import fs from 'node:fs'
import path from 'node:path'
import xlsx from 'xlsx'

const input = process.argv[2] || 'iso 56001 requirements.xlsx'

if (!fs.existsSync(input)) {
  console.error(`Input file not found: ${input}`)
  process.exit(1)
}

const wb = xlsx.readFile(input, { cellDates: true })
const out = {}

for (const sheetName of wb.SheetNames) {
  const ws = wb.Sheets[sheetName]
  const rows = xlsx.utils.sheet_to_json(ws, { defval: '' })
  out[sheetName] = {
    columns: rows.length ? Object.keys(rows[0]) : [],
    rows,
  }
}

process.stdout.write(JSON.stringify({ sheets: wb.SheetNames, data: out }, null, 2))

