import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

function ComplaintTimeline() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [complaint, setComplaint] = useState({
    id: parseInt(id),
    title: "Water Issue",
    category: "Infrastructure",
    priority: "High",
    status: "In Progress",
    date: "2024-01-15",
    description: "No water supply in Block A for 2 days. The issue started on Monday morning and has affected all residents in the building.",
    location: "Block A, Building 5",
    user: "John Doe",
    contact: "john@example.com",
    assignedTo: "Maintenance Team",
    estimatedResolution: "2024-01-18"
  });

  const [timeline, setTimeline] = useState([
    { 
      id: 1, 
      step: "Complaint Raised", 
      status: "completed",
      description: "Complaint submitted by user",
      date: "2024-01-15",
      time: "10:30 AM",
      user: "John Doe",
      icon: "📝",
      details: "Initial complaint registered in the system"
    },
    { 
      id: 2, 
      step: "Acknowledged", 
      status: "completed",
      description: "Complaint acknowledged by admin",
      date: "2024-01-15",
      time: "11:15 AM",
      user: "Admin Team",
      icon: "✅",
      details: "Complaint assigned to Maintenance Team for investigation"
    },
    { 
      id: 3, 
      step: "Investigation", 
      status: "completed",
      description: "Initial investigation completed",
      date: "2024-01-15",
      time: "2:45 PM",
      user: "Maintenance Team",
      icon: "🔍",
      details: "Identified issue with main water pipeline. Required parts ordered."
    },
    { 
      id: 4, 
      step: "Parts Ordered", 
      status: "completed",
      description: "Required parts have been ordered",
      date: "2024-01-16",
      time: "9:30 AM",
      user: "Procurement Team",
      icon: "📦",
      details: "Special valve ordered. Expected delivery in 2 days."
    },
    { 
      id: 5, 
      step: "In Progress", 
      status: "current",
      description: "Repair work in progress",
      date: "2024-01-16",
      time: "1:00 PM",
      user: "Maintenance Team",
      icon: "🔧",
      details: "Preparation work started. Awaiting parts delivery for completion."
    },
    { 
      id: 6, 
      step: "Quality Check", 
      status: "upcoming",
      description: "Quality inspection required",
      date: "2024-01-17",
      time: "TBD",
      user: "Quality Team",
      icon: "🔬",
      details: "To be scheduled after repair completion"
    },
    { 
      id: 7, 
      step: "Resolved", 
      status: "upcoming",
      description: "Complaint resolved",
      date: "2024-01-18",
      time: "TBD",
      user: "System",
      icon: "🏁",
      details: "Expected completion date"
    }
  ]);

  const [notes, setNotes] = useState([
    { id: 1, text: "Emergency water supply arranged for residents", user: "Admin", date: "2024-01-15", time: "12:00 PM" },
    { id: 2, text: "Water tanker dispatched to location", user: "Maintenance", date: "2024-01-15", time: "1:30 PM" },
    { id: 3, text: "Residents informed about temporary arrangements", user: "Admin", date: "2024-01-15", time: "3:00 PM" },
  ]);

  const [newNote, setNewNote] = useState("");

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    padding: "20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif"
  };

  const headerContainerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "32px",
    flexWrap: "wrap",
    gap: "16px"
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

  const backButtonStyle = {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    backgroundColor: "white",
    color: "#374151",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
    transition: "all 0.2s"
  };

  const infoCardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "24px",
    marginBottom: "24px"
  };

  const cardTitleStyle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 20px 0",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  };

  const gridContainerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "24px"
  };

  const infoItemStyle = {
    marginBottom: "16px"
  };

  const infoLabelStyle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#6b7280",
    marginBottom: "4px"
  };

  const infoValueStyle = {
    fontSize: "16px",
    color: "#1f2937"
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
      color: colors[status]?.text || "#6b7280"
    };
  };

  const getPriorityBadgeStyle = (priority) => {
    const colors = {
      "Low": { bg: "#d1fae5", text: "#059669" },
      "Medium": { bg: "#fef3c7", text: "#d97706" },
      "High": { bg: "#fee2e2", text: "#dc2626" }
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

  const timelineContainerStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "24px",
    marginBottom: "24px"
  };

  const timelineStepStyle = {
    display: "flex",
    position: "relative",
    padding: "20px 0",
    marginLeft: "24px"
  };

  const getTimelineIconStyle = (status) => {
    const baseStyle = {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "16px",
      position: "absolute",
      left: "-48px",
      zIndex: 2
    };

    switch(status) {
      case "completed":
        return { ...baseStyle, backgroundColor: "#10b981", color: "white" };
      case "current":
        return { ...baseStyle, backgroundColor: "#3b82f6", color: "white" };
      case "upcoming":
        return { ...baseStyle, backgroundColor: "#e5e7eb", color: "#6b7280" };
      default:
        return baseStyle;
    }
  };

  const getTimelineLineStyle = (status) => {
    if (status === "completed") {
      return { backgroundColor: "#10b981", width: "2px" };
    } else if (status === "current") {
      return { backgroundColor: "#3b82f6", width: "2px" };
    }
    return { backgroundColor: "#e5e7eb", width: "2px" };
  };

  const timelineContentStyle = {
    flex: "1",
    paddingLeft: "16px"
  };

  const timelineStepHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "8px",
    flexWrap: "wrap",
    gap: "8px"
  };

  const timelineStepTitleStyle = {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0"
  };

  const timelineDateStyle = {
    fontSize: "14px",
    color: "#6b7280"
  };

  const timelineDescriptionStyle = {
    fontSize: "14px",
    color: "#4b5563",
    margin: "0 0 8px 0"
  };

  const timelineDetailsStyle = {
    fontSize: "13px",
    color: "#6b7280",
    backgroundColor: "#f9fafb",
    padding: "12px",
    borderRadius: "6px",
    marginTop: "8px"
  };

  const userInfoStyle = {
    fontSize: "13px",
    color: "#6b7280",
    display: "flex",
    alignItems: "center",
    gap: "4px"
  };

  const notesContainerStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "24px",
    marginBottom: "24px"
  };

  const noteItemStyle = {
    backgroundColor: "#f8fafc",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "12px",
    borderLeft: "4px solid #3b82f6"
  };

  const noteHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px"
  };

  const noteUserStyle = {
    fontWeight: "600",
    color: "#1f2937",
    fontSize: "14px"
  };

  const noteTimeStyle = {
    fontSize: "12px",
    color: "#6b7280"
  };

  const noteTextStyle = {
    color: "#4b5563",
    fontSize: "14px",
    lineHeight: "1.5"
  };

  const noteInputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "12px",
    minHeight: "80px",
    resize: "vertical"
  };

  const buttonContainerStyle = {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "24px"
  };

  const primaryButtonStyle = {
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#3b82f6",
    color: "white",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
    transition: "all 0.2s"
  };

  const secondaryButtonStyle = {
    padding: "12px 24px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    backgroundColor: "white",
    color: "#374151",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.2s"
  };

  const addNoteButtonStyle = {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#10b981",
    color: "white",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer"
  };

  const actionButtonsContainerStyle = {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    marginTop: "32px",
    flexWrap: "wrap"
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      const newNoteObj = {
        id: notes.length + 1,
        text: newNote,
        user: "You",
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setNotes([...notes, newNoteObj]);
      setNewNote("");
    }
  };

  const handleDownloadReport = () => {
    alert(`Downloading timeline report for complaint #${id}...`);
  };

  const handleShareTimeline = () => {
    alert(`Share link copied to clipboard for complaint #${id}`);
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div style={headerContainerStyle}>
        <div>
          <h1 style={titleStyle}>Complaint Timeline</h1>
          <p style={subtitleStyle}>Track the progress of your complaint in real-time</p>
        </div>
        <button 
          style={backButtonStyle}
          onClick={() => navigate("/my-complaints")}
        >
          ← Back to My Complaints
        </button>
      </div>

      {/* Complaint Information Card */}
      <div style={infoCardStyle}>
        <h3 style={cardTitleStyle}>
          📋 Complaint Details #{complaint.id}
          <span style={getStatusBadgeStyle(complaint.status)}>
            {complaint.status}
          </span>
          <span style={getPriorityBadgeStyle(complaint.priority)}>
            {complaint.priority} Priority
          </span>
        </h3>
        
        <div style={gridContainerStyle}>
          <div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Title</div>
              <div style={infoValueStyle}>{complaint.title}</div>
            </div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Category</div>
              <div style={infoValueStyle}>{complaint.category}</div>
            </div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Submitted By</div>
              <div style={infoValueStyle}>{complaint.user}</div>
            </div>
          </div>
          
          <div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Submission Date</div>
              <div style={infoValueStyle}>{complaint.date}</div>
            </div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Location</div>
              <div style={infoValueStyle}>{complaint.location}</div>
            </div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Assigned To</div>
              <div style={infoValueStyle}>👤 {complaint.assignedTo}</div>
            </div>
          </div>
          
          <div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Estimated Resolution</div>
              <div style={infoValueStyle}>
                <span style={{ 
                  color: complaint.priority === "High" ? "#dc2626" : "#059669",
                  fontWeight: "500"
                }}>
                  📅 {complaint.estimatedResolution}
                </span>
              </div>
            </div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Contact</div>
              <div style={infoValueStyle}>📧 {complaint.contact}</div>
            </div>
            <div style={infoItemStyle}>
              <div style={infoLabelStyle}>Description</div>
              <div style={{ ...infoValueStyle, fontSize: "14px" }}>
                {complaint.description}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div style={timelineContainerStyle}>
        <h3 style={cardTitleStyle}>⏱️ Progress Timeline</h3>
        
        <div style={{ position: "relative" }}>
          {timeline.map((step, index) => (
            <div key={step.id} style={timelineStepStyle}>
              {/* Timeline line */}
              {index < timeline.length - 1 && (
                <div style={{
                  position: "absolute",
                  left: "-26px",
                  top: "40px",
                  bottom: "-20px",
                  ...getTimelineLineStyle(step.status)
                }} />
              )}
              
              {/* Timeline icon */}
              <div style={getTimelineIconStyle(step.status)}>
                {step.icon}
              </div>
              
              {/* Timeline content */}
              <div style={timelineContentStyle}>
                <div style={timelineStepHeaderStyle}>
                  <h4 style={timelineStepTitleStyle}>{step.step}</h4>
                  <div style={timelineDateStyle}>
                    {step.date} • {step.time}
                  </div>
                </div>
                
                <p style={timelineDescriptionStyle}>{step.description}</p>
                
                <div style={userInfoStyle}>
                  👤 {step.user}
                </div>
                
                {step.details && (
                  <div style={timelineDetailsStyle}>
                    📌 {step.details}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline Legend */}
        <div style={{
          display: "flex",
          gap: "24px",
          marginTop: "32px",
          paddingTop: "20px",
          borderTop: "1px solid #e5e7eb",
          flexWrap: "wrap"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#10b981" }} />
            <span style={{ fontSize: "14px", color: "#6b7280" }}>Completed</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#3b82f6" }} />
            <span style={{ fontSize: "14px", color: "#6b7280" }}>Current</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#e5e7eb" }} />
            <span style={{ fontSize: "14px", color: "#6b7280" }}>Upcoming</span>
          </div>
        </div>
      </div>

      {/* Notes Section */}
      <div style={notesContainerStyle}>
        <h3 style={cardTitleStyle}>💬 Notes & Updates</h3>
        
        <div style={{ marginBottom: "24px" }}>
          <textarea
            placeholder="Add a note or update about this complaint..."
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            style={noteInputStyle}
          />
          <button onClick={handleAddNote} style={addNoteButtonStyle}>
            Add Note
          </button>
        </div>
        
        {notes.map(note => (
          <div key={note.id} style={noteItemStyle}>
            <div style={noteHeaderStyle}>
              <div style={noteUserStyle}>{note.user}</div>
              <div style={noteTimeStyle}>{note.date} • {note.time}</div>
            </div>
            <p style={noteTextStyle}>{note.text}</p>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div style={actionButtonsContainerStyle}>
        <Link 
          to={`/feedback/${id}`}
          style={{
            ...primaryButtonStyle,
            backgroundColor: complaint.status === "Resolved" ? "#10b981" : "#3b82f6"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = complaint.status === "Resolved" ? "#059669" : "#2563eb"}
          onMouseOut={(e) => e.target.style.backgroundColor = complaint.status === "Resolved" ? "#10b981" : "#3b82f6"}
        >
          {complaint.status === "Resolved" ? "⭐ Give Feedback" : "💬 Add Comment"}
        </Link>
        
        <button onClick={handleDownloadReport} style={secondaryButtonStyle}>
          📥 Download Report
        </button>
        
        <button onClick={handleShareTimeline} style={secondaryButtonStyle}>
          🔗 Share Timeline
        </button>
        
        <button 
          onClick={() => navigate("/my-complaints")}
          style={secondaryButtonStyle}
        >
          ← Back to Complaints
        </button>
      </div>

      {/* Progress Summary */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        padding: "20px",
        marginTop: "24px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "14px", color: "#6b7280", marginBottom: "8px" }}>
          📊 Progress Summary
        </div>
        <div style={{ 
          height: "8px", 
          backgroundColor: "#e5e7eb", 
          borderRadius: "4px",
          marginBottom: "12px",
          overflow: "hidden"
        }}>
          <div style={{ 
            width: "60%", 
            height: "100%", 
            backgroundColor: "#3b82f6",
            borderRadius: "4px"
          }} />
        </div>
        <div style={{ fontSize: "13px", color: "#6b7280" }}>
          {timeline.filter(s => s.status === "completed").length} of {timeline.length} steps completed
        </div>
      </div>
    </div>
  );
}

export default ComplaintTimeline;