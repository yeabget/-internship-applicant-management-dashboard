import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useApplicants, useStatistics } from "../hooks/useApplicants";
import { useAuth } from "../context/AuthContext";
import { FiSearch, FiLogOut, FiUsers, FiClock, FiCheckCircle, FiXCircle, FiStar } from "react-icons/fi";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://infnova-intern.vercel.app/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const Dashboard: React.FC = () => {
  const { logout } = useAuth();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sortBy, setSortBy] = useState("fullName");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const { data: summaryStats } = useStatistics();
  const { data: applicantResponse, isLoading, isError, refetch } = useApplicants({
    page,
    limit: 10,
    search: search || undefined,
    status: status || undefined,
    sortBy: sortBy || undefined,
    sortOrder: sortOrder,
  });

  const applicants = applicantResponse?.data || [];
  const meta = applicantResponse?.meta || { page: 1, limit: 10, total: 0, totalPages: 1 };

  const totalCount = summaryStats?.totalApplicants ?? meta.total;
  const pendingCount = summaryStats?.byStatus?.pending ?? 0;
  const shortlistedCount = summaryStats?.byStatus?.shortlisted ?? 0;
  const acceptedCount = summaryStats?.byStatus?.accepted ?? 0;
  const rejectedCount = summaryStats?.byStatus?.rejected ?? 0;

  return (
    <div style={dashStyles.container}>
      <header style={dashStyles.navbar}>
        <div style={dashStyles.brandArea}>
          <div style={dashStyles.brandLogo}>IN</div>
          <span style={dashStyles.brandTitle}>INFNOVA Command Center</span>
        </div>
        <button onClick={logout} style={dashStyles.logoutBtn}>
          <FiLogOut size={16} /> <span className="hide-mobile">Logout</span>
        </button>
      </header>

      <main style={dashStyles.mainContent}>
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
                      <Link 
                        to={`/dashboard/applicant/${applicant.id}`} 
                        onMouseEnter={() => {
                          queryClient.prefetchQuery({
                            queryKey: ["applicant", applicant.id],
                            queryFn: async () => {
                              const response = await axios.get(`${API_BASE_URL}/applicants/${applicant.id}`, getAuthHeaders());
                              return response.data;
                            },
                          });
                        }}
                        style={dashStyles.viewLink}
                      >
                        View
                      </Link>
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
            <span style={dashStyles.pageIndicator}>Page {meta.page} of {meta.totalPages} (Total: {meta.total})</span>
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
  navbar: { position: "sticky" as const, top: 0, zIndex: 20, display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(15, 23, 42, 0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255, 255, 255, 0.08)", padding: "16px 20px" },
  brandArea: { display: "flex", alignItems: "center", gap: "10px" },
  brandLogo: { display: "flex", height: "32px", width: "32px", alignItems: "center", justifyContent: "center", borderRadius: "8px", background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)", fontWeight: 700, color: "#ffffff", fontSize: "13px" },
  brandTitle: { fontSize: "15px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.02em" },
  logoutBtn: { display: "flex", alignItems: "center", gap: "6px", borderRadius: "10px", backgroundColor: "rgba(244, 63, 94, 0.1)", border: "1px solid rgba(244, 63, 94, 0.2)", padding: "8px 12px", fontSize: "13px", fontWeight: 500, color: "#fb7185", cursor: "pointer" },
  mainContent: { maxWidth: "1280px", margin: "0 auto", padding: "20px 16px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "12px", marginBottom: "24px" },
  statCard: { backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "16px", padding: "16px" },
  statHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" },
  statLabel: { fontSize: "12px", fontWeight: 500, color: "#94a3b8" },
  statIconBox: { display: "flex", padding: "6px", borderRadius: "8px" },
  statValue: { fontSize: "24px", fontWeight: 800, color: "#ffffff" },
  filterRow: { display: "flex", flexWrap: "wrap" as const, gap: "12px", marginBottom: "20px", justifyContent: "space-between" },
  searchContainer: { position: "relative" as const, flex: "1 1 240px" },
  searchIcon: { position: "absolute" as const, top: "50%", left: "12px", transform: "translateY(-50%)", color: "#64748b" },
  searchInput: { width: "100%", borderRadius: "12px", backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "10px 12px 10px 38px", fontSize: "14px", color: "#ffffff", outline: "none", boxSizing: "border-box" as const },
  dropdownGroup: { display: "flex", flexWrap: "wrap" as const, gap: "10px", flex: "1 1 auto" },
  selectField: { flex: "1 1 130px", borderRadius: "12px", backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "10px 12px", fontSize: "14px", color: "#cbd5e1", outline: "none" },
  stateBox: { backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "16px", padding: "40px 20px", textAlign: "center" as const, color: "#94a3b8" },
  retryBtn: { marginTop: "12px", borderRadius: "8px", backgroundColor: "#e11d48", border: "none", padding: "8px 16px", fontSize: "12px", fontWeight: 600, color: "#ffffff", cursor: "pointer" },
  tableWrapper: { backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "16px", overflowX: "auto" as const },
  table: { width: "100%", borderCollapse: "collapse" as const, textAlign: "left" as const, minWidth: "600px" },
  tableHeadRow: { backgroundColor: "rgba(2, 6, 23, 0.4)", borderBottom: "1px solid rgba(255, 255, 255, 0.06)" },
  th: { padding: "14px 18px", fontSize: "11px", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.05em", color: "#94a3b8" },
  tableBodyRow: { borderBottom: "1px solid rgba(255, 255, 255, 0.04)" },
  td: { padding: "14px 18px", fontSize: "13px", color: "#94a3b8" },
  badge: { display: "inline-flex", padding: "4px 10px", borderRadius: "9999px", fontSize: "11px", fontWeight: 600, border: "1px solid" },
  trackBadge: { display: "inline-flex", padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: 500, backgroundColor: "rgba(255,255,255,0.05)", color: "#e2e8f0" },
  viewLink: { fontSize: "13px", fontWeight: 600, color: "#818cf8", textDecoration: "none" },
  paginationRow: { marginTop: "20px", display: "flex", flexWrap: "wrap" as const, justifyContent: "center", gap: "10px", alignItems: "center" },
  pageBtn: { backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "10px", padding: "8px 14px", fontSize: "13px", color: "#cbd5e1", cursor: "pointer" },
  pageIndicator: { fontSize: "12px", fontWeight: 500, color: "#94a3b8", textAlign: "center" as const }
};