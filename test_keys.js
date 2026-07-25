const XLSX = require('xlsx');
const wb = XLSX.readFile('delivery_schedule_complete.xlsx');
const ws = wb.Sheets[wb.SheetNames[0]];
const jsonRows = XLSX.utils.sheet_to_json(ws, { defval: '' });

console.log("FIRST ROW KEYS:", Object.keys(jsonRows[0]));
console.log("FIRST ROW:", jsonRows[0]);
