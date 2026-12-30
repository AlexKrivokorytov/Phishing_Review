import { describe, expect, it } from 'vitest';
import { CsvExportStrategy } from '../../../src/services/strategies/export.strategies';
import type { RecordWithTags } from '../../../src/types/record.types';

describe('CSV export', () => {
  it('neutralises spreadsheet formulas coming from imported data', () => {
    const record = {
      id: '1',
      url_or_email: '=HYPERLINK("http://evil.test","click")',
      source: '@SUM(1+1)',
      date_collected: '2026-01-01',
      imported_at: '2026-01-01',
      label: null,
      status: 'new',
      notes: '+cmd',
      reviewed_at: null,
      tags: [],
    } as RecordWithTags;

    const csv = new CsvExportStrategy().serialize([record]);

    expect(csv).toContain("'=HYPERLINK");
    expect(csv).toContain("'@SUM");
    expect(csv).toContain("'+cmd");
  });
});
