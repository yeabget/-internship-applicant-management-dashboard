import React from "react";
import { useParams, Link } from "react-router-dom";
import { useApplicantDetails, useUpdateApplicantStatus } from "../hooks/useApplicants";
import { FiArrowLeft, FiMail, FiGlobe, FiBookOpen, FiCalendar } from "react-icons/fi";

export const ApplicantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: applicant, isLoading, isError } = useApplicantDetails(id || "");
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateApplicantStatus();

  if (isLoading) {
    return <div style={styles.stateBox}>Loading candidate details...</div>;
  }

  if (isError || !applicant) {
    return (
      <div style={{ ...styles.stateBox, color: "#fb7185" }}>
        <p>Failed to load applicant details or candidate not found.</p>
        <Link to="/dashboard" style={styles.backLink}>Back to Dashboard</Link>
      </div>
    );
  }

  // Safely parse the correct date field: applicationDate
  const rawDate = applicant.applicationDate || (applicant as any).createdAt || (applicant as any).date;
  const formattedDate = rawDate && !isNaN(new Date(rawDate).getTime())
    ? new Date(rawDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "N/A";

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    if (id) {
      updateStatus(
        { id, status: newStatus },
        {
          onError: (err) => {
            console.error("Failed to update applicant status:", err);
            alert("Could not update applicant status. Please try again.");
          },
        }
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <Link to="/dashboard" style={styles.backButton}>
          <FiArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      <div style={styles.card}>
        <div style={styles.topSection}>
          <div>
            <h1 style={styles.title}>{applicant.fullName}</h1>
            <div style={styles.subtextItem}>
              <FiMail size={14} color="#94a3b8" />
              <span>{applicant.email}</span>
            </div>
          </div>

          <div style={styles.statusBox}>
            <label style={styles.label}>
              {isUpdating ? "UPDATING..." : "UPDATE STATUS"}
            </label>
            <select
              value={applicant.status}
              onChange={handleStatusChange}
              disabled={isUpdating}
              style={{
                ...styles.selectField,
                opacity: isUpdating ? 0.6 : 1,
                cursor: isUpdating ? "not-allowed" : "pointer",
              }}
            >
              <option value="pending" style={{ backgroundColor: "#0f172a" }}>Pending</option>
              <option value="shortlisted" style={{ backgroundColor: "#0f172a" }}>Shortlisted</option>
              <option value="accepted" style={{ backgroundColor: "#0f172a" }}>Accepted</option>
              <option value="rejected" style={{ backgroundColor: "#0f172a" }}>Rejected</option>
            </select>
          </div>
        </div>

        <hr style={styles.divider} />

        <div style={styles.gridSection}>
          <div style={styles.infoBlock}>
            <span style={styles.label}>UNIVERSITY INSTITUTION</span>
            <div style={styles.valueText}>
              <FiBookOpen size={15} color="#818cf8" />
              <span>{(applicant as any).university || "N/A"}</span>
            </div>
          </div>

          <div style={styles.infoBlock}>
            <span style={styles.label}>APPLICATION DATETIME</span>
            <div style={styles.valueText}>
              <FiCalendar size={15} color="#818cf8" />
              <span>{formattedDate}</span>
            </div>
          </div>

          <div style={styles.infoBlock}>
            <span style={styles.label}>COUNTRY</span>
            <div style={styles.valueText}>
              <FiGlobe size={15} color="#818cf8" />
              <span>{applicant.country || "N/A"}</span>
            </div>
          </div>

          <div style={styles.infoBlock}>
            <span style={styles.label}>TRACK</span>
            <div style={styles.valueText}>
              <span style={styles.trackBadge}>{applicant.track || "N/A"}</span>
            </div>
          </div>
        </div>

        {applicant.skills && applicant.skills.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <span style={styles.label}>CORE COMPETENCIES</span>
            <div style={styles.skillsRow}>
              {applicant.skills.map((skill: string, index: number) => (
                <span key={index} style={styles.skillBadge}>{skill}</span>
              ))}
            </div>
          </div>
        )}

        {applicant.coverLetter && (
          <div style={{ marginTop: "24px" }}>
            <span style={styles.label}>CANDIDATE COVER LETTER</span>
            <div style={styles.coverLetterBox}>
              {applicant.coverLetter}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight: "100vh", backgroundColor: "#020617", padding: "40px 24px", color: "#f8fafc" },
  headerRow: { maxWidth: "900px", margin: "0 auto 20px auto" },
  backButton: { display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: 500, color: "#94a3b8", textDecoration: "none" },
  card: { maxWidth: "900px", margin: "0 auto", backgroundColor: "rgba(15, 23, 42, 0.6)", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "24px", padding: "36px", backdropFilter: "blur(12px)" },
  topSection: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap" as const, gap: "20px" },
  title: { fontSize: "28px", fontWeight: 800, color: "#ffffff", marginBottom: "8px", letterSpacing: "-0.02em" },
  subtextItem: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#94a3b8" },
  statusBox: { display: "flex", flexDirection: "column" as const, gap: "6px" },
  label: { fontSize: "11px", fontWeight: 700, color: "#64748b", letterSpacing: "0.05em", textTransform: "uppercase" as const },
  selectField: { borderRadius: "12px", backgroundColor: "rgba(15, 23, 42, 0.8)", border: "1px solid rgba(255, 255, 255, 0.12)", padding: "10px 16px", fontSize: "14px", color: "#ffffff", outline: "none" },
  divider: { border: "none", height: "1px", backgroundColor: "rgba(255, 255, 255, 0.08)", margin: "28px 0" },
  gridSection: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px" },
  infoBlock: { display: "flex", flexDirection: "column" as const, gap: "8px" },
  valueText: { display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#e2e8f0" },
  trackBadge: { display: "inline-flex", padding: "4px 10px", borderRadius: "8px", fontSize: "12px", fontWeight: 600, backgroundColor: "rgba(99, 102, 241, 0.15)", color: "#818cf8" },
  skillsRow: { display: "flex", flexWrap: "wrap" as const, gap: "8px", marginTop: "8px" },
  skillBadge: { display: "inline-flex", padding: "6px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: 500, backgroundColor: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(255, 255, 255, 0.08)", color: "#cbd5e1" },
  coverLetterBox: { marginTop: "8px", padding: "16px", borderRadius: "12px", backgroundColor: "rgba(2, 6, 23, 0.4)", border: "1px solid rgba(255, 255, 255, 0.04)", fontSize: "14px", color: "#94a3b8", lineHeight: "1.6" },
  stateBox: { minHeight: "60vh", display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center", backgroundColor: "#020617", color: "#94a3b8", fontSize: "15px", gap: "12px" },
  backLink: { color: "#818cf8", textDecoration: "none", fontWeight: 600 }
};