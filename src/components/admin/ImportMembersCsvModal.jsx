"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Upload } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useToast } from "@/components/ui/Toast";
import {
  MAX_CSV_BYTES,
  MEMBERS_CSV_TEMPLATE,
  parseMembersCsv,
  validateMemberInput,
} from "@/lib/csv";
import { formatDomain } from "@/lib/domain";
import { importMembersCsvAction } from "@/features/admin/actions/adminActions";

export default function ImportMembersCsvModal({ open, onClose }) {
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef(null);

  const [fileName, setFileName] = useState("");
  const [csvText, setCsvText] = useState("");
  const [previewRows, setPreviewRows] = useState([]);
  const [importResult, setImportResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const resetState = () => {
    setFileName("");
    setCsvText("");
    setPreviewRows([]);
    setImportResult(null);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClose = () => {
    if (loading) return;
    resetState();
    onClose?.();
  };

  const handleDownloadTemplate = () => {
    const blob = new Blob([MEMBERS_CSV_TEMPLATE], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "members-template.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    setError("");
    setImportResult(null);
    setPreviewRows([]);
    setCsvText("");
    setFileName("");

    if (!file) return;

    if (file.size > MAX_CSV_BYTES) {
      setError("CSV file exceeds the 200 KB limit.");
      return;
    }

    try {
      const text = await file.text();
      const parsedRows = parseMembersCsv(text);
      const seenEmails = new Set();

      const preview = parsedRows.map((item) => {
        if (item.fields.length !== 4) {
          return {
            row: item.row,
            name: (item.fields[0] || "").trim(),
            email: (item.fields[1] || "").trim().toLowerCase(),
            domain: (item.fields[3] || "").trim(),
            valid: false,
            reason: "Row must have exactly 4 columns",
          };
        }

        const [rawName, rawEmail, rawPassword, rawDomain] = item.fields;
        const validation = validateMemberInput({
          name: rawName,
          email: rawEmail,
          password: rawPassword,
          domain: rawDomain,
        });

        if (!validation.valid) {
          return {
            row: item.row,
            name: typeof rawName === "string" ? rawName.trim() : "",
            email:
              typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "",
            domain: typeof rawDomain === "string" ? rawDomain.trim() : "",
            valid: false,
            reason: validation.reason,
          };
        }

        if (seenEmails.has(validation.email)) {
          return {
            row: item.row,
            name: validation.name,
            email: validation.email,
            domain: formatDomain(validation.domain),
            valid: false,
            reason: "Duplicate email in CSV",
          };
        }

        seenEmails.add(validation.email);
        return {
          row: item.row,
          name: validation.name,
          email: validation.email,
          domain: formatDomain(validation.domain),
          valid: true,
          reason: "Ready",
        };
      });

      setFileName(file.name);
      setCsvText(text);
      setPreviewRows(preview);
    } catch (err) {
      setError(err?.message || "Could not parse CSV file.");
    }
  };

  const validPreviewCount = previewRows.filter((r) => r.valid).length;

  const handleImport = async () => {
    if (!csvText) return;
    setError("");
    setLoading(true);
    try {
      const result = await importMembersCsvAction({ csvText });
      if (!result?.ok) {
        const msg = result?.error || "Failed to import CSV.";
        setError(msg);
        toast.error(msg, "Import Error");
        return;
      }

      const { createdCount, skipped } = result.data;
      if (createdCount > 0) {
        toast.success(
          `Created ${createdCount} member account${createdCount === 1 ? "" : "s"}`,
          "Import Complete"
        );
        router.refresh();
      } else {
        toast.warning("No new member accounts were created.", "Import Complete");
      }

      if (skipped.length === 0) {
        resetState();
        onClose?.();
      } else {
        setImportResult({ createdCount, skipped });
      }
    } catch {
      const msg = "Failed to import CSV.";
      setError(msg);
      toast.error(msg, "Import Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      closeDisabled={loading}
      title="Import Members CSV"
      description="Upload a CSV with header: name,email,password,domain (max 200 rows, 200 KB)"
      maxWidth="max-w-3xl"
      actions={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            {importResult ? "Close" : "Cancel"}
          </Button>
          {!importResult && (
            <Button
              variant="primary"
              loading={loading}
              disabled={!csvText || validPreviewCount === 0}
              onClick={handleImport}
            >
              {loading
                ? "Importing..."
                : `Import${validPreviewCount > 0 ? ` (${validPreviewCount})` : ""}`}
            </Button>
          )}
        </>
      }
    >
      <div className="space-y-5">
        {error && (
          <div className="rounded-[6px] border border-[var(--wd-danger)]/40 bg-[var(--wd-danger)]/10 p-3 wd-type-body-sm text-[var(--wd-danger)]">
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
          <div className="space-y-1">
            <p className="wd-type-label text-[var(--wd-white)]">
              CSV Format Requirements
            </p>
            <p className="wd-type-caption text-[var(--wd-muted)]">
              Columns:{" "}
              <span className="font-mono">name,email,password,domain</span> ·
              @iitbbs.ac.in emails only · password min 8 chars · domain dev or
              design
            </p>
          </div>

          <Button
            type="button"
            variant="secondary"
            onClick={handleDownloadTemplate}
            disabled={loading}
          >
            <Download size={15} aria-hidden="true" />
            Download Template
          </Button>
        </div>

        {!importResult && (
          <div className="space-y-2">
            <label
              htmlFor="members-csv-file"
              className="block wd-type-label text-[var(--wd-white)]"
            >
              Select CSV File
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                id="members-csv-file"
                type="file"
                accept=".csv,text/csv"
                disabled={loading}
                onChange={handleFileChange}
                className="block w-full text-sm text-[var(--wd-muted)] file:mr-4 file:rounded-full file:border file:border-[var(--wd-gray)] file:bg-[var(--wd-surface)] file:px-4 file:py-2 file:wd-type-label file:text-[var(--wd-white)] hover:file:bg-[var(--wd-hover)] file:cursor-pointer"
              />
            </div>
            {fileName && (
              <p className="wd-type-caption text-[var(--wd-muted)] flex items-center gap-1.5">
                <Upload size={13} aria-hidden="true" />
                <span>
                  {fileName} — {previewRows.length} row(s) parsed (
                  {validPreviewCount} valid)
                </span>
              </p>
            )}
          </div>
        )}

        {importResult ? (
          <div className="space-y-4">
            <div className="rounded-[8px] border border-[var(--wd-gray)] bg-[var(--wd-surface)] p-4">
              <p className="wd-type-label text-[var(--wd-white)]">
                Created{" "}
                <span className="text-[var(--wd-yellow)] tabular-nums">
                  {importResult.createdCount}
                </span>{" "}
                member account{importResult.createdCount === 1 ? "" : "s"}.{" "}
                Skipped{" "}
                <span className="text-[var(--wd-danger)] tabular-nums">
                  {importResult.skipped.length}
                </span>{" "}
                row{importResult.skipped.length === 1 ? "" : "s"}.
              </p>
            </div>

            {importResult.skipped.length > 0 && (
              <div className="max-h-72 overflow-y-auto rounded-[8px] border border-[var(--wd-gray)] wd-scroll">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--wd-gray)] bg-[var(--wd-surface)]">
                      <th className="px-3 py-2 text-left wd-type-eyebrow text-[var(--wd-muted)]">
                        Row
                      </th>
                      <th className="px-3 py-2 text-left wd-type-eyebrow text-[var(--wd-muted)]">
                        Email
                      </th>
                      <th className="px-3 py-2 text-left wd-type-eyebrow text-[var(--wd-muted)]">
                        Reason
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {importResult.skipped.map((item, idx) => (
                      <tr
                        key={`${item.row}-${idx}`}
                        className="border-t border-[var(--wd-gray)] wd-type-caption"
                      >
                        <td className="px-3 py-2 text-[var(--wd-white)] tabular-nums">
                          {item.row}
                        </td>
                        <td className="px-3 py-2 text-[var(--wd-muted)] break-all">
                          {item.email || "-"}
                        </td>
                        <td className="px-3 py-2 text-[var(--wd-danger)]">
                          {item.reason}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          previewRows.length > 0 && (
            <div className="space-y-2">
              <p className="wd-type-eyebrow text-[var(--wd-muted)]">
                Preview (passwords hidden)
              </p>
              <div className="max-h-72 overflow-y-auto rounded-[8px] border border-[var(--wd-gray)] wd-scroll">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--wd-gray)] bg-[var(--wd-surface)]">
                      <th className="px-3 py-2 text-left wd-type-eyebrow text-[var(--wd-muted)]">
                        Row
                      </th>
                      <th className="px-3 py-2 text-left wd-type-eyebrow text-[var(--wd-muted)]">
                        Name
                      </th>
                      <th className="px-3 py-2 text-left wd-type-eyebrow text-[var(--wd-muted)]">
                        Email
                      </th>
                      <th className="px-3 py-2 text-left wd-type-eyebrow text-[var(--wd-muted)]">
                        Domain
                      </th>
                      <th className="px-3 py-2 text-left wd-type-eyebrow text-[var(--wd-muted)]">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.map((row) => (
                      <tr
                        key={row.row}
                        className="border-t border-[var(--wd-gray)] wd-type-caption"
                      >
                        <td className="px-3 py-2 text-[var(--wd-muted)] tabular-nums">
                          {row.row}
                        </td>
                        <td className="px-3 py-2 text-[var(--wd-white)]">
                          {row.name || "-"}
                        </td>
                        <td className="px-3 py-2 text-[var(--wd-muted)] break-all">
                          {row.email || "-"}
                        </td>
                        <td className="px-3 py-2 text-[var(--wd-white)]">
                          {row.domain || "-"}
                        </td>
                        <td className="px-3 py-2">
                          {row.valid ? (
                            <Badge variant="success">Valid</Badge>
                          ) : (
                            <span className="text-[var(--wd-danger)]">
                              {row.reason}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        )}
      </div>
    </Modal>
  );
}
