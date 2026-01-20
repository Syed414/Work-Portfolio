// ADO Work Items Data
const adoData = [
    { id: "4204497", type: "User Story", title: "Add New Success Screen for IDScan DIY Workflow on Different Mobile Devices", state: "Resolved", tags: "" },
    { id: "4326028", type: "Feature", title: "Ping Directory Backup", state: "Closed", tags: "" },
    { id: "4369819", type: "User Story", title: "POA and CIAM support story", state: "Closed", tags: "" },
    { id: "4370112", type: "Feature", title: "Ping directory : Support Dev , QA , LNP for partner integration", state: "Closed", tags: "" },
    { id: "4396294", type: "Feature", title: "Sprint 101 - Miscellaneous", state: "Closed", tags: "" },
    { id: "4467206", type: "User Story", title: "SonarQube Code Coverage API", state: "Closed", tags: "" },
    { id: "4484535", type: "User Story", title: "Bug fixes - Active and new bugs", state: "Closed", tags: "" },
    { id: "4484577", type: "User Story", title: "Ping On Azure Support Task", state: "Closed", tags: "" },
    { id: "4506466", type: "User Story", title: "Ping On Azure Support Task", state: "Closed", tags: "" },
    { id: "4508143", type: "User Story", title: "Bug fixes - Active and new bugs", state: "Closed", tags: "" },
    { id: "4551170", type: "User Story", title: "Capture reporting data and powerbi final reports", state: "Closed", tags: "" },
    { id: "4551173", type: "Task", title: "Capture reporting data and powerbi final reports", state: "Closed", tags: "" },
    { id: "4551260", type: "User Story", title: "Support task", state: "Closed", tags: "" },
    { id: "4570114", type: "User Story", title: "Integrate DIYRT IDScan Logs with Power BI Dashboard", state: "Closed", tags: "" },
    { id: "4570115", type: "Task", title: "Integrate DIYRT IDScan Logs with Power BI Dashboard", state: "Closed", tags: "" },
    { id: "4570163", type: "User Story", title: "Support Task and Bug fixes", state: "Closed", tags: "" },
    { id: "4570166", type: "Task", title: "Support Task and Bug fixes", state: "Closed", tags: "" },
    { id: "4570200", type: "User Story", title: "Ping directory upgrade support and documentation in QA", state: "Closed", tags: "" },
    { id: "4570201", type: "Task", title: "Ping directory upgrade support and documentation in QA", state: "Closed", tags: "" },
    { id: "4596177", type: "User Story", title: "Support task and Bug fixes", state: "Closed", tags: "" },
    { id: "4596179", type: "Task", title: "Support task and Bug fixes", state: "Closed", tags: "" },
    { id: "4598125", type: "User Story", title: "Integrate Datadog Monitoring with Windows-based Function Apps", state: "Closed", tags: "" },
    { id: "4598126", type: "Task", title: "Integrate Datadog Monitoring with Windows-based Function Apps", state: "Closed", tags: "" },
    { id: "4598145", type: "User Story", title: "Collect and Analyze Telemetry Data for EEP Orchestrator Function App", state: "Closed", tags: "" },
    { id: "4598148", type: "Task", title: "Collect and Analyze Telemetry Data for EEP Orchestrator Function App", state: "Closed", tags: "" },
    { id: "4598579", type: "Task", title: "PingDirectory Upgrade Understanding and documentation", state: "Closed", tags: "" },
    { id: "4598629", type: "User Story", title: "Enable Ping Fed access for team members in DEV and QA", state: "Closed", tags: "" },
    { id: "4598630", type: "Task", title: "Enable Ping Fed access for team members in DEV and QA", state: "Closed", tags: "" },
    { id: "4598656", type: "User Story", title: "PingDirectory Upgrade Understanding and documentation", state: "Closed", tags: "" },
    { id: "4619926", type: "User Story", title: "PingDirectory Upgrade Understanding and documentation", state: "Closed", tags: "" },
    { id: "4621202", type: "Task", title: "Support task and bug fixes", state: "Closed", tags: "" },
    { id: "4621205", type: "User Story", title: "Support task and bug fixes", state: "Closed", tags: "" },
    { id: "4621950", type: "User Story", title: "PD upgrade QA", state: "Closed", tags: "" },
    { id: "4621952", type: "Task", title: "PD upgrade QA", state: "Closed", tags: "" },
    { id: "4622009", type: "User Story", title: "PD upgrade LNP", state: "Closed", tags: "" },
    { id: "4622011", type: "Task", title: "PD upgrade LNP", state: "Closed", tags: "" },
    { id: "4622049", type: "User Story", title: "Functional Testing of Function CircuitBreaker Function app", state: "Closed", tags: "" },
    { id: "4622051", type: "Task", title: "Functional Testing of Function CircuitBreaker Function app", state: "Closed", tags: "" },
    { id: "4622167", type: "Feature", title: "PingDirectory 10.3 Upgrade QA and production", state: "Closed", tags: "" },
    { id: "4655613", type: "Task", title: "CIAM QA Full Regression - Set 3", state: "Closed", tags: "" },
    { id: "4655617", type: "User Story", title: "CIAM QA Full Regression - Set 3", state: "Closed", tags: "Regression Test" },
    { id: "4661746", type: "User Story", title: "Integrate Launch darkly flag the OMSA integration", state: "Closed", tags: "" },
    { id: "4661752", type: "Task", title: "Integrate LaunchDarkly  flag the OMSA integration", state: "Closed", tags: "" },
    { id: "4662102", type: "Task", title: "Support Task and bug fixes", state: "Closed", tags: "" },
    { id: "4662108", type: "User Story", title: "Support Task and bug fixes", state: "Closed", tags: "" },
    { id: "4664490", type: "User Story", title: "Accommodating the changes in other Micro apps", state: "Closed", tags: "" },
    { id: "4664491", type: "Task", title: "Accommodating the changes in other Micro apps", state: "Closed", tags: "" },
    { id: "4688452", type: "Test Case", title: "QR Code App_SpruceAccountRegistration_Verify LD flag [enable-spruce-omsa-update]", state: "Design", tags: "Tc-CIAM; Tc-Positive; Tc-QRSpruce_RetailAPI; Tc-Regression; Tc-SpruceWebApp" },
    { id: "4700144", type: "User Story", title: "Audit & Reporting – Log ID.me non-PII data", state: "Closed", tags: "" },
    { id: "4700146", type: "Task", title: "Audit & Reporting – Log ID.me non-PII data", state: "Closed", tags: "" },
    { id: "4700150", type: "User Story", title: "DB Changes for Audit and Reporting", state: "Closed", tags: "" },
    { id: "4700151", type: "Task", title: "DB Changes for Audit and Reporting", state: "Closed", tags: "" },
    { id: "4700173", type: "User Story", title: "Email Notification (General – Linked with ID.me for CA, Login)", state: "Closed", tags: "" },
    { id: "4700174", type: "Task", title: "Email Notification (General – Linked with ID.me for CA, Login)", state: "Closed", tags: "" },
    { id: "4703122", type: "User Story", title: "Adaptor and UI vulnerabilties fixes", state: "Closed", tags: "" },
    { id: "4703125", type: "Task", title: "Adaptor and UI vulnerabilties fixes", state: "Closed", tags: "" },
    { id: "4703179", type: "Task", title: "Support Activities - Ping Directory QA Upgrade and PD Learning", state: "Closed", tags: "" },
    { id: "4703180", type: "User Story", title: "Support Activities - Ping Directory QA Upgrade and PD Learning", state: "Closed", tags: "" },
    { id: "4710546", type: "Bug", title: "OMBA Update: Content Issue seen in OMBA update prompt page", state: "Closed", tags: "CIAM QA Bug" },
    { id: "4740451", type: "User Story", title: "Database Schema and Procedure Changes to Accommodate DataDome Response", state: "Closed", tags: "" },
    { id: "4740455", type: "Task", title: "Database Schema and Procedure Changes to Accommodate DataDome Response", state: "Closed", tags: "" },
    { id: "4740915", type: "User Story", title: "QA regression: Create Accout, Login Sanity, Nudata, CIAM Service", state: "Closed", tags: "" },
    { id: "4740917", type: "Task", title: "QA regression: Create Accout, Login Sanity, Nudata, CIAM Service", state: "Closed", tags: "" },
    { id: "4740934", type: "User Story", title: "PD Setup", state: "Closed", tags: "" },
    { id: "4740937", type: "Task", title: "PD Setup", state: "Closed", tags: "" },
    { id: "4740958", type: "User Story", title: "International Mobile Library JS Integration", state: "Closed", tags: "" },
    { id: "4740959", type: "Task", title: "International Mobile Library JS Integration", state: "Closed", tags: "" },
    { id: "4740961", type: "User Story", title: "International Country Code Implementation in Adaptor Template", state: "Closed", tags: "" },
    { id: "4740964", type: "Task", title: "International Country Code Implementation in Adaptor Template", state: "Closed", tags: "" },
    { id: "4740972", type: "User Story", title: "Mobile Number Validator implementation", state: "Closed", tags: "" },
    { id: "4740973", type: "Task", title: "Mobile Number Validator implementation", state: "Closed", tags: "" },
    { id: "4783720", type: "User Story", title: "API Integration for Multiple Account Listing", state: "Closed", tags: "" },
    { id: "4783739", type: "Task", title: "Implement Multiple Account Listing API", state: "Closed", tags: "" },
    { id: "4784539", type: "User Story", title: "Create Mobile OOB validation API changes", state: "Closed", tags: "" },
    { id: "4784540", type: "Task", title: "Create Mobile OOB validation API changes", state: "Closed", tags: "" },
    { id: "4784839", type: "User Story", title: "Review and Fix Basic Authentication bug", state: "New", tags: "" },
    { id: "4784840", type: "Task", title: "Review and fix Basic Authentication", state: "New", tags: "" },
    { id: "4785464", type: "User Story", title: "QA Validation - [AppSecurityDetail] origin column", state: "Closed", tags: "FunctionalTest" },
    { id: "4785467", type: "Task", title: "QA Validation - [AppSecurityDetail] origin column", state: "Closed", tags: "" },
    { id: "4785473", type: "User Story", title: "QA regression - Set 1", state: "Closed", tags: "Regression Test" },
    { id: "4785474", type: "Task", title: "QA regression - Set 1", state: "Closed", tags: "" },
    { id: "4817359", type: "User Story", title: "Sprint-wise regression - Set 1", state: "Closed", tags: "Regression Test" },
    { id: "4817377", type: "Task", title: "Sprint-wise regression - Set 1", state: "Closed", tags: "" },
    { id: "4817438", type: "User Story", title: "Mobile-Based Account Verification", state: "New", tags: "" },
    { id: "4817578", type: "Task", title: "Build Mobile Verification UI", state: "New", tags: "Forms; Frontend; MobileVerification; UI" },
    { id: "4817767", type: "Task", title: "Mobile availability based logic handling", state: "New", tags: "" },
    { id: "4817949", type: "Task", title: "Support task and bug fixes", state: "Closed", tags: "" },
    { id: "4817953", type: "User Story", title: "Support task and bug fixes", state: "Active", tags: "" },
    { id: "4837432", type: "User Story", title: "Procedure changes to fetch IPQS score and Procedure Integration", state: "Active", tags: "" },
    { id: "4837433", type: "Task", title: "Procedure changes to fetch IPQS score and Procedure Integration", state: "Active", tags: "" },
    { id: "4837436", type: "User Story", title: "Logic to route the user to IDScan from Create Account", state: "Active", tags: "" },
    { id: "4837439", type: "Task", title: "Logic to route the user to IDScan from Create Account", state: "Active", tags: "" },
    { id: "4837448", type: "User Story", title: "Handle Temp account for IsIDScanRequired users", state: "Active", tags: "" },
    { id: "4837451", type: "Task", title: "Handle Temp account for IsIDScanRequired users", state: "Active", tags: "" },
    { id: "4845863", type: "User Story", title: "Implement Control Variant: Render Baseline Fields Only", state: "New", tags: "" },
    { id: "4845868", type: "User Story", title: "IDScan: MobWeb/Mob App: Status not updating in Database table after Hard Fail", state: "New", tags: "" },
    { id: "4845870", type: "Task", title: "IDScan: MobWeb/Mob App: Status not updating in Database table after Hard Fail", state: "New", tags: "" },
    { id: "4846026", type: "Feature", title: "Sprint 114 - Miscellaneous", state: "New", tags: "" },
    { id: "4846031", type: "User Story", title: "Production monitoring and support", state: "New", tags: "" },
    { id: "4846032", type: "Task", title: "Production monitoring and support", state: "New", tags: "" },
    { id: "4846119", type: "User Story", title: "Transition and KT", state: "New", tags: "" },
    { id: "4846120", type: "Task", title: "Transition and KT", state: "New", tags: "" }
];

// Skills Data for Radar Chart
const skillsData = {
    labels: ['ASP.NET', 'Azure', 'PingDirectory', 'SQL', 'DevOps', 'Linux', 'Angular', 'Java'],
    datasets: [{
        label: 'Skill Level',
        data: [95, 90, 88, 85, 85, 82, 75, 65],
        backgroundColor: 'rgba(0, 102, 204, 0.2)',
        borderColor: 'rgba(0, 102, 204, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(0, 102, 204, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(0, 102, 204, 1)'
    }]
};

// OKR Data
const okrData = [
    {
        id: 1,
        title: "Automation & Effort Savings",
        progress: 75,
        objective: "Propose at least 1 idea per quarter for effort savings/automation in KTLO and >50% implemented and presented in leads meeting.",
        achievements: [
            { date: "August 2025", description: "Implemented AI Code Review Tool", status: "completed" },
            { date: "October 2025", description: "Integrated SonarQube MCP Server with VSCode", status: "completed" },
            { date: "Current", description: "Enhancing End-to-End Workflow Organization-wide using AI", status: "in-progress" }
        ]
    },
    {
        id: 2,
        title: "Product/KTLO Innovation",
        progress: 100,
        objective: "Propose at least 1 idea per quarter for product/KTLO and 50% implemented working with tech manager and product manager.",
        achievements: [
            { date: "September 2025", description: "Presented AI Code Review Tool idea in leads meeting", status: "completed" },
            { date: "October 2025", description: "Presented Code Review Tool Implementation results", status: "completed" }
        ]
    },
    {
        id: 3,
        title: "Hackathon & R&D Labs",
        progress: 50,
        objective: "Participate in Hackathon/R&D labs to deliver >1 R&D/hackathon ideas beyond regular product delivery.",
        achievements: [
            { date: "AI Fest Hackathon", description: "Building MCP Server from Scratch", status: "in-progress" }
        ]
    }
];

// Certifications Data
const certificationsData = {
    completed: [
        {
            name: "Microsoft Azure Fundamentals",
            code: "AZ-900",
            issuer: "Microsoft",
            icon: "fab fa-microsoft"
        }
    ],
    inProgress: [
        {
            name: "Azure AI Engineer Associate",
            code: "AI-102",
            issuer: "Microsoft",
            icon: "fas fa-brain",
            progress: 60
        },
        {
            name: "HashiCorp Terraform Associate",
            code: "Terraform",
            issuer: "HashiCorp",
            icon: "fas fa-cubes",
            progress: 40
        }
    ]
};

// Export data for use in script.js
window.portfolioData = {
    adoData,
    skillsData,
    okrData,
    certificationsData
};
