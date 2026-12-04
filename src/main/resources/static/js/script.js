function dashboardPage() {
    window.location.href = "dashboard.html";
}

function studentPage() {
    window.location.href = "students.html";
}

function teacherPage() {
    window.location.href = "teachers.html";
}

function attendancePage() {
    window.location.href = "attendance.html";
}

function reportPage() {
    window.location.href = "reports.html";
}

function settingPage() {
    window.location.href = "settings.html";
}

function logoutPage() {

    if (confirm("Do you want to logout?")) {

        // Remove session
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("username");
        localStorage.removeItem("fullName");

        // Redirect to login page
        window.location.replace("/login.html");
    }
}
// =============================
// Student Popup
// =============================

function openForm(){

    document.getElementById("studentPopup").style.display="flex";

}

function closeForm(){

    document.getElementById("studentPopup").style.display="none";

}

    
let studentId = 2;

let currentRow = null;
let editMode = false;

async function saveStudent() {

    let name = document.getElementById("studentName").value;
    let email = document.getElementById("studentEmail").value;
    let course = document.getElementById("studentCourse").value;
    let rollNumber = document.getElementById("studentRoll").value;
    let phoneNumber = document.getElementById("studentPhone").value;

    if (name == "" || email == "" || course == "") {
        alert("Please fill all required fields.");
        return;
    }

    const student = {
        name: name,
        email: email,
        course: course,
        rollNumber: rollNumber,
        phoneNumber: phoneNumber
    };

    if (editMode) {

        const id = currentRow.cells[0].innerText;

        await updateStudent(id, student);

        alert("Student Updated Successfully!");

        editMode = false;
        currentRow = null;

        document.getElementById("saveButton").innerText = "Save";

    } else {

        await addStudent(student);

        alert("Student Added Successfully!");

    }

    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";
    document.getElementById("studentCourse").value = "";
    document.getElementById("studentRoll").value = "";
    document.getElementById("studentPhone").value = "";

    closeForm();

    loadStudents();

}
async function deleteStudent(button) {

    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
        return;
    }

    const row = button.parentElement.parentElement;

    const id = row.cells[0].innerText;

    await deleteStudentApi(id);

    alert("Student Deleted Successfully!");

    loadStudents();

}

function editStudent(button) {

    currentRow = button.parentElement.parentElement;

    document.getElementById("studentName").value = currentRow.cells[1].innerText;
    document.getElementById("studentEmail").value = currentRow.cells[2].innerText;
    document.getElementById("studentCourse").value = currentRow.cells[3].innerText;

    // Roll Number and Phone are not displayed in the table,
    // so keep them empty for now.
    document.getElementById("studentRoll").value = "";
    document.getElementById("studentPhone").value = "";

    editMode = true;

    document.getElementById("saveButton").innerText = "Update";

    openForm();

}
// ============================
// Search Student
// ============================

function searchStudent(){

    let input = document.getElementById("searchStudent").value.toLowerCase();

    let rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(function(row){

        let name = row.cells[1].innerText.toLowerCase();

        let email = row.cells[2].innerText.toLowerCase();

        let course = row.cells[3].innerText.toLowerCase();

        if(

            name.includes(input) ||

            email.includes(input) ||

            course.includes(input)

        ){

            row.style.display="";

        }

        else{

            row.style.display="none";

        }

    });

}

// ====================================
// Teacher CRUD
// ====================================

let teacherId = 3;

let currentTeacherRow = null;

let teacherEditMode = false;

// Open Popup

function openTeacherForm(){

    document.getElementById("teacherPopup").style.display="flex";

}

// Close Popup

function closeTeacherForm(){

    document.getElementById("teacherPopup").style.display="none";

}

// Save Teacher

async function saveTeacher() {

    let name = document.getElementById("teacherName").value;
    let email = document.getElementById("teacherEmail").value;
    let subject = document.getElementById("teacherSubject").value;
    let phoneNumber = document.getElementById("teacherPhone").value;

    if (name == "" || email == "" || subject == "") {
        alert("Please fill all fields.");
        return;
    }

    const teacher = {
        name: name,
        email: email,
        subject: subject,
        phoneNumber: phoneNumber
    };

    if (teacherEditMode) {

        const id = currentTeacherRow.cells[0].innerText;

        await updateTeacher(id, teacher);

        alert("Teacher Updated Successfully!");

        teacherEditMode = false;
        currentTeacherRow = null;

    } else {

        await addTeacher(teacher);

        alert("Teacher Added Successfully!");

    }

    document.getElementById("teacherName").value = "";
    document.getElementById("teacherEmail").value = "";
    document.getElementById("teacherSubject").value = "";
    document.getElementById("teacherPhone").value = "";

    closeTeacherForm();

    loadTeachers();

}

// Delete Teacher

async function deleteTeacher(button) {

    let confirmDelete = confirm("Are you sure you want to delete this teacher?");

    if (!confirmDelete) {
        return;
    }

    const row = button.parentElement.parentElement;

    const id = row.cells[0].innerText;

    await deleteTeacherApi(id);

    alert("Teacher Deleted Successfully!");

    loadTeachers();

}

// Edit Teacher

function editTeacher(button) {

    currentTeacherRow = button.parentElement.parentElement;

    document.getElementById("teacherName").value = currentTeacherRow.cells[1].innerText;
    document.getElementById("teacherEmail").value = currentTeacherRow.cells[2].innerText;
    document.getElementById("teacherSubject").value = currentTeacherRow.cells[3].innerText;

    // Phone number is not displayed in the table yet
    document.getElementById("teacherPhone").value = "";

    teacherEditMode = true;

    openTeacherForm();

}
// ================================
// Attendance
// ================================

async function saveAttendance() {

    let attendanceDate = document.getElementById("attendanceDate").value;

    if (attendanceDate == "") {
        alert("Please select attendance date.");
        return;
    }

    let rows = document.querySelectorAll("#attendanceTable tr");

    for (let row of rows) {

        let studentName = row.cells[1].innerText;
        let course = row.cells[2].innerText;
        let status = row.querySelector(".attendanceStatus").value;

        const attendance = {
            studentName: studentName,
            course: course,
            attendanceDate: attendanceDate,
            status: status
        };

        // Check if attendance already exists
        const existingAttendance = await checkAttendance(
            studentName,
            attendanceDate
        );

        if (existingAttendance && existingAttendance.id) {

            await updateAttendance(
                existingAttendance.id,
                attendance
            );

        } else {

            await addAttendance(attendance);

        }

    }

    alert("Attendance Saved Successfully!");

    loadAttendance();

}
// =============================
// Attendance Summary
// =============================

function markAllPresent(){

    let status=document.querySelectorAll(".attendanceStatus");

    status.forEach(function(item){

        item.value="Present";

    });

    updateAttendanceSummary();

}

function markAllAbsent(){

    let status=document.querySelectorAll(".attendanceStatus");

    status.forEach(function(item){

        item.value="Absent";

    });

    updateAttendanceSummary();

}

function updateAttendanceSummary() {

    // If this is not the Attendance page, do nothing
    if (
        !document.getElementById("presentCount") ||
        !document.getElementById("absentCount") ||
        !document.getElementById("attendancePercentage")
    ) {
        return;
    }

    let status = document.querySelectorAll(".attendanceStatus");

    let present = 0;
    let absent = 0;

    status.forEach(function(item){

        if(item.value == "Present"){
            present++;
        }else{
            absent++;
        }

    });

    let total = present + absent;

    let percentage = total == 0 ? 0 : ((present / total) * 100).toFixed(0);

    document.getElementById("presentCount").innerText = present;
    document.getElementById("absentCount").innerText = absent;
    document.getElementById("attendancePercentage").innerText = percentage + "%";

}

// Update Attendance Summary only on attendance page

if (document.getElementById("presentCount")) {

    document.querySelectorAll(".attendanceStatus").forEach(function(item){

        item.addEventListener("change", updateAttendanceSummary);

    });

    updateAttendanceSummary();

}

// ===============================
// Reports
// ===============================

function generateReport(){

    let from=document.getElementById("fromDate").value;

    let to=document.getElementById("toDate").value;

    if(from=="" || to==""){

        alert("Please select both dates.");

        return;

    }

    alert("Report Generated Successfully!");

}

// ==========================
// Settings
// ==========================

function saveSettings(){

    alert("Settings Saved Successfully!");

}

// ===============================
// Load Students from Database
// ===============================

async function loadStudents() {

    const students = await getStudents();

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
			<td>
			    <button class="edit-btn" onclick="editStudent(this)">Edit</button>
			    <button class="delete-btn" onclick="deleteStudent(this)">Delete</button>
			</td>
            </td>
        </tr>
        `;

    });

}


async function loadStudentsForAttendance() {

    const students = await getStudents();

    let table = document.getElementById("attendanceTable");

    if (!table) return;

    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>
                <select class="attendanceStatus">
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                </select>
            </td>
        </tr>
        `;

    });

    updateAttendanceSummary();

}

// ===============================
// Load Teachers from Database
// ===============================

async function loadTeachers() {

    const teachers = await getTeachers();

    let table = document.getElementById("teacherTable");

    if (!table) return;

    table.innerHTML = "";

    teachers.forEach(teacher => {

        table.innerHTML += `
        <tr>
            <td>${teacher.id}</td>
            <td>${teacher.name}</td>
            <td>${teacher.email}</td>
            <td>${teacher.subject}</td>
            <td>
                <button class="edit-btn" onclick="editTeacher(this)">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteTeacher(this)">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

}

// ===============================
// Load Attendance from Database
// ===============================

// ===============================
// Load Attendance by Selected Date
// ===============================

async function loadAttendance() {

    let attendanceDate = document.getElementById("attendanceDate").value;

    if (attendanceDate == "") {
        return;
    }

    const attendanceList = await getAttendanceByDate(attendanceDate);

    let table = document.getElementById("attendanceTable");

    if (!table) return;

    table.innerHTML = "";

    attendanceList.forEach(attendance => {

        table.innerHTML += `
        <tr>
            <td>${attendance.id}</td>
            <td>${attendance.studentName}</td>
            <td>${attendance.course}</td>
            <td>
                <select class="attendanceStatus">
                    <option value="Present"
                        ${attendance.status == "Present" ? "selected" : ""}>
                        Present
                    </option>

                    <option value="Absent"
                        ${attendance.status == "Absent" ? "selected" : ""}>
                        Absent
                    </option>
                </select>
            </td>
        </tr>
        `;

    });

    updateAttendanceSummary();

}

// ===============================
// Show Logged-in User Full Name
// ===============================


if (fullName && document.getElementById("welcomeUser")) {
    document.getElementById("welcomeUser").innerText =
        "Welcome, " + fullName;
}

// ===============================
// Show Logged-in User Full Name
// ===============================

window.addEventListener("DOMContentLoaded", function () {

    const fullName = localStorage.getItem("fullName");

    const welcomeElement = document.getElementById("welcomeUser");

    if (fullName && welcomeElement) {
        welcomeElement.innerText = "Welcome, " + fullName;
    }
});

 	