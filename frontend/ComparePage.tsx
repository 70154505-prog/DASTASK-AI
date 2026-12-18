import React, { useState } from 'react';
import { GitCompare } from 'lucide-react';
import type { DocumentItem, FieldComparisonRow } from './types';

interface ComparePageProps {
  documents: DocumentItem[];
  comparisons: FieldComparisonRow[];
  onCompare: (fields: string[]) => Promise<void>;
  onGoUpload: () => void;
}

const AVAILABLE_FIELDS = [
  { id: 'full_name', label: 'Full Name' },
  { id: 'date_of_birth', label: 'Date of Birth' },
  { id: 'id_number', label: 'Document / ID Number' },
  { id: 'document_date', label: 'Issue / Document Date' },
];

export const ComparePage: React.FC<ComparePageProps> = ({
  documents,
  comparisons,
  onCompare,
  onGoUpload,
}) => {
  const [selectedFields, setSelectedFields] = useState<string[]>(['full_name', 'date_of_birth', 'id_number']);
  const [loading, setLoading] = useState(false);

  const toggleField = (fieldId: string) => {
    setSelectedFields((prev) =>
      prev.includes(fieldId) ? prev.filter((f) => f !== fieldId) : [...prev, fieldId],
    );
  };

  const handleRun = async () => {
    if (selectedFields.length === 0) return;
    setLoading(true);
    try {
      await onCompare(selectedFields);
    } finally {
      setLoading(false);
    }
  };

  if (documents.length === 0) {
    return (
      <div className="bg-white border border-[#838E91]/25 rounded-xl p-10 text-center shadow-sm">
        <GitCompare className="w-10 h-10 text-[#838E91] mx-auto mb-3" />
        <h1 className="text-lg font-semibold text-[#0D6B39]">No Documents to Compare</h1>
        <p className="text-sm text-[#272E26] mt-1">Upload at least two documents to compare fields side by side.</p>
        <button
          type="button"
          onClick={onGoUpload}
          className="mt-4 bg-[#167B38] hover:bg-[#0D6B39] text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-sm transition-colors"
        >
          Go to Upload
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0D6B39]">Compare Documents</h1>
        <p className="text-sm text-[#272E26]">
          Side-by-side comparison showing both original extracted values and normalized text.
        </p>
      </div>

      <div className="bg-white border border-[#838E91]/25 rounded-xl p-5 shadow-sm space-y-4">
        <div className="text-sm font-semibold text-[#0D6B39]">Select Fields to Compare</div>
        <div className="flex flex-wrap gap-4">
          {AVAILABLE_FIELDS.map((f) => (
            <label key={f.id} className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={selectedFields.includes(f.id)}
                onChange={() => toggleField(f.id)}
                className="rounded border-[#838E91] text-[#167B38] accent-[#167B38]"
              />
              <span>{f.label}</span>
            </label>
          ))}
        </div>
        <button
          type="button"
          onClick={handleRun}
          disabled={loading || selectedFields.length === 0}
          className="inline-flex items-center gap-2 bg-[#167B38] hover:bg-[#0D6B39] disabled:opacity-50 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-sm transition-colors"
        >
          <GitCompare className="w-4 h-4" />
          {loading ? 'Comparing...' : 'Compare Selected Fields'}
        </button>
      </div>

      {comparisons.length > 0 && (
        <div className="bg-white border border-[#838E91]/25 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F3F7F4] border-b border-[#838E91]/25 text-xs uppercase text-[#838E91]">
                <tr>
                  <th className="px-4 py-3">Field</th>
                  <th className="px-4 py-3">Document Values (Original &amp; Normalized)</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Explanation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#838E91]/25">
                {comparisons.map((row) => (
                  <tr key={row.field_name} className="align-top">
                    <td className="px-4 py-3 font-semibold text-[#0D6B39] capitalize">
                      {row.field_name.replace(/_/g, ' ')}
                    </td>
                    <td className="px-4 py-3 space-y-1.5">
                      {row.values.map((v) => (
                        <div key={v.document_id} className="text-xs bg-[#F3F7F4] border border-[#838E91]/25 rounded-lg p-2">
                          <div className="font-semibold text-[#272E26]">{v.document_name}</div>
                          <div>Original: <span className="font-mono">{v.original_value || '—'}</span></div>
                          <div className="text-[#838E91]">
                            Normalized: <span className="font-mono">{v.normalized_value || '—'}</span>
                          </div>
                        </div>
                      ))}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
                          row.status === 'Match'
                            ? 'bg-[#167B38]/10 text-[#0D6B39]'
                            : row.status === 'Mismatch'
                              ? 'bg-rose-100 text-rose-800'
                              : row.status === 'Near-match'
                                ? 'bg-[#F5BB18]/20 text-[#272E26]'
                                : 'bg-[#F3F7F4] text-[#272E26]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#272E26]">{row.explanation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
