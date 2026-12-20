export const fieldOverrides = {
  communicationChannels: { name: "text", incidentReference: "text", description: "textarea", members: "textarea", status: "select:active,archived" },
  roadBlockages: { title: "text", roadName: "text", location: "text", severity: "select:low,medium,high,critical", description: "textarea", status: "select:reported,verified,cleared" },
  facilityInspections: { facilityName: "text", facilityType: "text", location: "text", inspector: "text", inspectionDate: "date", result: "select:passed,needs_attention,failed", notes: "textarea" },
  translations: { incidentReference: "text", sourceLanguage: "text", targetLanguage: "text", originalText: "textarea", translatedText: "textarea", status: "select:pending_review,reviewed" },
  transportationRequests: { requester: "text", transportType: "text", pickupLocation: "text", destination: "text", passengerCount: "number", status: "select:requested,assigned,in_transit,completed,cancelled", assignedVehicle: "text" },
  weatherAssessments: { location: "text", condition: "text", severity: "select:low,medium,high,critical", provider: "text", observedAt: "datetime-local", impactSummary: "textarea" },
  shiftSchedules: { responderName: "text", role: "text", shiftStart: "datetime-local", shiftEnd: "datetime-local", location: "text", status: "select:scheduled,active,completed,cancelled" },
  transcripts: { incidentReference: "text", channel: "text", transcriptText: "textarea", recordedBy: "text", recordedAt: "datetime-local", classification: "select:internal,restricted" },
  resourceApprovals: { requestTitle: "text", resourceType: "text", quantity: "number", requestedBy: "text", approver: "text", decision: "select:pending,approved,rejected", comments: "textarea" },
  situationReports: { title: "text", incidentReference: "text", reportingPeriod: "text", summary: "textarea", affectedArea: "text", preparedBy: "text", status: "select:draft,published" },
  publicAnnouncements: { title: "text", message: "textarea", category: "text", severity: "select:information,warning,urgent", status: "select:draft,published,expired", expiresAt: "datetime-local" },
  medicalInventory: { itemName: "text", facility: "text", quantity: "number", unit: "text", expiresAt: "date", reorderLevel: "number" },
  volunteerAttendance: { volunteerName: "text", activity: "text", checkInAt: "datetime-local", checkOutAt: "datetime-local", status: "select:checked_in,checked_out" },
  infrastructureDamage: { assetType: "text", assetName: "text", location: "text", severity: "select:low,medium,high,critical", description: "textarea", repairStatus: "select:unassessed,planned,in_progress,repaired" },
  incidentCosts: { incidentReference: "text", expenseCategory: "text", estimatedAmount: "number", actualAmount: "number", currency: "text", notes: "textarea" },
  responseFeedback: { incidentReference: "text", rating: "number", category: "text", comments: "textarea", submittedBy: "text" },
  dashboardPreferences: { userReference: "text", visibleWidgets: "textarea", layout: "textarea" }
};

export function labelize(value) {
  return value.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}
