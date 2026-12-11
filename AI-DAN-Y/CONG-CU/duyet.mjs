#!/usr/bin/env node
// Duyệt gợi ý theo chỉ đạo của người phụ trách: không phản hồi tức là đã duyệt.
// Dùng: node AI-DAN-Y/CONG-CU/duyet.mjs [<mã> ...]   (không nêu mã = mọi mã đã có gợi ý)
// Chỉ đổi gợi ý đang "draft"; "can-sua" và "tu-choi" giữ nguyên.
import { existsSync, readdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONG_CU = dirname(fileURLToPath(import.meta.url));
const OUTPUT = join(CONG_CU, '..', 'OUTPUT');
const nguoi = execFileSync('git', ['-C', CONG_CU, 'config', 'user.name'], { encoding: 'utf8' }).trim();
const luc = new Date().toISOString().slice(0, 10);
const MAC_DINH = 'Duyệt mặc định: người phụ trách không phản hồi (chỉ đạo ngày 2026-12-11).';

const ds = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(OUTPUT);
let soMa = 0, soGoiY = 0;
for (const tm of ds) {
  const p = join(OUTPUT, tm, 'goi-y.json');
  if (!existsSync(p)) { if (process.argv.length > 2) console.log(`! ${tm}: chưa có gợi ý`); continue; }
  const data = JSON.parse(readFileSync(p, 'utf8'));
  const nhap = data.goi_y.filter((g) => g.duyet?.trang_thai === 'draft');
  if (!nhap.length) continue;
  for (const g of nhap) {
    g.duyet = { trang_thai: 'da-duyet', nguoi, luc, ghi_chu: g.duyet.ghi_chu ? `${g.duyet.ghi_chu} ${MAC_DINH}` : MAC_DINH };
  }
  if (data.bien_soan?.ghi_chu) data.bien_soan.ghi_chu = data.bien_soan.ghi_chu.replace(/\s*Chưa được người phụ trách duyệt\./, '');
  writeFileSync(p, JSON.stringify(data, null, 1));
  soMa++; soGoiY += nhap.length;
}
console.log(`Đã duyệt ${soGoiY} gợi ý trong ${soMa} mã.`);
if (soMa) (await import('./tien-do.mjs')).capNhatTienDo();
