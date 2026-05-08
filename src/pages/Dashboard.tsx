import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  TrendingUp,
  Recycle,
  AlertTriangle,
  Scale,
  Banknote,
  ArrowUpRight,
  ArrowDownRight } from
'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Legend } from
'recharts';
import {
  stats,
  complianceByBarangay,
  dumpingReports,
  collectionTrends,
  wasteComposition,
  dumpingTrends } from
'../data/mockData';
import { useTheme } from '../contexts/ThemeContext';
import { MapSection } from '../components/MapSection';
const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  colorClass,
  darkColorClass
}: any) =>
<div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-300">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {title}
      </h3>
      <div
      className={`p-2 rounded-lg ${colorClass} dark:${darkColorClass || colorClass}`}>

        <Icon className="w-5 h-5" />
      </div>
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-bold text-gray-900 dark:text-white">
        {value}
      </span>
      {trend &&
    <span
      className={`text-xs font-medium flex items-center ${trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>

          {trend === 'up' ?
      <ArrowUpRight className="w-3 h-3 mr-0.5" /> :

      <ArrowDownRight className="w-3 h-3 mr-0.5" />
      }
          {trendValue}
        </span>
    }
    </div>
  </div>;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

const legendVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const legendItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 200 }
  }
};

export function Dashboard() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#9CA3AF' : '#6B7280';
  const gridColor = isDark ? '#374151' : '#E5E7EB';
  const tooltipBg = isDark ? '#1F2937' : '#FFFFFF';
  const tooltipBorder = isDark ? '#374151' : 'none';
  const tooltipText = isDark ? '#F3F4F6' : '#111827';
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Barangay Overview
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Real-time waste management analytics and monitoring.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        <StatCard
          title="Total Households"
          value={stats.totalHouseholds.toLocaleString()}
          icon={Users}
          trend="up"
          trendValue="12 this month"
          colorClass="bg-blue-50 text-blue-600"
          darkColorClass="bg-blue-900/30 text-blue-400" />
        
        <StatCard
          title="Collection Rate"
          value={`${stats.monthlyCollectionRate}%`}
          icon={TrendingUp}
          trend="up"
          trendValue="2.1%"
          colorClass="bg-emerald-50 text-emerald-600"
          darkColorClass="bg-emerald-900/30 text-emerald-400" />
        
        <StatCard
          title="Segregation Compliance"
          value={`${stats.segregationCompliance}%`}
          icon={Recycle}
          trend="up"
          trendValue="4.5%"
          colorClass="bg-teal-50 text-teal-600"
          darkColorClass="bg-teal-900/30 text-teal-400" />
        
        <StatCard
          title="Active Violations"
          value={stats.activeViolations}
          icon={Scale}
          trend="down"
          trendValue="5 less than last month"
          colorClass="bg-orange-50 text-orange-600"
          darkColorClass="bg-orange-900/30 text-orange-400" />
        
        <StatCard
          title="Pending Dump Reports"
          value={stats.pendingDumpReports}
          icon={AlertTriangle}
          trend="up"
          trendValue="3 new today"
          colorClass="bg-red-50 text-red-600"
          darkColorClass="bg-red-900/30 text-red-400" />
        
        <StatCard
          title="Eco-Earnings (MRF)"
          value={`₱${stats.ecoEarnings.toLocaleString()}`}
          icon={Banknote}
          trend="up"
          trendValue="₱4,200 this week"
          colorClass="bg-[#065F46]/10 text-[#065F46]"
          darkColorClass="bg-[#065F46]/30 text-emerald-400" />
        
      </div>

      {/* Map Section */}
      <MapSection />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compliance by Zone */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-300">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-6">
            Segregation Compliance by Zone
          </h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={complianceByBarangay}
                layout="vertical"
                margin={{
                  left: 80,
                  right: 30,
                  top: 10,
                  bottom: 10
                }}
                barCategoryGap="5%">
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke={gridColor} />
                
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 11,
                    fill: textColor
                  }} />
                
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  width={70}
                  tick={(props) => {
                    const { x, y, payload } = props;
                    const name = payload.value.length > 15 ? payload.value.substring(0, 15) + '...' : payload.value;
                    return (
                        <text
                          x={x - 5}
                          y={y}
                          textAnchor="end"
                          fill={isDark ? '#D1D5DB' : '#374151'}
                          fontSize={9}
                          fontWeight={500}
                        >
                          {name}
                        </text>
                    );
                  }}
                  interval={0} />
                
                <Tooltip
                  cursor={{
                    fill: isDark ? '#374151' : '#F3F4F6'
                  }}
                  formatter={(value) => [`${value}%`, 'Compliance Rate']}
                  labelFormatter={(label) => label.length > 15 ? label.substring(0, 15) + '...' : label}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderRadius: '8px',
                    border: `1px solid ${tooltipBorder}`,
                    color: tooltipText,
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  itemStyle={{
                    color: tooltipText
                  }} />
                
                <Bar
                  dataKey="rate"
                  fill="#065F46"
                  radius={[0, 4, 4, 0]}
                  barSize={28}>
                  
                  {complianceByBarangay.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={
                    entry.rate < 80 ?
                    '#EF4444' :
                    entry.rate < 90 ?
                    '#F59E0B' :
                    isDark ?
                    '#10B981' :
                    '#065F46'
                    } />

                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Dumping Reports */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col transition-colors duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              Recent Illegal Dumping
            </h3>
            <button className="text-sm text-[#065F46] dark:text-emerald-400 font-medium hover:underline">
              View All
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            <div className="space-y-4">
              {dumpingReports.slice(0, 4).map((report) => (
              <div
                key={report.id}
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-600">

                  <div
                  className={`p-2 rounded-full mt-0.5 ${report.status === 'Resolved' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : report.status === 'Under Investigation' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400' : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'}`}>

                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {report.location}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {report.type} • Reported by {report.reporter}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${report.status === 'Resolved' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' : report.status === 'Under Investigation' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'}`}>

                      {report.status}
                    </span>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {report.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Data Analytics Section */}
      <motion.div
        className="space-y-6 relative"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-transparent to-blue-50/30 dark:from-emerald-900/10 dark:via-transparent dark:to-blue-900/10 rounded-2xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
        <motion.h2
          className="text-xl font-semibold text-gray-900 dark:text-white bg-gradient-to-r from-[#065F46] to-[#059669] dark:from-emerald-600 dark:to-emerald-500 bg-clip-text text-transparent"
          variants={cardVariants}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Data Analytics
        </motion.h2>

        {/* Collection Trends */}
          <motion.div
            className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-300 hover:shadow-lg hover:shadow-red-500/20 hover:scale-[1.02] cursor-pointer relative overflow-hidden"
            variants={cardVariants}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-orange-500/5 opacity-0"
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 opacity-0"
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0"
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.h3
            className="text-base font-semibold text-gray-900 dark:text-white mb-6"
            variants={legendItemVariants}
          >
            Collection Trends (Last 7 Months) - Weight in kg
          </motion.h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={collectionTrends}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
                animationBegin={0}
                animationDuration={1500}
                animationEasing="ease-out">
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: textColor
                  }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: textColor
                  }}
                  label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderRadius: '8px',
                    border: `1px solid ${tooltipBorder}`,
                    color: tooltipText,
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  itemStyle={{
                    color: tooltipText
                  }}
                  formatter={(value) => [`${value} kg`, undefined]} />
                <Area
                  type="monotone"
                  dataKey="biodegradable"
                  stackId="1"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.8}
                  animationBegin={200}
                  animationDuration={1200} />
                <Area
                  type="monotone"
                  dataKey="nonBiodegradable"
                  stackId="1"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.8}
                  animationBegin={400}
                  animationDuration={1200} />
                <Area
                  type="monotone"
                  dataKey="residual"
                  stackId="1"
                  stroke="#F59E0B"
                  fill="#F59E0B"
                  fillOpacity={0.8}
                  animationBegin={600}
                  animationDuration={1200} />
                <Area
                  type="monotone"
                  dataKey="specialHazardous"
                  stackId="1"
                  stroke="#EF4444"
                  fill="#EF4444"
                  fillOpacity={0.8}
                  animationBegin={800}
                  animationDuration={1200} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <motion.div
            className="flex flex-wrap gap-4 mt-4"
            variants={legendVariants}
          >
            <motion.div
              className="flex items-center gap-2"
              variants={legendItemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-3 h-3 bg-green-500 rounded"
                whileHover={{ scale: 1.2 }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  scale: { type: "spring", stiffness: 400 },
                  animate: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              ></motion.div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Biodegradable</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-2"
              variants={legendItemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-3 h-3 bg-blue-500 rounded"
                whileHover={{ scale: 1.2 }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  scale: { type: "spring", stiffness: 400 },
                  animate: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }
                }}
              ></motion.div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Non-Biodegradable</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-2"
              variants={legendItemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-3 h-3 bg-yellow-500 rounded"
                whileHover={{ scale: 1.2 }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  scale: { type: "spring", stiffness: 400 },
                  animate: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }
                }}
              ></motion.div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Residual</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-2"
              variants={legendItemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-3 h-3 bg-red-500 rounded"
                whileHover={{ scale: 1.2 }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  scale: { type: "spring", stiffness: 400 },
                  animate: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }
                }}
              ></motion.div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Special/Hazardous</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Analytics Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          variants={containerVariants}
        >
          {/* Waste Composition */}
          <motion.div
            className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer"
            variants={cardVariants}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.h3
              className="text-base font-semibold text-gray-900 dark:text-white mb-6"
              variants={legendItemVariants}
            >
              Waste Composition
            </motion.h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={wasteComposition}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                    animationEasing="ease-out">
                    {wasteComposition.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      borderRadius: '8px',
                      border: `1px solid ${tooltipBorder}`,
                      color: tooltipText,
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                    formatter={(value) => [`${value}%`, 'Percentage']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Dumping Trends */}
          <motion.div
            className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer"
            variants={cardVariants}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.h3
              className="text-base font-semibold text-gray-900 dark:text-white mb-6"
              variants={legendItemVariants}
            >
              Illegal Dumping Reports (Last 4 Weeks)
            </motion.h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={dumpingTrends}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                  animationBegin={0}
                  animationDuration={1500}
                  animationEasing="ease-out">
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: 12,
                      fill: textColor
                    }} />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: 12,
                      fill: textColor
                    }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      borderRadius: '8px',
                      border: `1px solid ${tooltipBorder}`,
                      color: tooltipText,
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                    itemStyle={{
                      color: tooltipText
                    }}
                    formatter={(value) => [`${value}`, 'Reports']} />
                  <Line
                    type="monotone"
                    dataKey="reports"
                    stroke="#EF4444"
                    strokeWidth={3}
                    dot={{ fill: '#EF4444', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8 }}
                    animationBegin={300}
                    animationDuration={1200} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>);

}