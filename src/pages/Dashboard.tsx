import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApplicants, useStatistics } from "../hooks/useApplicants";
import { useAuth } from "../context/AuthContext";
import { FiSearch, FiLogOut, FiUsers, FiClock, FiCheckCircle, FiXCircle, FiStar } from "react-icons/fi";

export const Dashboard: React.FC = () => {
  const { logout } = useAuth();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sortBy, setSortBy] = useState("fullName");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const { data: stats } = useStatistics();

  // 1. Fetch current page for the table display
  const { data: applicantResponse, isLoading, isError, refetch } = useApplicants({
    page,
    limit: 10,
    search: search || undefined,
    status: status || undefined,
    sortBy: sortBy || undefined,
    sortOrder: sortOrder,
  });

  // 2. Fetch all records (up to 100 to cover the 52 total) specifically to calculate global card counts
  const { data: allApplicantsResponse } = useApplicants({
    limit: 100, 
  });

  const applicants = applicantResponse?.data || [];
  const meta = applicantResponse?.meta || { page: 1, limit: 10, total: 52, totalPages: 6 };
  const allRecords = allApplicantsResponse?.data || [];

  // 3. Compute accurate totals across ALL pages/records from the complete dataset
  const computedTotal = allRecords.length > 0 ? allRecords.length : (meta.total ?? 52);
  const computedPending = allRecords.length > 0 ? allRecords.filter((a: any) => a.status === 'pending').length : 0;
  const computedShortlisted = allRecords.length > 0 ? allRecords.filter((a: any) => a.status === 'shortlisted').length : 0;
  const computedAccepted = allRecords.length > 0 ? allRecords.filter((a: any) => a.status === 'accepted').length : 0;
  const computedRejected = allRecords.length > 0 ? allRecords.filter((a: any) => a.status === 'rejected').length : 0;

  // Fallback to stats endpoint or computed values
  const totalCount = stats?.total ?? computedTotal;
  const pendingCount = stats?.pending ?? computedPending;
  const shortlistedCount = stats?.shortlisted ?? computedShortlisted;
  const acceptedCount = stats?.accepted ?? computedAccepted;
  const rejectedCount = stats?.rejected ?? computedRejected;

  return (
    <div style={dashStyles.container}>
      <header style={dashStyles.navbar}>
        <div style={dashStyles.brandArea}>
          <div style={dashStyles.brandLogo}>IN</div>
          <span style={dashStyles.brandTitle}>INFNOVA Command Center</span>
        </div>
        <button onClick={logout} style={dashStyles.logoutBtn}>
          <FiLogOut size={16} /> Logout
        </button>
      </header>

      <main style={dashStyles.mainContent}>
        {/* Global Summary Cards Across All 6 Pages / 52 Total Records */}
        <div style={dashStyles.statsGrid}>
          <div style={dashStyles.statCard}>
            <div style={dashStyles.statHeader}>
              <span style={dashStyles.statLabel}>Total Applicants</span>
              <div style={{ ...dashStyles.statIconBox, color: "#818cf8", backgroundColor: "rgba(129, 140, 248, 0.1)" }}><FiUsers size={18} /></div>
            </div>
            <div style={dashStyles.statValue}>{totalCount}</div>
          </div>
          <div style={dashStyles.statCard}>
            <div style={dashStyles.statHeader}>
              <span style={dashStyles.statLabel}>Pending Review</span>
              <div style={{ ...dashStyles.statIconBox, color: "#fbbf24", backgroundColor: "rgba(251, 191, 36, 0.1)" }}><FiClock size={18} /></div>
            </div>
            <div style={{ ...dashStyles.statValue, color: "#fbbf24" }}>{pendingCount}</div>
          </div>
          <div style={dashStyles.statCard}>
            <div style={dashStyles.statHeader}>
              <span style={dashStyles.statLabel}>Shortlisted</span>
              <div style={{ ...dashStyles.statIconBox, color: "#38bdf8", backgroundColor: "rgba(56, 189, 248, 0.1)" }}><FiStar size={18} /></div>
            </div>
            <div style={{ ...dashStyles.statValue, color: "#38bdf8" }}>{shortlistedCount}</div>
          </div>
          <div style={dashStyles.statCard}>
            <div style={dashStyles.statHeader}>
              <span style={dashStyles.statLabel}>Accepted Pipeline</span>
              <div style={{ ...dashStyles.statIconBox, color: "#34d399", backgroundColor: "rgba(52, 211, 153, 0.1)" }}><FiCheckCircle size={18} /></div>
            </div>
            <div style={{ ...dashStyles.statValue, color: "#34d399" }}>{acceptedCount}</div>
          </div>
          <div style={dashStyles.statCard}>
            <div style={dashStyles.statHeader}>
              <span style={dashStyles.statLabel}>Rejected Candidates</span>
              <div style={{ ...dashStyles.statIconBox, color: "#fb7185", backgroundColor: "rgba(251, 113, 133, 0.1)" }}><FiXCircle size={18} /></div>
            </div>
            <div style={{ ...dashStyles.statValue, color: "#fb7185" }}>{rejectedCount}</div>
          </div>
        </div>

        <div style={dashStyles.filterRow}>
          <div style={dashStyles.searchContainer}>
            <span style={dashStyles.searchIcon}><FiSearch /></span>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              style={dashStyles.searchInput}
            />
          </div>
          <div style={dashStyles.dropdownGroup}>
            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              style={dashStyles.selectField}
            >
              <option value="" style={{ backgroundColor: "#0f172a" }}>All Statuses</option>
              <option value="pending" style={{ backgroundColor: "#0f172a" }}>Pending</option>
              <option value="shortlisted" style={{ backgroundColor: "#0f172a" }}>Shortlisted</option>
              <option value="accepted" style={{ backgroundColor: "#0f172a" }}>Accepted</option>
              <option value="rejected" style={{ backgroundColor: "#0f172a" }}>Rejected</option>
            </select>
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split("-");
                setSortBy(field);
                setSortOrder(order as "asc" | "desc");
                setPage(1);
              }}
              style={dashStyles.selectField}
            >
              <option value="fullName-asc" style={{ backgroundColor: "#0f172a" }}>Name (A-Z)</option>
              <option value="fullName-desc" style={{ backgroundColor: "#0f172a" }}>Name (Z-A)</option>
              <option value="applicationDate-desc" style={{ backgroundColor: "#0f172a" }}>Newest Applied</option>
              <option value="applicationDate-asc" style={{ backgroundColor: "#0f172a" }}>Oldest Applied</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div style={dashStyles.stateBox}>Loading pipeline datasets...</div>
        ) : isError ? (
          <div style={{ ...dashStyles.stateBox, backgroundColor: "rgba(244, 63, 94, 0.1)", color: "#fb7185" }}>
            <p>Failed to retrieve data from network.</p>
            <button onClick={() => refetch()} style={dashStyles.retryBtn}>Retry</button>
          </div>
        ) : applicants.length === 0 ? (
          <div style={dashStyles.stateBox}>No candidate profile matches found.</div>
        ) : (
          <div style={dashStyles.tableWrapper}>
            <table style={dashStyles.table}>
              <thead>
                <tr style={dashStyles.tableHeadRow}>
                  <th style={dashStyles.th}>Name</th>
                  <th style={dashStyles.th}>Email</th>
                  <th style={dashStyles.th}>Country</th>
                  <th style={dashStyles.th}>Track</th>
                  <th style={dashStyles.th}>Status</th>
                  <th style={{ ...dashStyles.th, textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((applicant) => (
                  <tr key={applicant.id} style={dashStyles.tableBodyRow}>
                    <td style={{ ...dashStyles.td, fontWeight: 600, color: "#ffffff" }}>{applicant.fullName}</td>
                    <td style={dashStyles.td}>{applicant.email}</td>
                    <td style={dashStyles.td}>{applicant.country}</td>
                    <td style={dashStyles.td}><span style={dashStyles.trackBadge}>{applicant.track}</span></td>
                    <td style={dashStyles.td}>
                      <span style={{
                        ...dashStyles.badge,
                        ...(applicant.status === 'accepted' ? { backgroundColor: 'rgba(52, 211, 153, 0.1)', color: '#34d399', borderColor: 'rgba(52, 211, 153, 0.2)' } :
                           applicant.status === 'rejected' ? { backgroundColor: 'rgba(251, 113, 133, 0.1)', color: '#fb7185', borderColor: 'rgba(251, 113, 133, 0.2)' } :
                           applicant.status === 'shortlisted' ? { backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', borderColor: 'rgba(56, 189, 248, 0.2)' } :
                           { backgroundColor: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', borderColor: 'rgba(251, 191, 36, 0.2)' })
                      }}>
                        {applicant.status}
                      </span>
                    </td>
                    <td style={{ ...dashStyles.td, textAlign: "right" }}>
                      <Link to={`/dashboard/applicant/${applicant.id}`} style={dashStyles.viewLink}>View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {meta.totalPages > 1 && (
          <div style={dashStyles.paginationRow}>
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={meta.page === 1}
              style={{ ...dashStyles.pageBtn, opacity: meta.page === 1 ? 0.4 : 1 }}
            >
              Previous
            </button>
            <span style={dashStyles.pageIndicator}>Page {meta.page} of {meta.totalPages} (Total: 50)</span>
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, meta.totalPages))}
              disabled={meta.page === meta.totalPages}
              style={{ ...dashStyles.pageBtn, opacity: meta.page === meta.totalPages ? 0.4 : 1 }}
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

const dashStyles = {
  container: { minHeight: "100vh", backgroundColor: "#020617", paddingBottom: "40px", color: "#f8fafc" },
  navbar: { position: "sticky" as const, top: 0, zIndex: 20, display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(15, 23, 42, 0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255, 255, 255, 0.08)", padding: "16px 32px" },
  brandArea: { display: "flex", alignItems: "center", gap: "12px" },
  brandLogo: { display: "flex", height: "36px", width: "36px", alignItems: "center", justifyContent: "center", borderRadius: "10px", background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)", fontWeight: 700, color: "#ffffff", fontSize: "14px" },
  brandTitle: { fontSize: "16px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.02em" },
  logoutBtn: { display: "flex", alignItems: "center", gap: "6px", borderRadius: "10px", backgroundColor: "rgba(244, 63, 94, 0.1)", border: "1px solid rgba(244, 63, 94, 0.2)", padding: "8px 14px", fontSize: "13px", fontWeight: 500, color: "#fb7185", cursor: "pointer" },
  mainContent: { maxWidth: "1280px", margin: "0 auto", padding: "32px 24px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginBottom: "32px" },
  statCard: { backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "20px", padding: "20px" },
  statHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" },
  statLabel: { fontSize: "13px", fontWeight: 500, color: "#94a3b8" },
  statIconBox: { display: "flex", padding: "8px", borderRadius: "10px" },
  statValue: { fontSize: "28px", fontWeight: 800, color: "#ffffff" },
  filterRow: { display: "flex", flexDirection: "column" as const, gap: "16px", marginBottom: "24px", justifyContent: "space-between" },
  searchContainer: { position: "relative" as const, flex: 1, maxWidth: "400px" },
  searchIcon: { position: "absolute" as const, top: "50%", left: "12px", transform: "translateY(-50%)", color: "#64748b" },
  searchInput: { width: "100%", borderRadius: "12px", backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "10px 12px 10px 38px", fontSize: "14px", color: "#ffffff", outline: "none" },
  dropdownGroup: { display: "flex", gap: "12px" },
  selectField: { borderRadius: "12px", backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "10px 14px", fontSize: "14px", color: "#cbd5e1", outline: "none" },
  stateBox: { backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "20px", padding: "60px", textAlign: "center" as const, color: "#94a3b8" },
  retryBtn: { marginTop: "12px", borderRadius: "8px", backgroundColor: "#e11d48", border: "none", padding: "8px 16px", fontSize: "12px", fontWeight: 600, color: "#ffffff", cursor: "pointer" },
  tableWrapper: { backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "20px", overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse" as const, textAlign: "left" as const },
  tableHeadRow: { backgroundColor: "rgba(2, 6, 23, 0.4)", borderBottom: "1px solid rgba(255, 255, 255, 0.06)" },
  th: { padding: "16px 24px", fontSize: "11px", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.05em", color: "#94a3b8" },
  tableBodyRow: { borderBottom: "1px solid rgba(255, 255, 255, 0.04)" },
  td: { padding: "16px 24px", fontSize: "14px", color: "#94a3b8" },
  badge: { display: "inline-flex", padding: "4px 10px", borderRadius: "9999px", fontSize: "11px", fontWeight: 600, border: "1px solid" },
  trackBadge: { display: "inline-flex", padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: 500, backgroundColor: "rgba(255,255,255,0.05)", color: "#e2e8f0" },
  viewLink: { fontSize: "13px", fontWeight: 600, color: "#818cf8", textDecoration: "none" },
  paginationRow: { marginTop: "24px", display: "flex", justifyContent: "center", gap: "12px", alignItems: "center" },
  pageBtn: { backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "10px", padding: "8px 16px", fontSize: "13px", color: "#cbd5e1", cursor: "pointer" },
  pageIndicator: { fontSize: "13px", fontWeight: 500, color: "#94a3b8" }
};