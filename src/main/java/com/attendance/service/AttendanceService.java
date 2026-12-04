package com.attendance.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.attendance.entity.Attendance;
import com.attendance.repository.AttendanceRepository;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    // Save Attendance
    public Attendance saveAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    // Get All Attendance
    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }
    
    public List<Attendance> getAttendanceByDate(String attendanceDate) {
        return attendanceRepository.findByAttendanceDate(attendanceDate);
    }
    
    public List<Attendance> getAttendanceBetweenDates(
            String fromDate,
            String toDate) {

        return attendanceRepository.findByAttendanceDateBetween(
                fromDate,
                toDate
        );

    }
    
 // Get Attendance By Student Name And Date
    public Attendance getAttendanceByStudentAndDate(
            String studentName,
            String attendanceDate) {

        return attendanceRepository.findByStudentNameAndAttendanceDate(
                studentName,
                attendanceDate
        );

    }	

    // Get Attendance By ID
    public Attendance getAttendanceById(Long id) {
        return attendanceRepository.findById(id).orElse(null);
    }

    // Update Attendance
    public Attendance updateAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    // Delete Attendance
    public void deleteAttendance(Long id) {
        attendanceRepository.deleteById(id);
    }
}