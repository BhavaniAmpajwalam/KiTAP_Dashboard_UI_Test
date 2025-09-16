
import ProjectSummary from './SummaryData';
import TestDataAnalytics from './TestDataAnalytics';
import ProjectData from './ProjectsData';
import {  Box } from '@mui/material';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
const weeklyTestData = [
    {
        date: "2025-09-01",
        testCreation: {
            plannedTestCases: { Web: 120, SAP: 300, Salesforce: 80 },
            authoredTestCases: { Web: 240, SAP: 500, Salesforce: 100 }
        },
        testExecution: {
            passed: { Web: 200, SAP: 420, Salesforce: 100 },
            failed: { Web: 20, SAP: 40, Salesforce: 20 },
            notExecuted: { Web: 20, SAP: 40, Salesforce: 10 }
        }
    },
    {
        date: "2025-09-02",
        testCreation: {
            plannedTestCases: { Web: 140, SAP: 280, Salesforce: 100 },
            authoredTestCases: { Web: 260, SAP: 490, Salesforce: 110 }
        },
        testExecution: {
            passed: { Web: 220, SAP: 400, Salesforce: 90 },
            failed: { Web: 10, SAP: 30, Salesforce: 10 },
            notExecuted: { Web: 30, SAP: 60, Salesforce: 10 }
        }
    },
    {
        date: "2025-09-03",
        testCreation: {
            plannedTestCases: { Web: 130, SAP: 260, Salesforce: 90 },
            authoredTestCases: { Web: 250, SAP: 480, Salesforce: 120 }
        },
        testExecution: {
            passed: { Web: 210, SAP: 410, Salesforce: 100 },
            failed: { Web: 15, SAP: 25, Salesforce: 15 },
            notExecuted: { Web: 25, SAP: 45, Salesforce: 5 }
        }
    },
    {
        date: "2025-09-04",
        testCreation: {
            plannedTestCases: { Web: 160, SAP: 270, Salesforce: 110 },
            authoredTestCases: { Web: 270, SAP: 500, Salesforce: 130 }
        },
        testExecution: {
            passed: { Web: 230, SAP: 420, Salesforce: 110 },
            failed: { Web: 20, SAP: 40, Salesforce: 10 },
            notExecuted: { Web: 20, SAP: 40, Salesforce: 10 }
        }
    },
    {
        date: "2025-09-05",
        testCreation: {
            plannedTestCases: { Web: 150, SAP: 290, Salesforce: 100 },
            authoredTestCases: { Web: 260, SAP: 510, Salesforce: 120 }
        },
        testExecution: {
            passed: { Web: 220, SAP: 430, Salesforce: 100 },
            failed: { Web: 15, SAP: 35, Salesforce: 10 },
            notExecuted: { Web: 25, SAP: 45, Salesforce: 10 }
        }
    },
    {
        date: "2025-09-06",
        testCreation: {
            plannedTestCases: { Web: 140, SAP: 280, Salesforce: 90 },
            authoredTestCases: { Web: 250, SAP: 490, Salesforce: 110 }
        },
        testExecution: {
            passed: { Web: 210, SAP: 410, Salesforce: 90 },
            failed: { Web: 20, SAP: 30, Salesforce: 10 },
            notExecuted: { Web: 20, SAP: 50, Salesforce: 10 }
        }
    },
    {
        date: "2025-09-07",
        testCreation: {
            plannedTestCases: { Web: 130, SAP: 270, Salesforce: 100 },
            authoredTestCases: { Web: 240, SAP: 500, Salesforce: 120 }
        },
        testExecution: {
            passed: { Web: 200, SAP: 420, Salesforce: 100 },
            failed: { Web: 10, SAP: 40, Salesforce: 10 },
            notExecuted: { Web: 30, SAP: 40, Salesforce: 10 }
        }
    }
];
const projectsDataOverview = [
    {
        name: "AUT - Ind-01",
        coverage: "200%",
        successRate: "87.5%",
        testCreation: {
            plannedTestCases: 125,
            authoredTestCases: 250
        },
        testExecution: {
            passed: 5,
            failed: 5,
            notExecuted: 10
        }
    },
    {
        name: "Folder_Ind_01",
        coverage: "200%",
        successRate: "87.5%",
        noOfAUTS: 1,
        testCreation: {
            plannedTestCases: 125,
            authoredTestCases: 250
        },
        testExecution: {
            passed: 5,
            failed: 5,
            notExecuted: 10
        }
    },
    {
        name: "AUT - Ind-02",
        coverage: "200%",
        successRate: "87.5%",
        testCreation: {
            plannedTestCases: 125,
            authoredTestCases: 250
        },
        testExecution: {
            passed: 5,
            failed: 5,
            notExecuted: 10
        }
    },
    {
        name: "Folder_Ind_02",
        coverage: "200%",
        successRate: "87.5%",
        noOfAUTS: 1,
        testCreation: {
            plannedTestCases: 125,
            authoredTestCases: 250
        },
        testExecution: {
            passed: 5,
            failed: 5,
            notExecuted: 10
        }
    }
];

const Dashboard = () => {
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);
    const [filteredData, setFilteredData] = useState([]);
    const [filterFlag, setFilterFlag] = useState(false);

    const handleFilter = () => {
        if (filterFlag && fromDate && toDate) {
            const from = dayjs(fromDate).format("YYYY-MM-DD");
            const to = dayjs(toDate).format("YYYY-MM-DD");
            const result = weeklyTestData.filter(item => item.date >= from && item.date <= to);
            setFilteredData(result);
        } else if (!filterFlag) {
            setFilteredData(weeklyTestData.slice(0, 3));
        }
    };

    useEffect(() => {
        handleFilter();
    }, [filterFlag, fromDate, toDate]);

    return (
        <Box>
            <ProjectSummary
                fromDate={fromDate}
                setFromDate={setFromDate}
                toDate={toDate}
                setToDate={setToDate}
                setFilterFlag={setFilterFlag}
            />
            <TestDataAnalytics data={filteredData} />
            <ProjectData  projectsDataOverview={projectsDataOverview}/>
        </Box>
    );
};
export default Dashboard;