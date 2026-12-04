package com.attendance.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.attendance.entity.Attendance;
import com.attendance.service.AttendanceService;

@RestController
@RequestMapping("/attendance")
@CrossOrigin("*")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    // Add Attendance
    @PostMapping
    public Attendance saveAttendance(@RequestBody Attendance attendance) {
        return attendanceService.saveAttendance(attendance);
    }

    // Get All Attendance
    @GetMapping
    public List<Attendance> getAllAttendance() {
        return attendanceService.getAllAttendance();
    }
    
 // Check Attendance By Student And Date
    @GetMapping("/check")
    public ResponseEntity<Attendance> checkAttendance(
            @RequestParam String studentName,
            @RequestParam String attendanceDate) {

        Attendance attendance =
                attendanceService.getAttendanceByStudentAndDate(
                        studentName,
                        attendanceDate
                );

        if (attendance == null) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.ok(attendance);

    }
    
    @GetMapping("/date/{attendanceDate}")
    public List<Attendance> getAttendanceByDate(@PathVariable String attendanceDate) {
        return attendanceService.getAttendanceByDate(attendanceDate);
    }
    
    @GetMapping("/report")
    public List<Attendance> getAttendanceBetweenDates(
            @RequestParam String fromDate,
            @RequestParam String toDate) {

        return attendanceService.getAttendanceBetweenDates(
                fromDate,
                toDate
        );

    }

    // Get Attendance By ID
    @GetMapping("/{id}")
    public Attendance getAttendanceById(@PathVariable Long id) {
        return attendanceService.getAttendanceById(id);
    }

    // Update Attendance
    @PutMapping("/{id}")
    public Attendance updateAttendance(@PathVariable Long id,
                                       @RequestBody Attendance attendance) {
        attendance.setId(id);
        return attendanceService.updateAttendance(attendance);
    }

    // Delete Attendance
    @DeleteMapping("/{id}")
    public String deleteAttendance(@PathVariable Long id) {
        attendanceService.deleteAttendance(id);
        return "Attendance Deleted Successfully";
    }
}