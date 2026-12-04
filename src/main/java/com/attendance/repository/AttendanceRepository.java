package com.attendance.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.attendance.entity.Attendance;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByAttendanceDate(String attendanceDate);
    
    Attendance findByStudentNameAndAttendanceDate(
            String studentName,
            String attendanceDate
    );
    
    long countByStatus(String status);

    long countByAttendanceDate(String attendanceDate);

    List<Attendance> findByAttendanceDateBetween(
            String fromDate,
            String toDate
    );

}