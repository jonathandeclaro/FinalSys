import React from 'react';
import { FileText, Download, FileSpreadsheet } from 'lucide-react';
export function Reports() {
  const reportTypes = [
  {
    title: 'Monthly Waste Generation',
    desc: 'Total volume collected per waste category.'
  },
  {
    title: 'Waste Diversion Rate',
    desc: 'Percentage of waste diverted from landfills.'
  },
  {
    title: 'Segregation Compliance',
    desc: 'Compliance rates by zone and household.'
  },
  {
    title: 'Violations & Penalties',
    desc: 'Log of all issued citations and collected fines.'
  },
  {
    title: 'Illegal Dumping Incidents',
    desc: 'Summary of reported and resolved dumping cases.'
  },
  {
    title: 'Eco-Earnings / MRF',
    desc: 'Financial report from recyclables sold to junk shops.'
  }];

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
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-colors"
              defaultValue="2023-10" />
            
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Zone Filter
            </label>
            <select className="w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm py-2 px-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#065F46] focus:border-[#065F46] outline-none transition-colors">
              <option>All Zones</option>
              <option>Zone 1</option>
              <option>Zone 2</option>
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
                <button className="flex-1 inline-flex items-center justify-center px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-xs font-medium rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                  <Download className="w-3.5 h-3.5 mr-1.5" /> PDF
                </button>
                <button className="flex-1 inline-flex items-center justify-center px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-xs font-medium rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                  <FileSpreadsheet className="w-3.5 h-3.5 mr-1.5" /> Excel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

}