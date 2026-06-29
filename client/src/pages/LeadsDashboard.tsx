/*
 * LeadsDashboard — Admin page for managing leads
 * View, filter, and manage all submitted leads with status tracking
 */
import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { AlertCircle, Download, Filter, Search, ChevronDown, CheckCircle, Clock, Zap } from "lucide-react";

type LeadStatus = "new" | "contacted" | "qualified" | "closed" | "spam";

const statusConfig: Record<LeadStatus, { color: string; label: string; icon: React.ReactNode }> = {
  new: { color: "oklch(0.72 0.12 75)", label: "New", icon: <Clock size={14} /> },
  contacted: { color: "oklch(0.50 0.15 260)", label: "Contacted", icon: <Zap size={14} /> },
  qualified: { color: "oklch(0.65 0.15 150)", label: "Qualified", icon: <CheckCircle size={14} /> },
  closed: { color: "oklch(0.60 0.10 260)", label: "Closed", icon: <CheckCircle size={14} /> },
  spam: { color: "oklch(0.65 0.20 25)", label: "Spam", icon: <AlertCircle size={14} /> },
};

export default function LeadsDashboard() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<string | undefined>();
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<number | null>(null);
  const [newStatus, setNewStatus] = useState<LeadStatus | "">("");
  const [notes, setNotes] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  // Redirect non-admins
  useEffect(() => {
    if (user && user.role !== "admin") {
      window.location.href = "/";
    }
  }, [user]);

  const leadsQuery = trpc.leads.list.useQuery(
    {
      limit: 20,
      offset: (page - 1) * 20,
      status,
      search,
    },
    { enabled: user?.role === "admin" }
  );

  const statsQuery = trpc.leads.stats.useQuery(undefined, { enabled: user?.role === "admin" });
  const exportAllQuery = trpc.leads.exportAll.useQuery({ status: status as string | undefined }, { enabled: false });

  const updateStatusMutation = trpc.leads.updateStatus.useMutation({
    onSuccess: () => {
      leadsQuery.refetch();
      statsQuery.refetch();
      setSelectedLead(null);
      setNewStatus("");
      setNotes("");
    },
  });

  const handleUpdateStatus = async () => {
    if (!selectedLead || !newStatus) return;

    await updateStatusMutation.mutateAsync({
      id: selectedLead,
      status: newStatus as LeadStatus,
      notes: notes || undefined,
    });
  };

  const handleExportCSV = async () => {
    try {
      setIsExporting(true);
      const result = await exportAllQuery.refetch();

      if (!result.data?.leads || result.data.leads.length === 0) {
        alert("No leads to export");
        return;
      }

      const headers = ["ID", "Name", "Email", "Phone", "Business Type", "Status", "Created", "Notes"];
      const rows = result.data.leads.map((lead: any) => [
        lead.id,
        lead.name,
        lead.email,
        lead.phone || "",
        lead.businessType || "",
        lead.status,
        new Date(lead.createdAt).toLocaleDateString(),
        lead.notes || "",
      ]);

      const csv = [headers, ...rows].map((row: any[]) => row.map((cell: any) => `"${cell}"`).join(",")).join("\n");

      const blob = new Blob([csv], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `leads-export-${new Date().toISOString().split("T")[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to export leads");
    } finally {
      setIsExporting(false);
    }
  };

  if (user?.role !== "admin") {
    return null;
  }

  return (
    <div style={{ minHeight: "100vh", background: "oklch(0.10 0.07 290)" }}>
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid oklch(1 0 0 / 0.10)",
          background: "oklch(0.12 0.08 290)",
          padding: "2rem 1rem",
        }}
      >
        <div className="container">
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: 600,
              color: "oklch(0.97 0.01 290)",
              marginBottom: "0.5rem",
            }}
          >
            Lead Management
          </h1>
          <p style={{ color: "oklch(0.65 0.05 290)" }}>View and manage all submitted leads</p>
        </div>
      </div>

      <div className="container py-8">
        {/* Stats Cards */}
        {statsQuery.data && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {[
              { label: "Total", value: statsQuery.data.total, color: "oklch(0.72 0.12 75)" },
              { label: "New", value: statsQuery.data.new, color: "oklch(0.72 0.12 75)" },
              { label: "Contacted", value: statsQuery.data.contacted, color: "oklch(0.50 0.15 260)" },
              { label: "Qualified", value: statsQuery.data.qualified, color: "oklch(0.65 0.15 150)" },
              { label: "Closed", value: statsQuery.data.closed, color: "oklch(0.60 0.10 260)" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: "oklch(0.15 0.09 290 / 0.6)",
                  border: "1px solid oklch(1 0 0 / 0.06)",
                  borderRadius: "0.5rem",
                  padding: "1.5rem 1rem",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "0.75rem", color: "oklch(0.65 0.06 290)", textTransform: "uppercase" }}>
                  {stat.label}
                </div>
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: 600,
                    color: stat.color,
                    marginTop: "0.5rem",
                  }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div style={{ position: "relative" }}>
              <Search size={18} style={{ position: "absolute", left: "0.75rem", top: "0.75rem", color: "oklch(0.55 0.05 290)" }} />
              <input
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                style={{
                  width: "100%",
                  padding: "0.75rem 1rem 0.75rem 2.5rem",
                  background: "oklch(0.16 0.10 290 / 0.6)",
                  border: "1px solid oklch(1 0 0 / 0.10)",
                  borderRadius: "0.5rem",
                  color: "oklch(0.92 0.03 290)",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <select
            value={status || ""}
            onChange={(e) => {
              setStatus(e.target.value || undefined);
              setPage(1);
            }}
            style={{
              padding: "0.75rem 1rem",
              background: "oklch(0.16 0.10 290 / 0.6)",
              border: "1px solid oklch(1 0 0 / 0.10)",
              borderRadius: "0.5rem",
              color: "oklch(0.92 0.03 290)",
              outline: "none",
              minWidth: "150px",
            }}
          >
            <option value="">All Statuses</option>
            {Object.entries(statusConfig).map(([key, config]) => (
              <option key={key} value={key}>
                {config.label}
              </option>
            ))}
          </select>

          <button
            onClick={handleExportCSV}
            disabled={isExporting || (statsQuery.data && statsQuery.data.total === 0)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
              background: "oklch(0.72 0.12 75)",
              color: "oklch(0.10 0.07 290)",
              border: "none",
              borderRadius: "0.5rem",
              fontWeight: 500,
              cursor: isExporting ? "not-allowed" : "pointer",
              opacity: isExporting || (statsQuery.data && statsQuery.data.total === 0) ? 0.5 : 1,
              transition: "all 0.2s ease",
            }}
          >
            <Download size={16} />
            {isExporting ? "Exporting..." : "Export All CSV"}
          </button>
        </div>

        {/* Leads Table */}
        <div
          style={{
            background: "oklch(0.15 0.09 290 / 0.4)",
            border: "1px solid oklch(1 0 0 / 0.06)",
            borderRadius: "0.5rem",
            overflow: "hidden",
          }}
        >
          {leadsQuery.isLoading ? (
            <div style={{ padding: "2rem", textAlign: "center", color: "oklch(0.65 0.05 290)" }}>
              Loading leads...
            </div>
          ) : leadsQuery.data?.leads && leadsQuery.data.leads.length > 0 ? (
            <>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid oklch(1 0 0 / 0.10)" }}>
                      <th style={{ padding: "1rem", textAlign: "left", color: "oklch(0.65 0.05 290)", fontWeight: 500, fontSize: "0.875rem", textTransform: "uppercase" }}>Name</th>
                      <th style={{ padding: "1rem", textAlign: "left", color: "oklch(0.65 0.05 290)", fontWeight: 500, fontSize: "0.875rem", textTransform: "uppercase" }}>Email</th>
                      <th style={{ padding: "1rem", textAlign: "left", color: "oklch(0.65 0.05 290)", fontWeight: 500, fontSize: "0.875rem", textTransform: "uppercase" }}>Business</th>
                      <th style={{ padding: "1rem", textAlign: "left", color: "oklch(0.65 0.05 290)", fontWeight: 500, fontSize: "0.875rem", textTransform: "uppercase" }}>Status</th>
                      <th style={{ padding: "1rem", textAlign: "left", color: "oklch(0.65 0.05 290)", fontWeight: 500, fontSize: "0.875rem", textTransform: "uppercase" }}>Created</th>
                      <th style={{ padding: "1rem", textAlign: "center", color: "oklch(0.65 0.05 290)", fontWeight: 500, fontSize: "0.875rem", textTransform: "uppercase" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leadsQuery.data.leads.map((lead: any) => (
                      <tr
                        key={lead.id}
                        style={{
                          borderBottom: "1px solid oklch(1 0 0 / 0.06)",
                          cursor: "pointer",
                          transition: "background 0.2s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "oklch(0.16 0.10 290 / 0.4)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <td style={{ padding: "1rem", color: "oklch(0.92 0.03 290)" }}>{lead.name}</td>
                        <td style={{ padding: "1rem", color: "oklch(0.92 0.03 290)", fontSize: "0.875rem" }}>{lead.email}</td>
                        <td style={{ padding: "1rem", color: "oklch(0.92 0.03 290)", fontSize: "0.875rem" }}>{lead.businessType}</td>
                        <td style={{ padding: "1rem" }}>
                          <select
                            value={lead.status}
                            onChange={(e) => {
                              updateStatusMutation.mutate({
                                id: lead.id,
                                status: e.target.value as LeadStatus,
                              });
                            }}
                            disabled={updateStatusMutation.isPending}
                            style={{
                              padding: "0.5rem 0.75rem",
                              background: `${statusConfig[lead.status as LeadStatus]?.color}20`,
                              color: statusConfig[lead.status as LeadStatus]?.color,
                              border: `1px solid ${statusConfig[lead.status as LeadStatus]?.color}`,
                              borderRadius: "0.25rem",
                              fontSize: "0.75rem",
                              fontWeight: 500,
                              cursor: "pointer",
                              opacity: updateStatusMutation.isPending ? 0.6 : 1,
                            }}
                          >
                            {Object.entries(statusConfig).map(([key, config]) => (
                              <option key={key} value={key}>
                                {config.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td style={{ padding: "1rem", color: "oklch(0.65 0.05 290)", fontSize: "0.875rem" }}>
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </td>
                        <td style={{ padding: "1rem", textAlign: "center" }}>
                          <button
                            onClick={() => setSelectedLead(lead.id)}
                            style={{
                              padding: "0.5rem 1rem",
                              background: "oklch(0.50 0.15 260)",
                              color: "oklch(0.97 0.01 290)",
                              border: "none",
                              borderRadius: "0.25rem",
                              fontSize: "0.75rem",
                              fontWeight: 500,
                              cursor: "pointer",
                              transition: "opacity 0.2s",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                          >
                            Notes
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div style={{ padding: "1rem", textAlign: "center", borderTop: "1px solid oklch(1 0 0 / 0.06)" }}>
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  style={{
                    padding: "0.5rem 1rem",
                    marginRight: "0.5rem",
                    background: page === 1 ? "oklch(0.16 0.10 290 / 0.4)" : "oklch(0.50 0.15 260)",
                    color: "oklch(0.92 0.03 290)",
                    border: "none",
                    borderRadius: "0.25rem",
                    cursor: page === 1 ? "not-allowed" : "pointer",
                    opacity: page === 1 ? 0.5 : 1,
                  }}
                >
                  Previous
                </button>
                <span style={{ color: "oklch(0.65 0.05 290)", margin: "0 1rem" }}>
                  Page {leadsQuery.data.page} of {leadsQuery.data.pages}
                </span>
                <button
                  onClick={() => setPage(Math.min(leadsQuery.data.pages, page + 1))}
                  disabled={page === leadsQuery.data.pages}
                  style={{
                    padding: "0.5rem 1rem",
                    marginLeft: "0.5rem",
                    background: page === leadsQuery.data.pages ? "oklch(0.16 0.10 290 / 0.4)" : "oklch(0.50 0.15 260)",
                    color: "oklch(0.92 0.03 290)",
                    border: "none",
                    borderRadius: "0.25rem",
                    cursor: page === leadsQuery.data.pages ? "not-allowed" : "pointer",
                    opacity: page === leadsQuery.data.pages ? 0.5 : 1,
                  }}
                >
                  Next
                </button>
              </div>
            </>
          ) : (
            <div style={{ padding: "2rem", textAlign: "center", color: "oklch(0.65 0.05 290)" }}>
              No leads found
            </div>
          )}
        </div>

        {/* Lead Detail Modal */}
        {selectedLead && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "oklch(0 0 0 / 0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
            }}
            onClick={() => setSelectedLead(null)}
          >
            <div
              style={{
                background: "oklch(0.12 0.08 290)",
                borderRadius: "0.5rem",
                padding: "2rem",
                maxWidth: "500px",
                width: "90%",
                border: "1px solid oklch(1 0 0 / 0.10)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 style={{ color: "oklch(0.97 0.01 290)", marginBottom: "1rem" }}>Update Lead Status</h2>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", color: "oklch(0.65 0.05 290)", marginBottom: "0.5rem", fontSize: "0.875rem" }}>
                  Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as LeadStatus)}
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    background: "oklch(0.16 0.10 290 / 0.6)",
                    border: "1px solid oklch(1 0 0 / 0.10)",
                    borderRadius: "0.25rem",
                    color: "oklch(0.92 0.03 290)",
                  }}
                >
                  <option value="">Select Status</option>
                  {Object.entries(statusConfig).map(([key, config]) => (
                    <option key={key} value={key}>
                      {config.label}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", color: "oklch(0.65 0.05 290)", marginBottom: "0.5rem", fontSize: "0.875rem" }}>
                  Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add notes about this lead..."
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    background: "oklch(0.16 0.10 290 / 0.6)",
                    border: "1px solid oklch(1 0 0 / 0.10)",
                    borderRadius: "0.25rem",
                    color: "oklch(0.92 0.03 290)",
                    minHeight: "100px",
                    fontFamily: "inherit",
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <button
                  onClick={handleUpdateStatus}
                  disabled={!newStatus}
                  style={{
                    flex: 1,
                    padding: "0.75rem",
                    background: "oklch(0.72 0.12 75)",
                    color: "oklch(0.10 0.07 290)",
                    border: "none",
                    borderRadius: "0.25rem",
                    fontWeight: 500,
                    cursor: newStatus ? "pointer" : "not-allowed",
                    opacity: newStatus ? 1 : 0.5,
                  }}
                >
                  Update
                </button>
                <button
                  onClick={() => setSelectedLead(null)}
                  style={{
                    flex: 1,
                    padding: "0.75rem",
                    background: "oklch(0.16 0.10 290 / 0.6)",
                    color: "oklch(0.92 0.03 290)",
                    border: "1px solid oklch(1 0 0 / 0.10)",
                    borderRadius: "0.25rem",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
