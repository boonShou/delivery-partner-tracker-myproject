const fs = require('fs');
const XLSX = require('xlsx');

// Load script.js
const code = fs.readFileSync('script.js', 'utf-8');

// Extract extractMalaysianAddress function
const funcStart = code.indexOf('function extractMalaysianAddress(');
let braceCount = 0;
let funcEnd = 0;
for (let i = funcStart; i < code.length; i++) {
    if (code[i] === '{') braceCount++;
    if (code[i] === '}') {
        braceCount--;
        if (braceCount === 0) { funcEnd = i + 1; break; }
    }
}
const funcCode = code.substring(funcStart, funcEnd);
eval(funcCode);

// Read the excel file
const wb = XLSX.readFile('delivery_schedule_complete.xlsx');
const ws = wb.Sheets[wb.SheetNames[0]];
const jsonRows = XLSX.utils.sheet_to_json(ws, { defval: '' });

const tamanGroups = {};
let totalExtracted = 0;

jsonRows.forEach((row, idx) => {
    let rawAddr = String(row['Address'] || row['Alamat'] || row['Full Address'] || '');
    let exArea = String(row['Taman'] || row['Area'] || row['Kawasan'] || '');
    
    const parsed = extractMalaysianAddress(rawAddr);
    const area = exArea || parsed.area;

    if (!tamanGroups[area]) tamanGroups[area] = [];
    tamanGroups[area].push(rawAddr);
    totalExtracted++;
});

console.log(`TOTAL PARCELS: ${totalExtracted}`);
console.log(`TOTAL TAMANS: ${Object.keys(tamanGroups).length}`);
console.log('--- TAMANS ---');
Object.keys(tamanGroups).forEach(taman => {
    console.log(`\n[${taman}] - ${tamanGroups[taman].length} parcels:`);
    tamanGroups[taman].forEach(addr => console.log(`  - ${addr}`));
});
