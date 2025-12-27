import React, { useState } from "react";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([
    { id: 1, title: "Water Issue", status: "Raised", category: "Infrastructure", priority: "High", date: "2024-01-15", user: "John Doe", description: "No water supply in Block A for 2 days" },
    { id: 2, title: "Internet Down", status: "In Progress", category: "Network", priority: "High", date: "2024-01-16", user: "Jane Smith", description: "WiFi not working in entire building" },
    { id: 3, title: "Broken Elevator", status: "Resolved", category: "Maintenance", priority: "Medium", date: "2024-01-14", user: "Robert Johnson", description: "Elevator stuck between 3rd and 4th floor" },
    { id: 4, title: "Garbage Collection", status: "Raised", category: "Sanitation", priority: "Low", date: "2024-01-16", user: "Sarah Wilson", description: "Garbage not collected for 3 days" },
    { id: 5, title: "Parking Issue", status: "In Progress", category: "Administration", priority: "Medium", date: "2024-01-15", user: "Mike Brown", description: "Unauthorized vehicles in reserved parking" },
  ]);

  const [stats, setStats] = useState({
    total: 5,
    raised: 2,
    inProgress: 2,
    resolved: 1
  });

  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    padding: "20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif"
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
    margin: "0"
  };

  const statsContainerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
    marginBottom: "32px"
  };

  const statCardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "24px",
    borderLeft: "4px solid #3b82f6"
  };

  const statTitleStyle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#6b7280",
    margin: "0 0 8px 0"
  };

  const statValueStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0"
  };

  const filterContainerStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "24px",
    marginBottom: "24px"
  };

  const searchInputStyle = {
    width: "100%",
    padding: "10px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "16px"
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

  const tableContainerStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    overflow: "hidden",
    marginBottom: "20px"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "800px"
  };

  const thStyle = {
    backgroundColor: "#f9fafb",
    padding: "16px 24px",
    textAlign: "left",
    fontSize: "12px",
    fontWeight: "600",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    borderBottom: "1px solid #e5e7eb"
  };

  const tdStyle = {
    padding: "20px 24px",
    fontSize: "14px",
    color: "#1f2937",
    borderBottom: "1px solid #e5e7eb"
  };

  const trHoverStyle = {
    backgroundColor: "#f9fafb",
    transition: "background-color 0.2s"
  };

  const getPriorityBadgeStyle = (priority) => {
    const colors = {
      High: { bg: "#fee2e2", text: "#dc2626" },
      Medium: { bg: "#fef3c7", text: "#d97706" },
      Low: { bg: "#d1fae5", text: "#059669" }
    };
    return {
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: "600",
      backgroundColor: colors[priority]?.bg || "#f3f4f6",
      color: colors[priority]?.text || "#6b7280"
    };
  };

  const getStatusBadgeStyle = (status) => {
    const colors = {
      Raised: { bg: "#dbeafe", text: "#1d4ed8" },
      "In Progress": { bg: "#fef3c7", text: "#d97706" },
      Resolved: { bg: "#d1fae5", text: "#059669" }
    };
    return {
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: "600",
      backgroundColor: colors[status]?.bg || "#f3f4f6",
      color: colors[status]?.text || "#6b7280"
    };
  };

  const actionButtonStyle = (color) => ({
    padding: "6px 12px",
    borderRadius: "6px",
    border: "none",
    fontSize: "12px",
    fontWeight: "500",
    cursor: "pointer",
    backgroundColor: color + "10",
    color: color,
    marginRight: "8px",
    transition: "all 0.2s"
  });

  const handleStatusChange = (id, newStatus) => {
    setComplaints(complaints.map(complaint => 
      complaint.id === id ? { ...complaint, status: newStatus } : complaint
    ));
    
    // Update stats
    const updatedStats = { ...stats };
    complaints.forEach(c => {
      if (c.id === id) {
        if (c.status === "Raised") updatedStats.raised--;
        if (c.status === "In Progress") updatedStats.inProgress--;
        if (c.status === "Resolved") updatedStats.resolved--;
      }
    });
    
    if (newStatus === "Raised") updatedStats.raised++;
    if (newStatus === "In Progress") updatedStats.inProgress++;
    if (newStatus === "Resolved") updatedStats.resolved++;
    
    setStats(updatedStats);
  };

  const deleteComplaint = (id) => {
    setComplaints(complaints.filter(complaint => complaint.id !== id));
    setStats(prev => ({ ...prev, total: prev.total - 1 }));
  };

  const filteredComplaints = complaints.filter(complaint => {
    const matchesFilter = selectedFilter === "all" || complaint.status === selectedFilter;
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>Admin Dashboard</h1>
        <p style={subtitleStyle}>Manage and monitor all complaints</p>
      </div>

      {/* Stats Cards */}
      <div style={statsContainerStyle}>
        <div style={{ ...statCardStyle, borderLeftColor: "#3b82f6" }}>
          <h3 style={statTitleStyle}>Total Complaints</h3>
          <p style={statValueStyle}>{stats.total}</p>
        </div>
        <div style={{ ...statCardStyle, borderLeftColor: "#3b82f6" }}>
          <h3 style={statTitleStyle}>Raised</h3>
          <p style={{ ...statValueStyle, color: "#2563eb" }}>{stats.raised}</p>
        </div>
        <div style={{ ...statCardStyle, borderLeftColor: "#f59e0b" }}>
          <h3 style={statTitleStyle}>In Progress</h3>
          <p style={{ ...statValueStyle, color: "#d97706" }}>{stats.inProgress}</p>
        </div>
        <div style={{ ...statCardStyle, borderLeftColor: "#10b981" }}>
          <h3 style={statTitleStyle}>Resolved</h3>
          <p style={{ ...statValueStyle, color: "#059669" }}>{stats.resolved}</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={filterContainerStyle}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <input
            type="text"
            placeholder="Search complaints..."
            style={searchInputStyle}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div style={filterButtonContainerStyle}>
            <button
              style={getFilterButtonStyle(selectedFilter === "all")}
              onClick={() => setSelectedFilter("all")}
            >
              All
            </button>
            <button
              style={getFilterButtonStyle(selectedFilter === "Raised")}
              onClick={() => setSelectedFilter("Raised")}
            >
              Raised
            </button>
            <button
              style={getFilterButtonStyle(selectedFilter === "In Progress")}
              onClick={() => setSelectedFilter("In Progress")}
            >
              In Progress
            </button>
            <button
              style={getFilterButtonStyle(selectedFilter === "Resolved")}
              onClick={() => setSelectedFilter("Resolved")}
            >
              Resolved
            </button>
          </div>
        </div>
      </div>

      {/* Complaints Table */}
      <div style={tableContainerStyle}>
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>User</th>
                <th style={thStyle}>Category</th>
                <th style={thStyle}>Priority</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredComplaints.map((complaint) => (
                <tr key={complaint.id} style={{ ...tdStyle, ...trHoverStyle }}>
                  <td style={tdStyle}>#{complaint.id}</td>
                  <td style={tdStyle}>
                    <div>
                      <div style={{ fontWeight: "600", color: "#1f2937", marginBottom: "4px" }}>
                        {complaint.title}
                      </div>
                      <div style={{ fontSize: "13px", color: "#6b7280" }}>
                        {complaint.description}
                      </div>
                    </div>
                  </td>
                  <td style={tdStyle}>{complaint.user}</td>
                  <td style={tdStyle}>{complaint.category}</td>
                  <td style={tdStyle}>
                    <span style={getPriorityBadgeStyle(complaint.priority)}>
                      {complaint.priority}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <span style={getStatusBadgeStyle(complaint.status)}>
                      {complaint.status}
                    </span>
                  </td>
                  <td style={tdStyle}>{complaint.date}</td>
                  <td style={tdStyle}>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {complaint.status !== "Resolved" && (
                        <>
                          {complaint.status !== "In Progress" && (
                            <button
                              onClick={() => handleStatusChange(complaint.id, "In Progress")}
                              style={actionButtonStyle("#d97706")}
                            >
                              Start Progress
                            </button>
                          )}
                          <button
                            onClick={() => handleStatusChange(complaint.id, "Resolved")}
                            style={actionButtonStyle("#059669")}
                          >
                            Resolve
                          </button>
                        </>
                      )}
                      {complaint.status === "Resolved" && (
                        <button
                          onClick={() => handleStatusChange(complaint.id, "Raised")}
                          style={actionButtonStyle("#2563eb")}
                        >
                          Reopen
                        </button>
                      )}
                      <button
                        onClick={() => deleteComplaint(complaint.id)}
                        style={actionButtonStyle("#dc2626")}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredComplaints.length === 0 && (
          <div style={{ textAlign: "center", padding: "48px 24px" }}>
            <div style={{ fontSize: "48px", color: "#d1d5db", marginBottom: "16px" }}>📭</div>
            <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", marginBottom: "8px" }}>
              No complaints found
            </h3>
            <p style={{ color: "#6b7280" }}>Try changing your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Summary */}
      <div style={{ fontSize: "14px", color: "#6b7280", marginTop: "16px" }}>
        Showing {filteredComplaints.length} of {complaints.length} complaints
      </div>
    </div>
  );
}

export default AdminDashboard;