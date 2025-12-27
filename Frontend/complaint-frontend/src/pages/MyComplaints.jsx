import React, { useState } from "react";
import { Link } from "react-router-dom";

function MyComplaints() {
  const [complaints, setComplaints] = useState([
    { 
      id: 1, 
      title: "Water Issue", 
      status: "In Progress", 
      category: "Infrastructure",
      priority: "High",
      date: "2024-01-15",
      description: "No water supply in Block A for 2 days",
      lastUpdated: "2024-01-16",
      assignedTo: "Maintenance Team"
    },
    { 
      id: 2, 
      title: "Internet Down", 
      status: "Resolved", 
      category: "Network",
      priority: "High",
      date: "2024-01-14",
      description: "WiFi not working in entire building",
      lastUpdated: "2024-01-15",
      resolvedDate: "2024-01-15",
      feedback: "Excellent service, issue resolved within 24 hours"
    },
    { 
      id: 3, 
      title: "Garbage Collection", 
      status: "Raised", 
      category: "Sanitation",
      priority: "Medium",
      date: "2024-01-16",
      description: "Garbage not collected for 3 days",
      lastUpdated: "2024-01-16",
      assignedTo: "Sanitation Department"
    },
    { 
      id: 4, 
      title: "Broken Elevator", 
      status: "Resolved", 
      category: "Maintenance",
      priority: "Urgent",
      date: "2024-01-12",
      description: "Elevator stuck between floors",
      lastUpdated: "2024-01-13",
      resolvedDate: "2024-01-13",
      feedback: "Quick response, fixed within 2 hours"
    },
    { 
      id: 5, 
      title: "Parking Issue", 
      status: "In Progress", 
      category: "Administration",
      priority: "Medium",
      date: "2024-01-15",
      description: "Unauthorized vehicles in reserved parking",
      lastUpdated: "2024-01-15",
      assignedTo: "Security Team"
    }
  ]);

  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [expandedComplaint, setExpandedComplaint] = useState(null);

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    padding: "20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif",
    maxWidth: "1200px",
    margin: "0 auto"
  };

  const headerStyle = {
    marginBottom: "32px"
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 8px 0"
  };

  const subtitleStyle = {
    color: "#6b7280",
    margin: "0 0 16px 0"
  };

  const statsContainerStyle = {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
    marginBottom: "32px"
  };

  const statCardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "20px",
    flex: "1",
    minWidth: "150px",
    textAlign: "center"
  };

  const statValueStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 4px 0"
  };

  const statLabelStyle = {
    fontSize: "14px",
    color: "#6b7280",
    margin: "0"
  };

  const filterContainerStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "24px",
    marginBottom: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  };

  const filterButtonContainerStyle = {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap"
  };

  const getFilterButtonStyle = (isActive) => ({
    padding: "8px 16px",
    borderRadius: "8px",
    border: "none",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    backgroundColor: isActive ? "#3b82f6" : "#f3f4f6",
    color: isActive ? "white" : "#374151",
    transition: "all 0.2s"
  });

  const selectStyle = {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    backgroundColor: "white",
    color: "#374151",
    width: "200px"
  };

  const complaintCardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "24px",
    marginBottom: "16px",
    cursor: "pointer",
    transition: "all 0.2s"
  };

  const getStatusBadgeStyle = (status) => {
    const colors = {
      "Raised": { bg: "#dbeafe", text: "#1d4ed8" },
      "In Progress": { bg: "#fef3c7", text: "#d97706" },
      "Resolved": { bg: "#d1fae5", text: "#059669" }
    };
    return {
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: "600",
      backgroundColor: colors[status]?.bg || "#f3f4f6",
      color: colors[status]?.text || "#6b7280",
      marginRight: "12px"
    };
  };

  const getPriorityBadgeStyle = (priority) => {
    const colors = {
      "Low": { bg: "#d1fae5", text: "#059669" },
      "Medium": { bg: "#fef3c7", text: "#d97706" },
      "High": { bg: "#fee2e2", text: "#dc2626" },
      "Urgent": { bg: "#fecaca", text: "#b91c1c" }
    };
    return {
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: "600",
      backgroundColor: colors[priority]?.bg || "#f3f4f6",
      color: colors[status]?.text || "#6b7280"
    };
  };

  const detailsStyle = {
    backgroundColor: "#f8fafc",
    borderRadius: "8px",
    padding: "20px",
    marginTop: "20px",
    border: "1px solid #e2e8f0"
  };

  const detailsItemStyle = {
    display: "flex",
    marginBottom: "12px",
    alignItems: "flex-start"
  };

  const detailsLabelStyle = {
    width: "120px",
    fontWeight: "600",
    color: "#64748b",
    fontSize: "14px"
  };

  const detailsValueStyle = {
    flex: "1",
    color: "#1e293b",
    fontSize: "14px"
  };

  const actionButtonContainerStyle = {
    display: "flex",
    gap: "12px",
    marginTop: "20px",
    flexWrap: "wrap"
  };

  const getActionButtonStyle = (color) => ({
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    backgroundColor: color + "10",
    color: color,
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.2s"
  });

  const emptyStateStyle = {
    textAlign: "center",
    padding: "60px 20px"
  };

  const emptyStateIconStyle = {
    fontSize: "64px",
    color: "#d1d5db",
    marginBottom: "16px"
  };

  const emptyStateTextStyle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "8px"
  };

  const emptyStateSubtextStyle = {
    color: "#6b7280",
    marginBottom: "24px"
  };

  const getComplaintStats = () => {
    const total = complaints.length;
    const raised = complaints.filter(c => c.status === "Raised").length;
    const inProgress = complaints.filter(c => c.status === "In Progress").length;
    const resolved = complaints.filter(c => c.status === "Resolved").length;
    
    return { total, raised, inProgress, resolved };
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setExpandedComplaint(null);
  };

  const toggleExpand = (id) => {
    if (expandedComplaint === id) {
      setExpandedComplaint(null);
    } else {
      setExpandedComplaint(id);
    }
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    const sorted = [...complaints];
    if (e.target.value === "date") {
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (e.target.value === "priority") {
      const priorityOrder = { "Urgent": 0, "High": 1, "Medium": 2, "Low": 3 };
      sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (e.target.value === "status") {
      const statusOrder = { "Raised": 0, "In Progress": 1, "Resolved": 2 };
      sorted.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
    }
    setComplaints(sorted);
  };

  const filteredComplaints = complaints.filter(complaint => {
    if (filter === "all") return true;
    return complaint.status === filter;
  });

  const stats = getComplaintStats();

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>My Complaints</h1>
        <p style={subtitleStyle}>Track and manage all your submitted complaints</p>
      </div>

      {/* Stats Cards */}
      <div style={statsContainerStyle}>
        <div style={statCardStyle}>
          <h3 style={statValueStyle}>{stats.total}</h3>
          <p style={statLabelStyle}>Total Complaints</p>
        </div>
        <div style={{ ...statCardStyle, borderLeft: "4px solid #3b82f6" }}>
          <h3 style={{ ...statValueStyle, color: "#2563eb" }}>{stats.raised}</h3>
          <p style={statLabelStyle}>Raised</p>
        </div>
        <div style={{ ...statCardStyle, borderLeft: "4px solid #f59e0b" }}>
          <h3 style={{ ...statValueStyle, color: "#d97706" }}>{stats.inProgress}</h3>
          <p style={statLabelStyle}>In Progress</p>
        </div>
        <div style={{ ...statCardStyle, borderLeft: "4px solid #10b981" }}>
          <h3 style={{ ...statValueStyle, color: "#059669" }}>{stats.resolved}</h3>
          <p style={statLabelStyle}>Resolved</p>
        </div>
      </div>

      {/* Filters and Sorting */}
      <div style={filterContainerStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <label style={{ fontSize: "14px", fontWeight: "600", color: "#374151", marginRight: "12px" }}>
              Sort by:
            </label>
            <select value={sortBy} onChange={handleSortChange} style={selectStyle}>
              <option value="date">Date (Newest First)</option>
              <option value="priority">Priority</option>
              <option value="status">Status</option>
            </select>
          </div>
          
          <div>
            <label style={{ fontSize: "14px", fontWeight: "600", color: "#374151", marginRight: "12px" }}>
              Filter by status:
            </label>
            <div style={filterButtonContainerStyle}>
              <button
                style={getFilterButtonStyle(filter === "all")}
                onClick={() => handleFilterChange("all")}
              >
                All
              </button>
              <button
                style={getFilterButtonStyle(filter === "Raised")}
                onClick={() => handleFilterChange("Raised")}
              >
                Raised
              </button>
              <button
                style={getFilterButtonStyle(filter === "In Progress")}
                onClick={() => handleFilterChange("In Progress")}
              >
                In Progress
              </button>
              <button
                style={getFilterButtonStyle(filter === "Resolved")}
                onClick={() => handleFilterChange("Resolved")}
              >
                Resolved
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Complaints List */}
      {filteredComplaints.length === 0 ? (
        <div style={emptyStateStyle}>
          <div style={emptyStateIconStyle}>📭</div>
          <h3 style={emptyStateTextStyle}>No complaints found</h3>
          <p style={emptyStateSubtextStyle}>
            {filter === "all" 
              ? "You haven't submitted any complaints yet." 
              : `You don't have any ${filter.toLowerCase()} complaints.`}
          </p>
          <Link 
            to="/" 
            style={getActionButtonStyle("#3b82f6")}
          >
            ➕ Raise New Complaint
          </Link>
        </div>
      ) : (
        <div>
          {filteredComplaints.map((complaint) => (
            <div 
              key={complaint.id} 
              style={{
                ...complaintCardStyle,
                backgroundColor: expandedComplaint === complaint.id ? "#f8fafc" : "white"
              }}
              onClick={() => toggleExpand(complaint.id)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
                <div style={{ flex: "1" }}>
                  <div style={{ display: "flex", alignItems: "center", marginBottom: "8px", flexWrap: "wrap" }}>
                    <span style={getStatusBadgeStyle(complaint.status)}>
                      {complaint.status}
                    </span>
                    <span style={getPriorityBadgeStyle(complaint.priority)}>
                      {complaint.priority} Priority
                    </span>
                    <span style={{ fontSize: "14px", color: "#6b7280" }}>
                      #{complaint.id}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 8px 0" }}>
                    {complaint.title}
                  </h3>
                  <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 12px 0" }}>
                    {complaint.description}
                  </p>
                  <div style={{ fontSize: "12px", color: "#9ca3af" }}>
                    <span style={{ marginRight: "16px" }}>
                      📅 Submitted: {complaint.date}
                    </span>
                    <span>
                      🏷️ Category: {complaint.category}
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: "14px", color: "#6b7280", textAlign: "right" }}>
                  <div>🔄 Last updated: {complaint.lastUpdated}</div>
                  {complaint.resolvedDate && (
                    <div>✅ Resolved: {complaint.resolvedDate}</div>
                  )}
                </div>
              </div>

              {/* Expanded Details */}
              {expandedComplaint === complaint.id && (
                <div style={detailsStyle}>
                  <div style={detailsItemStyle}>
                    <div style={detailsLabelStyle}>Description:</div>
                    <div style={detailsValueStyle}>{complaint.description}</div>
                  </div>
                  <div style={detailsItemStyle}>
                    <div style={detailsLabelStyle}>Category:</div>
                    <div style={detailsValueStyle}>{complaint.category}</div>
                  </div>
                  <div style={detailsItemStyle}>
                    <div style={detailsLabelStyle}>Priority:</div>
                    <div style={detailsValueStyle}>
                      <span style={getPriorityBadgeStyle(complaint.priority)}>
                        {complaint.priority}
                      </span>
                    </div>
                  </div>
                  <div style={detailsItemStyle}>
                    <div style={detailsLabelStyle}>Submission Date:</div>
                    <div style={detailsValueStyle}>{complaint.date}</div>
                  </div>
                  <div style={detailsItemStyle}>
                    <div style={detailsLabelStyle}>Last Updated:</div>
                    <div style={detailsValueStyle}>{complaint.lastUpdated}</div>
                  </div>
                  {complaint.assignedTo && (
                    <div style={detailsItemStyle}>
                      <div style={detailsLabelStyle}>Assigned To:</div>
                      <div style={detailsValueStyle}>👤 {complaint.assignedTo}</div>
                    </div>
                  )}
                  {complaint.feedback && (
                    <div style={detailsItemStyle}>
                      <div style={detailsLabelStyle}>Your Feedback:</div>
                      <div style={detailsValueStyle}>
                        <div style={{ 
                          backgroundColor: "#d1fae5", 
                          padding: "12px", 
                          borderRadius: "6px",
                          borderLeft: "4px solid #10b981"
                        }}>
                          "{complaint.feedback}"
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div style={actionButtonContainerStyle}>
                    <Link 
                      to={`/timeline/${complaint.id}`}
                      style={getActionButtonStyle("#3b82f6")}
                      onClick={(e) => e.stopPropagation()}
                    >
                      📊 View Timeline
                    </Link>
                    {complaint.status === "Resolved" && (
                      <button
                        style={getActionButtonStyle("#10b981")}
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`Downloading complaint #${complaint.id} details...`);
                        }}
                      >
                        📥 Download Report
                      </button>
                    )}
                    {complaint.status !== "Resolved" && (
                      <button
                        style={getActionButtonStyle("#f59e0b")}
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`Sending reminder for complaint #${complaint.id}...`);
                        }}
                      >
                        🔔 Send Reminder
                      </button>
                    )}
                    <button
                      style={getActionButtonStyle("#ef4444")}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm("Are you sure you want to delete this complaint?")) {
                          setComplaints(complaints.filter(c => c.id !== complaint.id));
                          setExpandedComplaint(null);
                        }
                      }}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Summary */}
      <div style={{ fontSize: "14px", color: "#6b7280", marginTop: "24px", textAlign: "center" }}>
        Showing {filteredComplaints.length} of {complaints.length} complaints
        {filter !== "all" && ` (filtered by: ${filter})`}
      </div>

      {/* Quick Actions */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        padding: "24px",
        marginTop: "32px",
        display: "flex",
        justifyContent: "center",
        gap: "16px",
        flexWrap: "wrap"
      }}>
        <Link 
          to="/"
          style={{
            padding: "12px 24px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            backgroundColor: "#3b82f6",
            color: "white",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.2s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#2563eb"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#3b82f6"}
        >
          ➕ Raise New Complaint
        </Link>
        <button
          style={{
            padding: "12px 24px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            backgroundColor: "white",
            color: "#374151",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.2s"
          }}
          onClick={() => alert("Export feature would generate a PDF report of all complaints")}
        >
          📊 Export All Complaints
        </button>
      </div>
    </div>
  );
}

export default MyComplaints;