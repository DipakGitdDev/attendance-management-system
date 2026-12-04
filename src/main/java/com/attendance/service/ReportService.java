package com.attendance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.attendance.dto.ReportDTO;
import com.attendance.repository.AttendanceRepository;
import com.attendance.repository.StudentRepository;
import com.attendance.repository.TeacherRepository;

@Service
public class ReportService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private TeacherRepository teacherRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    public ReportDTO getReport() {

        long totalStudents = studentRepository.count();

        long totalTeachers = teacherRepository.count();

        long totalAttendance = attendanceRepository.count();

        long presentStudents =
                attendanceRepository.countByStatus("Present");

        long absentStudents =
                attendanceRepository.countByStatus("Absent");

        return new ReportDTO(
                totalStudents,
                totalTeachers,
                totalAttendance,
                presentStudents,
                absentStudents
        );

    }

}