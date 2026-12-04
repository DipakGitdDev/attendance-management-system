console.log("attendance.js loaded");

async function loadAttendance() {

    const response = await fetch("http://localhost:8080/attendance");
    const attendanceList = await response.json();

    console.log(attendanceList);

    let table = document.getElementById("attendanceTable");

    table.innerHTML = "";

    attendanceList.forEach(attendance => {

        let row = `
            <tr>
                <td>${attendance.id}</td>
                <td>${attendance.studentName}</td>
                <td>${attendance.course}</td>
                <td>${attendance.attendanceDate}</td>
                <td>${attendance.status}</td>
            </tr>
        `;

        table.insertAdjacentHTML("beforeend", row);
    });
}

window.onload = loadAttendance;