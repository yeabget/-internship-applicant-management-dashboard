import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useApplicant, useUpdateApplicantStatus } from "../hooks/useApplicants";
import { FiArrowLeft, FiMail, FiGlobe, FiCalendar, FiBriefcase, FiCheck, FiPhone, FiAward, FiLink } from "react-icons/fi";

export const ApplicantDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: applicant, isLoading, isError } = useApplicant(id || "");
  const updateStatusMutation = useUpdateApplicantStatus();

  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  const currentStatus = selectedStatus || applicant?.status || "pending";

  const handleStatusChange = (newStatus: string) => {
    setSelectedStatus(newStatus);
    if (!id) return;

    updateStatusMutation.mutate(
      { id, status: newStatus },
      {
        onSuccess: () => {
          setSuccessMessage("Status updated successfully!");
          setTimeout(() => setSuccessMessage(""), 3000);
        },
        onError: () => {
          setSuccessMessage("Failed to update status.");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div style={detailsStyles.container}>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes pulseGlow {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 0.8; }
          }
        `}</style>
        <div style={detailsStyles.contentWrapper}>
          <div style={{ ...detailsStyles.card, minHeight: "450px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
              <div 
                style={{ 
                  width: "48px", 
                  height: "48px", 
                  border: "4px solid rgba(99, 102, 241, 0.15)", 
                  borderTopColor: "#6366f1", 
                  borderRadius: "50%", 
                  animation: "spin 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite",
                  boxShadow: "0 0 20px rgba(99, 102, 241, 0.2)"
                }} 
              />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                <span style={{ fontSize: "15px", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.01em" }}>
                  Loading Candidate Profile
                </span>
                <span style={{ fontSize: "13px", color: "#64748b", animation: "pulseGlow 1.5s ease-in-out infinite" }}>
                  Fetching data from secure pipeline...
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !applicant) {
    return (
      <div style={detailsStyles.container}>
        <div style={{ ...detailsStyles.stateBox, backgroundColor: "rgba(244, 63, 94, 0.1)", color: "#fb7185" }}>
          <p>Failed to load applicant details or candidate not found.</p>
          <button onClick={() => navigate("/dashboard")} style={detailsStyles.backButton}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={detailsStyles.container}>
      <div style={detailsStyles.contentWrapper}>
        <Link to="/dashboard" style={detailsStyles.backLink}>
          <FiArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div style={detailsStyles.card}>
          <div style={detailsStyles.headerSection}>
            <div>
              <h1 style={detailsStyles.title}>{applicant.fullName}</h1>
              <div style={detailsStyles.contactInfoCol}>
                <div style={detailsStyles.emailRow}>
                  <FiMail size={15} color="#94a3b8" />
                  <span style={detailsStyles.emailText}>{applicant.email}</span>
                </div>
                {(applicant as any).phoneNumber && (
                  <div style={detailsStyles.emailRow}>
                    <FiPhone size={15} color="#94a3b8" />
                    <span style={detailsStyles.emailText}>{(applicant as any).phoneNumber}</span>
                  </div>
                )}
              </div>
            </div>

            <div style={detailsStyles.statusControlBox}>
              <label style={detailsStyles.label}>UPDATE STATUS</label>
              <div style={detailsStyles.selectWrapper}>
                <select
                  value={currentStatus}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  style={detailsStyles.selectField}
                >
                  <option value="pending" style={{ backgroundColor: "#0f172a" }}>Pending</option>
                  <option value="shortlisted" style={{ backgroundColor: "#0f172a" }}>Shortlisted</option>
                  <option value="accepted" style={{ backgroundColor: "#0f172a" }}>Accepted</option>
                  <option value="rejected" style={{ backgroundColor: "#0f172a" }}>Rejected</option>
                </select>
              </div>
              {successMessage && (
                <span style={detailsStyles.successToast}>
                  <FiCheck size={12} /> {successMessage}
                </span>
              )}
            </div>
          </div>

          <div style={detailsStyles.divider} />

          <div style={detailsStyles.gridDetails}>
            <div style={detailsStyles.detailItem}>
              <span style={detailsStyles.label}>COUNTRY</span>
              <div style={detailsStyles.valueRow}>
                <FiGlobe size={16} color="#34d399" />
                <span style={detailsStyles.valueText}>{applicant.country || "N/A"}</span>
              </div>
            </div>

            <div style={detailsStyles.detailItem}>
              <span style={detailsStyles.label}>TRACK</span>
              <div style={detailsStyles.valueRow}>
                <FiBriefcase size={16} color="#fbbf24" />
                <span style={detailsStyles.valueText}>{applicant.track || "N/A"}</span>
              </div>
            </div>

            <div style={detailsStyles.detailItem}>
              <span style={detailsStyles.label}>EXPERIENCE LEVEL</span>
              <div style={detailsStyles.valueRow}>
                <FiAward size={16} color="#38bdf8" />
                <span style={detailsStyles.valueText}>{(applicant as any).experienceLevel || "N/A"}</span>
              </div>
            </div>

            <div style={detailsStyles.detailItem}>
              <span style={detailsStyles.label}>APPLICATION DATETIME</span>
              <div style={detailsStyles.valueRow}>
                <FiCalendar size={16} color="#818cf8" />
                <span style={detailsStyles.valueText}>
                  {applicant.applicationDate
                    ? new Date(applicant.applicationDate).toLocaleString()
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>

          {((applicant as any).portfolioUrl || (applicant as any).githubUrl || (applicant as any).linkedInUrl) && (
            <>
              <div style={detailsStyles.divider} />
              <div style={detailsStyles.sectionBlock}>
                <span style={detailsStyles.label}>LINKS & PORTFOLIO</span>
                <div style={detailsStyles.linksRow}>
                  {(applicant as any).portfolioUrl && (
                    <a href={(applicant as any).portfolioUrl} target="_blank" rel="noreferrer" style={detailsStyles.linkBadge}>
                      <FiLink size={14} /> Portfolio
                    </a>
                  )}
                  {(applicant as any).githubUrl && (
                    <a href={(applicant as any).githubUrl} target="_blank" rel="noreferrer" style={detailsStyles.linkBadge}>
                      <FiLink size={14} /> GitHub
                    </a>
                  )}
                  {(applicant as any).linkedInUrl && (
                    <a href={(applicant as any).linkedInUrl} target="_blank" rel="noreferrer" style={detailsStyles.linkBadge}>
                      <FiLink size={14} /> LinkedIn
                    </a>
                  )}
                </div>
              </div>
            </>
          )}

          {(applicant as any).skills && (applicant as any).skills.length > 0 && (
            <>
              <div style={detailsStyles.divider} />
              <div style={detailsStyles.sectionBlock}>
                <span style={detailsStyles.label}>SKILLS</span>
                <div style={detailsStyles.skillsRow}>
                  {(applicant as any).skills.map((skill: any, index: number) => (
                    <span key={index} style={detailsStyles.skillTag}>{skill}</span>
                  ))}
                </div>
              </div>
            </>
          )}

          {(applicant as any).motivation && (
            <>
              <div style={detailsStyles.divider} />
              <div style={detailsStyles.sectionBlock}>
                <span style={detailsStyles.label}>MOTIVATION</span>
                <p style={detailsStyles.blockText}>{(applicant as any).motivation}</p>
              </div>
            </>
          )}

          {(applicant as any).notes && (
            <>
              <div style={detailsStyles.divider} />
              <div style={detailsStyles.sectionBlock}>
                <span style={detailsStyles.label}>INTERNAL NOTES</span>
                <p style={detailsStyles.blockText}>{(applicant as any).notes}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const detailsStyles = {
  container: { minHeight: "100vh", backgroundColor: "#020617", padding: "20px 16px", color: "#f8fafc", boxSizing: "border-box" as const },
  contentWrapper: { maxWidth: "900px", margin: "0 auto" },
  backLink: { display: "inline-flex", alignItems: "center", gap: "8px", color: "#94a3b8", textDecoration: "none", fontSize: "14px", fontWeight: 500, marginBottom: "20px" },
  card: { backgroundColor: "rgba(15, 23, 42, 0.7)", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "20px", padding: "24px 20px", backdropFilter: "blur(12px)", boxSizing: "border-box" as const },
  headerSection: { display: "flex", flexWrap: "wrap" as const, justifyContent: "space-between", alignItems: "flex-start", gap: "20px" },
  title: { fontSize: "clamp(22px, 5vw, 32px)", fontWeight: 800, color: "#ffffff", margin: "0 0 8px 0", letterSpacing: "-0.02em" },
  contactInfoCol: { display: "flex", flexDirection: "column" as const, gap: "6px" },
  emailRow: { display: "flex", alignItems: "center", gap: "8px", wordBreak: "break-all" as const },
  emailText: { fontSize: "14px", color: "#94a3b8" },
  statusControlBox: { display: "flex", flexDirection: "column" as const, gap: "6px", width: "100%", maxWidth: "240px" },
  label: { fontSize: "11px", fontWeight: 700, color: "#64748b", letterSpacing: "0.05em" },
  selectWrapper: { position: "relative" as const },
  selectField: { width: "100%", borderRadius: "12px", backgroundColor: "rgba(2, 6, 23, 0.6)", border: "1px solid rgba(255, 255, 255, 0.1)", padding: "10px 14px", fontSize: "14px", color: "#ffffff", outline: "none", boxSizing: "border-box" as const },
  successToast: { display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "#34d399", fontWeight: 600 },
  divider: { height: "1px", backgroundColor: "rgba(255, 255, 255, 0.08)", margin: "24px 0" },
  gridDetails: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" },
  detailItem: { display: "flex", flexDirection: "column" as const, gap: "8px" },
  valueRow: { display: "flex", alignItems: "center", gap: "10px", wordBreak: "break-word" as const },
  valueText: { fontSize: "15px", fontWeight: 600, color: "#e2e8f0" },
  sectionBlock: { display: "flex", flexDirection: "column" as const, gap: "10px" },
  linksRow: { display: "flex", flexWrap: "wrap" as const, gap: "10px" },
  linkBadge: { display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "8px", backgroundColor: "rgba(129, 140, 248, 0.1)", border: "1px solid rgba(129, 140, 248, 0.2)", fontSize: "13px", fontWeight: 500, color: "#818cf8", textDecoration: "none" },
  skillsRow: { display: "flex", flexWrap: "wrap" as const, gap: "8px" },
  skillTag: { padding: "4px 10px", borderRadius: "6px", backgroundColor: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(255, 255, 255, 0.08)", fontSize: "12px", color: "#cbd5e1" },
  blockText: { fontSize: "14px", color: "#cbd5e1", lineHeight: "1.6", margin: 0, wordBreak: "break-word" as const },
  stateBox: { minHeight: "60vh", display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "20px", padding: "40px", textAlign: "center" as const, color: "#94a3b8" },
  backButton: { marginTop: "16px", borderRadius: "10px", backgroundColor: "#6366f1", border: "none", padding: "10px 20px", fontSize: "13px", fontWeight: 600, color: "#ffffff", cursor: "pointer" }
};