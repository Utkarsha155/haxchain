import PDFDocument from "pdfkit"

export const generateAuditPDF = ({
  caseData,
  caseAudit = [],
  evidenceAudit = [],
  res
}) => {
  const doc = new PDFDocument({ margin: 50 })
  doc.pipe(res)

  doc.font("Helvetica-Bold").fontSize(18).text("HAXCHAIN – FORENSIC AUDIT REPORT", { align: "center" })
  doc.moveDown(2)

  doc.fontSize(14).text("Case Details", { underline: true })
  doc.moveDown(0.5)
  doc.font("Helvetica").fontSize(11)
  doc.text(`Case Title: ${caseData.case_title}`)
  doc.text(`Description: ${caseData.case_description || "N/A"}`)
  doc.text(`Report Date: ${new Date().toLocaleString()}`)
  doc.moveDown(1.5)

  doc.font("Helvetica-Bold").fontSize(14).text("General Case Audit", { underline: true })
  doc.moveDown(0.5)

  if (caseAudit.length === 0) {
    doc.font("Helvetica").fontSize(10).text("No general audit events recorded.")
  }

  caseAudit.forEach((log, index) => {
    doc.font("Helvetica").fontSize(10)
      .text(`${index + 1}. ${log.action.replace(/_/g, ' ')} | ${log.full_name} | ${new Date(log.action_time).toLocaleString()}`)
    doc.moveDown(0.2)
  })

  doc.moveDown(1.5)

  doc.font("Helvetica-Bold").fontSize(14).text("Evidence Integrity & Activity Log", { underline: true })
  doc.moveDown(0.5)

  let currentEvidence = null

  if (evidenceAudit.length === 0) {
    doc.font("Helvetica").fontSize(10).text("No evidence-level audit events.")
  }

  evidenceAudit.forEach(log => {
    if (currentEvidence !== log.evidence_id) {
      currentEvidence = log.evidence_id
      doc.moveDown(0.8)
      doc.font("Helvetica-Bold").fontSize(11).fillColor("#000000").text(`FILE: ${log.file_name || "Unknown File"}`)
      doc.font("Helvetica").fontSize(10)
    }

    const isTampered = log.action === "TAMPER_DETECTED"
    if (isTampered) doc.fillColor("#FF0000")
    else doc.fillColor("#000000")

    doc.text(`• ${log.action.replace(/_/g, ' ')} | ${log.full_name} | ${new Date(log.action_time).toLocaleString()} | IP: ${log.ip_address}`)
  })

  doc.end()
}