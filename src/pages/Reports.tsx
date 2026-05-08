import React, { useState } from 'react';
import { FileText, Download, FileSpreadsheet, Loader } from 'lucide-react';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import html2canvas from 'html2canvas';
import { households, violations, dumpingReports, personnel, collectionTrends, wasteComposition, complianceByBarangay, dumpingTrends, stats } from '../data/mockData';

export function Reports() {
  const [selectedMonth, setSelectedMonth] = useState('2023-10');
  const [selectedZone, setSelectedZone] = useState('All Barangays');
  const [isExporting, setIsExporting] = useState<string | null>(null);

  const reportTypes = [
    {
      id: 'waste-generation',
      title: 'Monthly Waste Generation',
      desc: 'Total volume collected per waste category.',
      data: collectionTrends
    },
    {
      id: 'waste-diversion',
      title: 'Waste Diversion Rate',
      desc: 'Percentage of waste diverted from landfills.',
      data: wasteComposition
    },
    {
      id: 'segregation-compliance',
      title: 'Segregation Compliance',
      desc: 'Compliance rates by barangay and household.',
      data: complianceByBarangay
    },
    {
      id: 'violations-penalties',
      title: 'Violations & Penalties',
      desc: 'Log of all issued citations and collected fines.',
      data: violations
    },
    {
      id: 'illegal-dumping',
      title: 'Illegal Dumping Incidents',
      desc: 'Summary of reported and resolved dumping cases.',
      data: dumpingReports
    },
    {
      id: 'eco-earnings',
      title: 'Eco-Earnings / MRF',
      desc: 'Financial report from recyclables sold to junk shops.',
      data: stats
    },
    {
      id: 'household-demographics',
      title: 'Household Registration & Demographics',
      desc: 'Household registration status and demographic data.',
      data: households
    },
    {
      id: 'personnel-performance',
      title: 'Personnel Performance',
      desc: 'Field personnel efficiency and task completion.',
      data: personnel
    }
  ];

  const generatePDF = async (reportType: any) => {
    setIsExporting(reportType.id);
    try {
      const doc = new jsPDF();

      // Add header
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text('Barangay San Luis', 105, 20, { align: 'center' });
      doc.setFontSize(16);
      doc.text('Waste Management System', 105, 30, { align: 'center' });
      doc.setFontSize(14);
      doc.text(`${reportType.title} Report`, 105, 40, { align: 'center' });
      doc.setFontSize(12);
      doc.text(`Period: ${selectedMonth}`, 105, 50, { align: 'center' });
      doc.text(`Zone: ${selectedZone}`, 105, 60, { align: 'center' });
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 105, 70, { align: 'center' });

      let yPosition = 90;

      // Add report-specific content
      switch (reportType.id) {
        case 'waste-generation':
          doc.setFontSize(14);
          doc.setFont('helvetica', 'bold');
          doc.text('Monthly Waste Collection Summary', 20, yPosition);
          yPosition += 20;

          doc.setFontSize(10);
          doc.setFont('helvetica', 'normal');
          collectionTrends.forEach((item, index) => {
            if (yPosition > 250) {
              doc.addPage();
              yPosition = 20;
            }
            doc.text(`${item.name}: Bio:${item.biodegradable}kg, Non-Bio:${item.nonBiodegradable}kg, Residual:${item.residual}kg, Special:${item.specialHazardous}kg`, 20, yPosition);
            yPosition += 10;
          });
          break;

        case 'violations-penalties':
          doc.setFontSize(14);
          doc.setFont('helvetica', 'bold');
          doc.text('Violations Summary', 20, yPosition);
          yPosition += 20;

          doc.setFontSize(10);
          doc.setFont('helvetica', 'normal');
          violations.forEach((violation, index) => {
            if (yPosition > 250) {
              doc.addPage();
              yPosition = 20;
            }
            doc.text(`ID: ${violation.id} | ${violation.violator} | ${violation.type} | ₱${violation.fine} | ${violation.status}`, 20, yPosition);
            yPosition += 10;
          });
          break;

        case 'household-demographics':
          doc.setFontSize(14);
          doc.setFont('helvetica', 'bold');
          doc.text('Household Demographics', 20, yPosition);
          yPosition += 20;

          doc.setFontSize(10);
          doc.setFont('helvetica', 'normal');
          households.forEach((household, index) => {
            if (yPosition > 250) {
              doc.addPage();
              yPosition = 20;
            }
            doc.text(`${household.id}: ${household.head} | ${household.zone} | ${household.members} members | ${household.status}`, 20, yPosition);
            yPosition += 10;
          });
          break;

        default:
          doc.setFontSize(12);
          doc.text('Report data available for export', 20, yPosition);
      }

      // Add footer
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.text(`Page ${i} of ${pageCount}`, 105, 285, { align: 'center' });
        doc.text('This is an official document of Barangay San Luis Waste Management System', 105, 290, { align: 'center' });
      }

      doc.save(`${reportType.title.replace(/\s+/g, '_')}_${selectedMonth}.pdf`);
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(null);
    }
  };

  const generateExcel = (reportType: any) => {
    setIsExporting(reportType.id);
    try {
      let data: any[] = [];
      let filename = '';

      switch (reportType.id) {
        case 'waste-generation':
          data = collectionTrends.map(item => ({
            Month: item.name,
            Biodegradable_kg: item.biodegradable,
            NonBiodegradable_kg: item.nonBiodegradable,
            Residual_kg: item.residual,
            SpecialHazardous_kg: item.specialHazardous,
            Total_kg: item.biodegradable + item.nonBiodegradable + item.residual + item.specialHazardous
          }));
          filename = 'Waste_Generation_Report.xlsx';
          break;

        case 'violations-penalties':
          data = violations.map(violation => ({
            Citation_ID: violation.id,
            Violator_Name: violation.violator,
            Address: violation.address,
            Violation_Type: violation.type,
            Date_Issued: violation.date,
            Fine_Amount_PHP: violation.fine,
            Payment_Status: violation.status,
            Repeat_Offender: violation.repeat ? 'Yes' : 'No'
          }));
          filename = 'Violations_Report.xlsx';
          break;

        case 'household-demographics':
          data = households.map(household => ({
            Household_ID: household.id,
            Head_of_Family: household.head,
            Address: household.address,
            Barangay: household.zone,
            Family_Members: household.members,
            Contact: household.contact,
            Compliance_Status: household.status,
            Registration_Date: household.date
          }));
          filename = 'Household_Demographics.xlsx';
          break;

        case 'segregation-compliance':
          data = complianceByBarangay.map(barangay => ({
            Barangay: barangay.name,
            Compliance_Rate_Percentage: barangay.rate,
            Status: barangay.rate >= 90 ? 'Excellent' : barangay.rate >= 75 ? 'Good' : 'Needs Improvement'
          }));
          filename = 'Segregation_Compliance.xlsx';
          break;

        case 'illegal-dumping':
          data = dumpingReports.map(report => ({
            Report_ID: report.id,
            Location: report.location,
            Reporter: report.reporter,
            Date_Reported: report.date,
            Waste_Type: report.type,
            Status: report.status,
            Latitude: report.coordinates[0],
            Longitude: report.coordinates[1]
          }));
          filename = 'Illegal_Dumping_Incidents.xlsx';
          break;

        case 'personnel-performance':
          data = personnel.map(person => ({
            Personnel_ID: person.id,
            Name: person.name,
            Role: person.role,
            Assigned_Barangay: person.zone,
            Status: person.status,
            Tasks_Completed: person.tasks,
            Contact: person.phone,
            Email: person.email
          }));
          filename = 'Personnel_Performance.xlsx';
          break;

        default:
          data = [{ Message: 'Report data available for export' }];
          filename = 'Report.xlsx';
      }

      // Create workbook and worksheet
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(data);

      // Add metadata sheet
      const metadata = [
        { Field: 'Report_Type', Value: reportType.title },
        { Field: 'Period', Value: selectedMonth },
        { Field: 'Zone_Filter', Value: selectedZone },
        { Field: 'Generated_Date', Value: new Date().toISOString() },
        { Field: 'Generated_By', Value: 'Barangay San Luis Waste Management System' }
      ];
      const wsMeta = XLSX.utils.json_to_sheet(metadata);

      XLSX.utils.book_append_sheet(wb, ws, 'Data');
      XLSX.utils.book_append_sheet(wb, wsMeta, 'Metadata');

      XLSX.writeFile(wb, filename);
    } catch (error) {
      console.error('Excel generation failed:', error);
      alert('Failed to generate Excel file. Please try again.');
    } finally {
      setIsExporting(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Reports & Compliance
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Generate official reports for DENR and LGU compliance.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 transition-colors duration-300">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Select Month
              </label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-colors" />

            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Zone Filter
              </label>
              <select
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-colors">
                <option>All Barangays</option>
                <option>Zone 1</option>
                <option>Zone 2</option>
                <option>Zone 3</option>
                <option>Zone 4</option>
                <option>Zone 5</option>
                <option>Zone 6</option>
              </select>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reportTypes.map((report, idx) =>
          <div
            key={idx}
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-[#065F46] dark:hover:border-emerald-500 transition-colors group">
            
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg text-[#065F46] dark:text-emerald-400 group-hover:bg-[#065F46] dark:group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {report.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {report.desc}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => generatePDF(report)}
                  disabled={isExporting === report.id}
                  className="flex-1 inline-flex items-center justify-center px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-xs font-medium rounded hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isExporting === report.id ? (
                    <Loader className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5 mr-1.5" />
                  )}
                  PDF
                </button>
                <button
                  onClick={() => generateExcel(report)}
                  disabled={isExporting === report.id}
                  className="flex-1 inline-flex items-center justify-center px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-xs font-medium rounded hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isExporting === report.id ? (
                    <Loader className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                  ) : (
                    <FileSpreadsheet className="w-3.5 h-3.5 mr-1.5" />
                  )}
                  Excel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

}