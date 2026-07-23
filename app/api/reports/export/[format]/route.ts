import { Document, Page, StyleSheet, Text, View, pdf } from "@react-pdf/renderer";
import { NextResponse } from "next/server";

import { APP_NAME, COMPLIANCE_DISCLAIMER } from "@/lib/constants";

const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontSize: 12,
    color: "#1f2937"
  },
  title: {
    fontSize: 18,
    marginBottom: 12
  },
  paragraph: {
    marginBottom: 8,
    lineHeight: 1.4
  }
});

function ReportDocument() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View>
          <Text style={styles.title}>{APP_NAME}</Text>
          <Text style={styles.paragraph}>{COMPLIANCE_DISCLAIMER}</Text>
          <Text style={styles.paragraph}>Portfolio, goal, and tax reports export only verified manual entries and compliance notes. Missing data is flagged for manual verification.</Text>
        </View>
      </Page>
    </Document>
  );
}

function buildCsv() {
  return [
    ["report", "note"],
    [APP_NAME, COMPLIANCE_DISCLAIMER],
    ["status", "🚩 DATA UNAVAILABLE — verify manually."],
    ["generatedAt", new Date().toISOString()]
  ]
    .map((row) => row.map((cell) => `"${cell.replaceAll("\"", '""')}"`).join(","))
    .join("\n");
}

export async function GET(_: Request, context: { params: Promise<{ format: string }> }) {
  const { format } = await context.params;

  if (format === "csv" || format === "excel-csv") {
    return new NextResponse(buildCsv(), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="finance-report-${format}.csv"`
      }
    });
  }

  if (format === "pdf") {
    const pdfBuffer = await pdf(<ReportDocument />).toBuffer();
    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="finance-report.pdf"'
      }
    });
  }

  return NextResponse.json({ error: "Unsupported export format." }, { status: 400 });
}