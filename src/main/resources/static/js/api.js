const API_URL = "http://localhost:8080/students";

const REPORT_API_URL = "http://localhost:8080/report";

// Get all students
async function getStudents() {

    const response = await fetch(API_URL);

    const students = await response.json();

    return students;
}

// Add Student
async function addStudent(student) {

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    });

    return await response.json();

}

// Update Student
async function updateStudent(id, student) {

    const response = await fetch(API_URL + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    });

    return await response.json();

}

// Delete Student
async function deleteStudentApi(id) {

    await fetch(API_URL + "/" + id, {

        method: "DELETE"

    });

}

// =====================================
// Teacher API
// =====================================

const TEACHER_API_URL = "http://localhost:8080/teachers";

// Get All Teachers
async function getTeachers() {

    const response = await fetch(TEACHER_API_URL);

    return await response.json();

}

// Add Teacher
async function addTeacher(teacher) {

    const response = await fetch(TEACHER_API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(teacher)

    });

    return await response.json();

}

// Update Teacher
async function updateTeacher(id, teacher) {

    const response = await fetch(TEACHER_API_URL + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(teacher)

    });

    return await response.json();

}

// Delete Teacher
async function deleteTeacherApi(id) {

    await fetch(TEACHER_API_URL + "/" + id, {

        method: "DELETE"

    });

}

// =====================================
// Attendance API
// =====================================

const ATTENDANCE_API_URL = "http://localhost:8080/attendance";

// Get All Attendance
async function getAttendance() {

    const response = await fetch(ATTENDANCE_API_URL);

    return await response.json();

}

// Add Attendance
async function addAttendance(attendance) {

    const response = await fetch(ATTENDANCE_API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(attendance)

    });

    return await response.json();

}

// Update Attendance
async function updateAttendance(id, attendance) {

    const response = await fetch(ATTENDANCE_API_URL + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(attendance)

    });

    return await response.json();

}

// Delete Attendance
async function deleteAttendanceApi(id) {

    await fetch(ATTENDANCE_API_URL + "/" + id, {

        method: "DELETE"

    });

}

// Get Attendance By Date
async function getAttendanceByDate(attendanceDate) {

    const response = await fetch(
        ATTENDANCE_API_URL + "/date/" + attendanceDate
    );

    return await response.json();

}

// Check Attendance By Student And Date
async function checkAttendance(studentName, attendanceDate) {

    const response = await fetch(

        ATTENDANCE_API_URL +
        "/check?studentName=" +
        encodeURIComponent(studentName) +
        "&attendanceDate=" +
        attendanceDate

    );

    if (response.status === 204) {
        return null;
    }

    const text = await response.text();

    if (!text) {
        return null;
    }

    return JSON.parse(text);

}

async function getReport() {

    const response = await fetch(REPORT_API_URL);

    return await response.json();

}

async function getAllAttendance() {

    const response = await fetch(ATTENDANCE_API_URL);

    return await response.json();

}

async function getAttendanceBetweenDates(fromDate, toDate) {

    const response = await fetch(
        `http://localhost:8080/attendance/report?fromDate=${fromDate}&toDate=${toDate}`
    );

    const data = await response.json();
    console.log(data);

    return data;
}