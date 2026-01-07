import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, MapPin, TrendingUp, Users, AlertCircle } from 'lucide-react';

const ChronicHealthDashboard = () => {
  const [activeSection, setActiveSection] = useState('recommendations');

  const data = useMemo(() => ({
    stateTrends: [
      { year: '2016', diabetes: 1624.97, cvd: 4419.83, copd: 1654.32 },
      { year: '2017', diabetes: 1816.84, cvd: 4489.54, copd: 1118.58 },
      { year: '2018', diabetes: 1931.07, cvd: 4349.62, copd: 1058.24 },
      { year: '2019', diabetes: 1912.27, cvd: 4368.51, copd: 1060.28 },
      { year: '2020', diabetes: 1735.71, cvd: 3903.43, copd: 869.25 },
      { year: '2021', diabetes: 1757.78, cvd: 3930.98, copd: 832.84 },
      { year: '2022', diabetes: 1740.54, cvd: 3905.45, copd: 858.11 },
      { year: '2023', diabetes: 1799.52, cvd: 4041.81, copd: 872.85 }
    ],

    conditions2023: [
      { name: 'Cardiovascular Disease', rate: 4041.81, count: 434888, color: '#ef4444' },
      { name: 'Hypertension', rate: 3691.96, count: 397702, color: '#f97316' },
      { name: 'High Cholesterol', rate: 2302.97, count: 251859, color: '#f59e0b' },
      { name: 'Diabetes', rate: 1799.52, count: 193878, color: '#3b82f6' },
      { name: 'Chronic Kidney Disease', rate: 1327.60, count: 143497, color: '#8b5cf6' },
      { name: 'COPD', rate: 872.85, count: 97940, color: '#10b981' },
      { name: 'Asthma', rate: 615.61, count: 58226, color: '#06b6d4' }
    ],

    highBurdenDistricts: [
      { district: 'Crater', diabetes: 3562.50, cvd: 7517.25, copd: 1943.17 },
      { district: 'Roanoke City', diabetes: 4015.20, cvd: 8331.07, copd: 2466.88 },
      { district: 'Pittsylvania/Danville', diabetes: 2570.79, cvd: 5217.66, copd: 1402.96 },
      { district: 'West Piedmont', diabetes: 2236.40, cvd: 4701.85, copd: 1410.00 },
      { district: 'Cumberland Plateau', diabetes: 2204.99, cvd: 4639.58, copd: 2267.16 }
    ],

    lowBurdenDistricts: [
      { district: 'Arlington', diabetes: 898.58, cvd: 2375.30, copd: 422.15 },
      { district: 'Fairfax', diabetes: 1000.54, cvd: 2714.16, copd: 446.25 },
      { district: 'Loudoun', diabetes: 1243.45, cvd: 3250.78, copd: 596.86 },
      { district: 'Alexandria', diabetes: 1276.70, cvd: 3376.61, copd: 623.61 }
    ],

    regionalComparison: [
      { region: 'Northern VA', diabetes: 1073, cvd: 2829, hypertension: 2912 },
      { region: 'Southwest VA', diabetes: 2718, cvd: 6089, hypertension: 5234 },
      { region: 'Central VA', diabetes: 1872, cvd: 4344, hypertension: 3987 },
      { region: 'Tidewater', diabetes: 1537, cvd: 4015, hypertension: 4176 },
      { region: 'Appalachia', diabetes: 1792, cvd: 4163, hypertension: 3712 }
    ],

    covidImpact: [
      { year: '2018', rate: 1931.07, label: 'Pre-COVID Peak' },
      { year: '2019', rate: 1912.27, label: 'Pre-COVID' },
      { year: '2020', rate: 1735.71, label: 'COVID-19' },
      { year: '2021', rate: 1757.78, label: 'Recovery Year 1' },
      { year: '2022', rate: 1740.54, label: 'Recovery Year 2' },
      { year: '2023', rate: 1799.52, label: 'Current' }
    ]
  }), []);

  const sections = [
    { id: 'recommendations', label: 'Recommendations', icon: AlertCircle },
    { id: 'overview', label: 'Dataset Overview', icon: Activity },
    { id: 'geographic', label: 'Geographic Disparities', icon: MapPin },
    { id: 'temporal', label: 'Temporal Trends', icon: TrendingUp },
    { id: 'burden', label: 'Disease Burden', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-slate-900">Virginia Chronic Health Indicators Dashboard</h1>
          <p className="text-slate-600 mt-2">VDH Data Analysis | 35 Health Districts | 2016-2023 | 3,457 Records</p>
        </div>
      </div>

      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-1 overflow-x-auto">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                    activeSection === section.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{section.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeSection === 'recommendations' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Recommendations for Public Health Action</h2>
              
              <div className="space-y-4">
                <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded">
                  <h3 className="font-bold text-red-900 mb-2">1. Prioritize High-Burden Districts in Southwest Virginia</h3>
                  <p className="text-slate-700">Crater Health District shows diabetes hospitalization rates of 3,563 per 100k—nearly 2x the state average of 1,800. Roanoke City has cardiovascular disease rates exceeding 8,300 per 100k compared to the state average of 4,042. Deploy intensive intervention programs targeting these geographic hotspots with mobile health units, community health workers, and chronic disease management resources.</p>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                  <h3 className="font-bold text-blue-900 mb-2">2. Address the Northern Virginia Health Advantage</h3>
                  <p className="text-slate-700">Arlington (899 per 100k) and Fairfax (1,001 per 100k) show diabetes rates 75% lower than high-burden rural districts. This 4.5x disparity demonstrates that socioeconomic factors and healthcare access dramatically influence outcomes. Replicate successful prevention strategies from these districts while adapting for rural contexts with telehealth and mobile delivery models.</p>
                </div>

                <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded">
                  <h3 className="font-bold text-purple-900 mb-2">3. Investigate and Respond to the 2020 Hospitalization Decline</h3>
                  <p className="text-slate-700">Diabetes hospitalizations dropped 9.2% in 2020 (1,736 vs 1,912 per 100k in 2019), likely due to COVID-related healthcare avoidance. Cardiovascular disease fell by a similar magnitude. Rates have partially rebounded but remain below 2018-2019 peaks, suggesting a backlog of untreated cases. Develop strategies to maintain continuity of chronic disease care during future public health emergencies.</p>
                </div>

                <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                  <h3 className="font-bold text-green-900 mb-2">4. Target Cardiovascular Disease as Primary Driver</h3>
                  <p className="text-slate-700">With 434,888 hospitalizations in 2023 (4,042 per 100k), cardiovascular disease represents the highest burden, followed closely by hypertension (397,702 cases). Together, these conditions account for over 800,000 hospitalizations annually. Implement evidence-based blood pressure control programs, particularly in districts showing CVD rates above 6,000 per 100k.</p>
                </div>

                <div className="bg-orange-50 border-l-4 border-orange-600 p-4 rounded">
                  <h3 className="font-bold text-orange-900 mb-2">5. Scale Proven Prevention Models to Rural Areas</h3>
                  <p className="text-slate-700">The 3-4x disparity between highest and lowest-burden districts proves prevention works. Urban districts with robust public health infrastructure show consistently lower rates. Invest in expanding proven prevention programs (diabetes prevention, hypertension control, smoking cessation) to underserved rural areas through mobile clinics, community health workers, and telehealth delivery models.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Dataset Overview</h2>
              <p className="text-slate-600 mb-6">Statewide chronic condition burden and hospitalization patterns in Virginia (2023)</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Hospitalization Rates by Condition (per 100k, 2023)</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={data.conditions2023} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={180} />
                      <Tooltip formatter={(value) => value.toLocaleString()} />
                      <Bar dataKey="rate" name="Rate per 100k">
                        {data.conditions2023.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                  <p className="text-sm text-slate-600 mt-3">
                    <strong>Caption:</strong> Cardiovascular disease leads with 4,042 hospitalizations per 100k, followed by hypertension (3,692) and high cholesterol (2,303).
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Total Hospitalizations by Condition (2023)</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={data.conditions2023}
                        cx="50%"
                        cy="50%"
                        labelLine={true}
                        label={({ name, percent }) => `${name.split(' ')[0]}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={90}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {data.conditions2023.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => value.toLocaleString()} />
                    </PieChart>
                  </ResponsiveContainer>
                  <p className="text-sm text-slate-600 mt-3">
                    <strong>Caption:</strong> CVD accounts for 434,888 hospitalizations (28%), with hypertension contributing 397,702 cases (26%).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-900">1.58M</div>
                  <div className="text-sm text-blue-700 mt-1">Total Hospitalizations (2023)</div>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-red-900">35</div>
                  <div className="text-sm text-red-700 mt-1">Health Districts Analyzed</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-green-900">8 Years</div>
                  <div className="text-sm text-green-700 mt-1">Longitudinal Data (2016-2023)</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-purple-900">12</div>
                  <div className="text-sm text-purple-700 mt-1">Chronic Conditions Tracked</div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <h3 className="font-semibold text-slate-900 mb-2">Interpretation</h3>
                <p className="text-slate-700">
                  Virginia's chronic disease landscape is dominated by cardiovascular conditions (CVD, hypertension, high cholesterol), which collectively account for over 1 million hospitalizations annually. The age-adjusted rates reveal substantial disease burden across all 35 health districts, with notable geographic variation. Diabetes affects nearly 194,000 Virginians requiring hospitalization, representing a major driver of healthcare utilization and costs. The dataset's 8-year span (2016-2023) captures both pre-COVID baselines and pandemic-era disruptions, enabling analysis of temporal trends and recovery patterns.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'geographic' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Geographic Disparities</h2>
              <p className="text-slate-600 mb-6">Chronic condition rates vary dramatically across Virginia's 35 health districts</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Highest-Burden Districts (2016 Rates per 100k)</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={data.highBurdenDistricts} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="district" type="category" width={140} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="diabetes" fill="#3b82f6" name="Diabetes" />
                      <Bar dataKey="cvd" fill="#ef4444" name="CVD" />
                    </BarChart>
                  </ResponsiveContainer>
                  <p className="text-sm text-slate-600 mt-3">
                    <strong>Caption:</strong> Roanoke City shows the highest CVD burden (8,331 per 100k), while Crater leads in diabetes (3,563 per 100k).
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Lowest-Burden Districts (2016 Rates per 100k)</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={data.lowBurdenDistricts} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="district" type="category" width={100} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="diabetes" fill="#3b82f6" name="Diabetes" />
                      <Bar dataKey="cvd" fill="#ef4444" name="CVD" />
                    </BarChart>
                  </ResponsiveContainer>
                  <p className="text-sm text-slate-600 mt-3">
                    <strong>Caption:</strong> Northern Virginia districts show dramatically lower rates—Arlington's diabetes rate (899) is 75% lower than Crater's (3,563).
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Regional Comparison: Major Conditions (Aggregated Estimates)</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={data.regionalComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="diabetes" fill="#3b82f6" name="Diabetes" />
                    <Bar dataKey="cvd" fill="#ef4444" name="CVD" />
                    <Bar dataKey="hypertension" fill="#f59e0b" name="Hypertension" />
                  </BarChart>
                </ResponsiveContainer>
                <p className="text-sm text-slate-600 mt-3">
                  <strong>Caption:</strong> Southwest Virginia consistently shows 2-3x the disease burden compared to Northern Virginia across all major conditions.
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <h3 className="font-semibold text-slate-900 mb-2">Interpretation</h3>
                <p className="text-slate-700">
                  Geographic disparities in Virginia's chronic disease burden are stark and persistent. Rural and Appalachian districts (Crater, Cumberland Plateau, Roanoke City) experience rates 2-4 times higher than affluent Northern Virginia suburbs. This pattern reflects multiple overlapping factors: lower household incomes, reduced healthcare access, food deserts, higher smoking rates, and occupational hazards in rural areas. The consistency of these disparities across multiple conditions suggests systemic rather than disease-specific causes. The magnitude of these inequities—where Crater residents face 4x the diabetes risk of Arlington residents—represents a fundamental health equity crisis requiring urgent policy intervention.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'temporal' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Temporal Trends (2016-2023)</h2>
              <p className="text-slate-600 mb-6">Analyzing 8-year patterns reveals COVID-19 impact and recovery dynamics</p>
              
              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Virginia Statewide Trends: Major Chronic Conditions</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={data.stateTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="diabetes" stroke="#3b82f6" strokeWidth={3} name="Diabetes" />
                    <Line type="monotone" dataKey="cvd" stroke="#ef4444" strokeWidth={3} name="Cardiovascular Disease" />
                    <Line type="monotone" dataKey="copd" stroke="#10b981" strokeWidth={3} name="COPD" />
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-sm text-slate-600 mt-3">
                  <strong>Caption:</strong> Diabetes hospitalizations peaked in 2018 (1,931 per 100k), dropped sharply in 2020 (1,736), then gradually recovered to 1,800 by 2023.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">COVID-19 Impact on Diabetes Hospitalizations</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={data.covidImpact}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="rate" stroke="#3b82f6" fill="#93c5fd" name="Diabetes Rate per 100k" />
                  </AreaChart>
                </ResponsiveContainer>
                <p className="text-sm text-slate-600 mt-3">
                  <strong>Caption:</strong> The 2020 decline represents approximately 17,600 fewer diabetes hospitalizations compared to 2019—likely reflecting deferred care during the pandemic.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-900">+18.8%</div>
                  <div className="text-sm text-blue-700 mt-1">Diabetes increase 2016-2018</div>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-red-900">-9.2%</div>
                  <div className="text-sm text-red-700 mt-1">Diabetes decline in 2020</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-green-900">-49.7%</div>
                  <div className="text-sm text-green-700 mt-1">COPD decline 2016-2021</div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <h3 className="font-semibold text-slate-900 mb-2">Interpretation</h3>
                <p className="text-slate-700">
                  The temporal analysis reveals three distinct phases: (1) Pre-COVID growth (2016-2019) showing steady increases in diabetes hospitalizations, likely reflecting Virginia's aging population and obesity epidemic; (2) COVID disruption (2020-2021) with sharp declines across all conditions as patients avoided hospitals and routine care was deferred; and (3) Incomplete recovery (2022-2023) with hospitalization rates rebounding but remaining below pre-pandemic peaks. The sustained 50% COPD decline is remarkable and may reflect both reduced smoking rates and changes in care patterns. The diabetes rebound to 1,800 per 100k (still below the 2018 peak of 1,931) suggests both recovery and a potential backlog of untreated cases.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'burden' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Disease Burden Analysis</h2>
              <p className="text-slate-600 mb-6">Understanding the scale and distribution of chronic disease impact across Virginia</p>
              
              <div className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Burden Comparison: High vs. Low Impact Districts (2016 Baseline)</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={[...data.highBurdenDistricts, ...data.lowBurdenDistricts]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="district" angle={-45} textAnchor="end" height={120} interval={0} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="diabetes" fill="#3b82f6" name="Diabetes" />
                    <Bar dataKey="cvd" fill="#ef4444" name="Cardiovascular Disease" />
                  </BarChart>
                </ResponsiveContainer>
                <p className="text-sm text-slate-600 mt-3">
                  <strong>Caption:</strong> The burden gap is stark—high-burden districts show rates 300-400% higher than low-burden areas for major conditions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-red-50 rounded-lg p-6">
                  <h4 className="font-bold text-red-900 mb-3">Highest Burden Districts (2016)</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Roanoke City CVD:</span>
                      <span className="text-red-700">8,331 per 100k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Roanoke City Diabetes:</span>
                      <span className="text-red-700">4,015 per 100k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Crater Diabetes:</span>
                      <span className="text-red-700">3,563 per 100k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Cumberland Plateau COPD:</span>
                      <span className="text-red-700">2,267 per 100k</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-6">
                  <h4 className="font-bold text-green-900 mb-3">Lowest Burden Districts (2016)</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Arlington CVD:</span>
                      <span className="text-green-700">2,375 per 100k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Arlington Diabetes:</span>
                      <span className="text-green-700">899 per 100k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Fairfax Diabetes:</span>
                      <span className="text-green-700">1,001 per 100k</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Arlington COPD:</span>
                      <span className="text-green-700">422 per 100k</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-900">4.5x</div>
                  <div className="text-sm text-blue-700 mt-1">Diabetes disparity ratio (highest vs lowest district)</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-purple-900">3.5x</div>
                  <div className="text-sm text-purple-700 mt-1">CVD disparity ratio</div>
                </div>
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-orange-900">5.4x</div>
                  <div className="text-sm text-orange-700 mt-1">COPD disparity ratio</div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <h3 className="font-semibold text-slate-900 mb-2">Interpretation</h3>
                <p className="text-slate-700">
                  Virginia's chronic disease burden is highly concentrated in specific geographic areas, creating profound health inequities. The 4-5x disparities between high and low-burden districts represent tens of thousands of preventable hospitalizations and premature deaths annually. High-burden districts are characterized by rural location with limited healthcare infrastructure, lower median household incomes, older populations with limited mobility, higher rates of behavioral risk factors (smoking, physical inactivity), and historical underinvestment in public health systems. The magnitude of these disparities—where Roanoke City residents face 4.5x the diabetes risk of Arlington residents—represents a fundamental equity crisis requiring urgent policy intervention and resource reallocation.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <p className="text-sm text-slate-600">
            Dashboard created for public health analysis | Data source: Virginia Department of Health (VDH) | 35 Health Districts | 2016-2023 | Age-adjusted rates per 100,000 population
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChronicHealthDashboard;