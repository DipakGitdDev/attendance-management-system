console.log("reports.js loaded successfully");

// ===============================
// Load Report Summary
// ===============================
async function loadReportSummary() {

    const report = await getReport();

    document.getElementById("reportTotalStudents").innerText = report.totalStudents;
    document.getElementById("reportTotalTeachers").innerText = report.totalTeachers;
    document.getElementById("reportTotalAttendance").innerText = report.totalAttendance;
    document.getElementById("reportPresent").innerText = report.presentStudents;
    document.getElementById("reportAbsent").innerText = report.absentStudents;

    // Load chart here
    loadAttendanceChart(report.presentStudents, report.absentStudents);
	loadAttendanceBarChart(report.presentStudents, report.absentStudents);
}
// ===============================
// Generate Date-wise Report
// ===============================
async function generateReport() {

    let fromDate = document.getElementById("fromDate").value;
    let toDate = document.getElementById("toDate").value;

    if (fromDate === "" || toDate === "") {
        alert("Please select both dates.");
        return;
    }

    const attendanceList = await getAttendanceBetweenDates(fromDate, toDate);

    let table = document.getElementById("reportTable");
    table.innerHTML = "";

    if (!attendanceList || attendanceList.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    No records found
                </td>
            </tr>
        `;
        return;
    }

    attendanceList.forEach(attendance => {
        table.innerHTML += `
            <tr>
                <td>${attendance.id}</td>
                <td>${attendance.studentName}</td>
                <td>${attendance.course}</td>
                <td>${attendance.status === "Present" ? 1 : 0}</td>
                <td>${attendance.status === "Absent" ? 1 : 0}</td>
                <td>${attendance.status === "Present" ? "100%" : "0%"}</td>
            </tr>
        `;
    });
}

async function loadAttendanceReport() {

    const attendanceList = await getAllAttendance();

    let table = document.getElementById("reportTable");
    table.innerHTML = "";

    attendanceList.forEach(attendance => {
        table.innerHTML += `
            <tr>
                <td>${attendance.id}</td>
                <td>${attendance.studentName}</td>
                <td>${attendance.course}</td>
                <td>${attendance.status === "Present" ? 1 : 0}</td>
                <td>${attendance.status === "Absent" ? 1 : 0}</td>
                <td>${attendance.status === "Present" ? "100%" : "0%"}</td>
            </tr>
        `;
    });
}

async function exportReportPDF() {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Attendance Report", 14, 20);

    // Get rows from the visible table
    let tableRows = [];

    document.querySelectorAll("#reportTable tr").forEach(row => {

        let cells = row.querySelectorAll("td");

        if (cells.length > 0) {
            tableRows.push([
                cells[0].innerText,
                cells[1].innerText,
                cells[2].innerText,
                cells[3].innerText,
                cells[4].innerText,
                cells[5].innerText
            ]);
        }
    });

    doc.autoTable({
        head: [[
            "ID",
            "Student",
            "Course",
            "Total Present",
            "Total Absent",
            "Attendance %"
        ]],
        body: tableRows,
        startY: 30,
        theme: "grid",
        styles: {
            fontSize: 10
        }
    });

    doc.save("attendance-report.pdf");
}

function loadAttendanceChart(presentCount, absentCount) {

    const ctx = document.getElementById("attendanceChart");

    if (window.attendanceChartInstance) {
        window.attendanceChartInstance.destroy();
    }

    window.attendanceChartInstance = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Present", "Absent"],
            datasets: [{
                data: [presentCount, absentCount],
                backgroundColor: ["#2ecc71", "#e74c3c"]
            }]
        }
    });
}

function loadAttendanceBarChart(presentCount, absentCount) {

    const ctx = document.getElementById("attendanceBarChart");

    if (window.attendanceBarChartInstance) {
        window.attendanceBarChartInstance.destroy();
    }

    window.attendanceBarChartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Present", "Absent"],
            datasets: [{
                label: "Students",
                data: [presentCount, absentCount],
                backgroundColor: [
                    "#2ecc71",
                    "#e74c3c"
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function toggleReportsDarkMode() {

    document.body.classList.toggle("dark-mode");

    // Save preference
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("reportsDarkMode", "enabled");
    } else {
        localStorage.setItem("reportsDarkMode", "disabled");
    }
}

// Load saved theme
if (localStorage.getItem("reportsDarkMode") === "enabled") {
    document.body.classList.add("dark-mode");
}

loadReportSummary();
loadAttendanceReport();

