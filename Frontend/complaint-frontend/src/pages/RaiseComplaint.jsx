import React, { useState } from "react";

function RaiseComplaint() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "Medium",
    location: "",
    contact: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const categories = [
    "Infrastructure",
    "Network",
    "Maintenance",
    "Sanitation",
    "Administration",
    "Security",
    "Electrical",
    "Plumbing",
    "Other"
  ];

  const priorities = [
    { value: "Low", label: "Low", color: "#10b981" },
    { value: "Medium", label: "Medium", color: "#f59e0b" },
    { value: "High", label: "High", color: "#ef4444" },
    { value: "Urgent", label: "Urgent", color: "#dc2626" }
  ];

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    padding: "20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif",
    maxWidth: "800px",
    margin: "0 auto"
  };

  const headerStyle = {
    marginBottom: "32px",
    textAlign: "center"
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

  const formContainerStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    padding: "32px",
    marginBottom: "32px"
  };

  const formGroupStyle = {
    marginBottom: "24px"
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "8px"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    boxSizing: "border-box",
    transition: "all 0.2s"
  };

  const focusedInputStyle = {
    ...inputStyle,
    borderColor: "#3b82f6",
    outline: "none",
    boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)"
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "120px",
    resize: "vertical"
  };

  const focusedTextareaStyle = {
    ...textareaStyle,
    borderColor: "#3b82f6",
    outline: "none",
    boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)"
  };

  const selectStyle = {
    ...inputStyle,
    cursor: "pointer",
    backgroundColor: "white"
  };

  const priorityButtonContainerStyle = {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginTop: "8px"
  };

  const getPriorityButtonStyle = (priority) => ({
    padding: "8px 16px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    backgroundColor: formData.priority === priority ? priority.color : "white",
    color: formData.priority === priority ? "white" : "#374151",
    transition: "all 0.2s",
    flex: "1",
    minWidth: "80px",
    textAlign: "center"
  });

  const buttonContainerStyle = {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    marginTop: "32px"
  };

  const submitButtonStyle = {
    padding: "12px 32px",
    borderRadius: "8px",
    border: "none",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    backgroundColor: "#3b82f6",
    color: "white",
    transition: "all 0.2s"
  };

  const resetButtonStyle = {
    padding: "12px 32px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    backgroundColor: "white",
    color: "#374151",
    transition: "all 0.2s"
  };

  const previewContainerStyle = {
    backgroundColor: "#f8fafc",
    borderRadius: "8px",
    padding: "20px",
    marginTop: "20px",
    border: "1px solid #e2e8f0"
  };

  const previewTitleStyle = {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "16px"
  };

  const previewItemStyle = {
    display: "flex",
    marginBottom: "8px"
  };

  const previewLabelStyle = {
    width: "100px",
    fontWeight: "600",
    color: "#64748b"
  };

  const previewValueStyle = {
    flex: "1",
    color: "#1e293b"
  };

  const successMessageStyle = {
    backgroundColor: "#d1fae5",
    border: "1px solid #a7f3d0",
    borderRadius: "8px",
    padding: "24px",
    textAlign: "center",
    marginTop: "24px"
  };

  const successTitleStyle = {
    fontSize: "20px",
    fontWeight: "600",
    color: "#065f46",
    marginBottom: "12px"
  };

  const successTextStyle = {
    color: "#047857",
    marginBottom: "20px"
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    const complaintData = {
      ...formData,
      id: Date.now(),
      status: "Raised",
      date: new Date().toISOString().split('T')[0],
      user: "Current User" // In real app, this would come from auth context
    };

    setSubmittedComplaint(complaintData);
    setSubmitted(true);
    
    // In real app, you would send this to backend
    console.log("Complaint Submitted:", complaintData);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      resetForm();
    }, 5000);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      priority: "Medium",
      location: "",
      contact: ""
    });
    setSubmitted(false);
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>Raise a Complaint</h1>
        <p style={subtitleStyle}>Submit your concern and we'll address it promptly</p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <div style={formContainerStyle}>
            {/* Complaint Title */}
            <div style={formGroupStyle}>
              <label style={labelStyle}>
                Complaint Title <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Water Supply Issue"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                style={formData.title ? focusedInputStyle : inputStyle}
                required
              />
            </div>

            {/* Category */}
            <div style={formGroupStyle}>
              <label style={labelStyle}>
                Category <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleInputChange("category", e.target.value)}
                style={selectStyle}
                required
              >
                <option value="">Select a category</option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div style={formGroupStyle}>
              <label style={labelStyle}>Priority Level</label>
              <div style={priorityButtonContainerStyle}>
                {priorities.map((priority) => (
                  <button
                    key={priority.value}
                    type="button"
                    style={getPriorityButtonStyle(priority.value)}
                    onClick={() => handleInputChange("priority", priority.value)}
                  >
                    {priority.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div style={formGroupStyle}>
              <label style={labelStyle}>Location</label>
              <input
                type="text"
                placeholder="e.g., Block A, Room 101"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                style={formData.location ? focusedInputStyle : inputStyle}
              />
            </div>

            {/* Contact Information */}
            <div style={formGroupStyle}>
              <label style={labelStyle}>Contact Information</label>
              <input
                type="text"
                placeholder="Phone or Email (optional)"
                value={formData.contact}
                onChange={(e) => handleInputChange("contact", e.target.value)}
                style={formData.contact ? focusedInputStyle : inputStyle}
              />
            </div>

            {/* Description */}
            <div style={formGroupStyle}>
              <label style={labelStyle}>
                Detailed Description <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <textarea
                placeholder="Please provide detailed information about your complaint..."
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                style={formData.description ? focusedTextareaStyle : textareaStyle}
                required
              />
              <div style={{ fontSize: "12px", color: "#6b7280", marginTop: "4px" }}>
                Provide as much detail as possible to help us resolve your issue faster
              </div>
            </div>

            {/* Preview Section */}
            {formData.title && (
              <div style={previewContainerStyle}>
                <div style={previewTitleStyle}>Preview</div>
                <div style={previewItemStyle}>
                  <div style={previewLabelStyle}>Title:</div>
                  <div style={previewValueStyle}>{formData.title}</div>
                </div>
                <div style={previewItemStyle}>
                  <div style={previewLabelStyle}>Category:</div>
                  <div style={previewValueStyle}>{formData.category || "Not specified"}</div>
                </div>
                <div style={previewItemStyle}>
                  <div style={previewLabelStyle}>Priority:</div>
                  <div style={previewValueStyle}>
                    <span style={{
                      display: "inline-block",
                      padding: "2px 8px",
                      borderRadius: "9999px",
                      fontSize: "12px",
                      fontWeight: "600",
                      backgroundColor: priorities.find(p => p.value === formData.priority)?.color + "20",
                      color: priorities.find(p => p.value === formData.priority)?.color
                    }}>
                      {formData.priority}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div style={buttonContainerStyle}>
              <button
                type="button"
                style={resetButtonStyle}
                onClick={resetForm}
              >
                Reset Form
              </button>
              <button
                type="submit"
                style={submitButtonStyle}
                onMouseOver={(e) => e.target.style.backgroundColor = "#2563eb"}
                onMouseOut={(e) => e.target.style.backgroundColor = "#3b82f6"}
              >
                Submit Complaint
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div style={successMessageStyle}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
          <h3 style={successTitleStyle}>Complaint Submitted Successfully!</h3>
          <p style={successTextStyle}>
            Your complaint has been recorded. Our team will review it shortly.
          </p>
          <div style={previewContainerStyle}>
            <div style={previewItemStyle}>
              <div style={previewLabelStyle}>Reference ID:</div>
              <div style={previewValueStyle}>#{submittedComplaint.id}</div>
            </div>
            <div style={previewItemStyle}>
              <div style={previewLabelStyle}>Status:</div>
              <div style={previewValueStyle}>
                <span style={getPriorityButtonStyle("Raised")}>
                  Raised
                </span>
              </div>
            </div>
            <div style={previewItemStyle}>
              <div style={previewLabelStyle}>Submission Time:</div>
              <div style={previewValueStyle}>
                {new Date().toLocaleTimeString()}
              </div>
            </div>
          </div>
          <p style={{ ...successTextStyle, fontSize: "14px", marginTop: "16px" }}>
            This page will reset in a few seconds...
          </p>
        </div>
      )}

      {/* Guidelines */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        padding: "24px",
        marginTop: "24px"
      }}>
        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", marginBottom: "12px" }}>
          📋 Submission Guidelines
        </h3>
        <ul style={{ margin: "0", paddingLeft: "20px", color: "#6b7280" }}>
          <li style={{ marginBottom: "8px" }}>Provide clear and concise titles</li>
          <li style={{ marginBottom: "8px" }}>Include specific locations when applicable</li>
          <li style={{ marginBottom: "8px" }}>Use appropriate priority levels</li>
          <li style={{ marginBottom: "8px" }}>Attach photos if available (in real implementation)</li>
          <li style={{ marginBottom: "8px" }}>Expect a response within 24-48 hours</li>
        </ul>
      </div>
    </div>
  );
}

export default RaiseComplaint;