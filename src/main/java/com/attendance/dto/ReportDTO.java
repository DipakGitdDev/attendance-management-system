package com.attendance.dto;

public class ReportDTO {

    private long totalStudents;

    private long totalTeachers;

    private long totalAttendance;

    private long presentStudents;

    private long absentStudents;

    public ReportDTO() {
    }

    public ReportDTO(long totalStudents,
                     long totalTeachers,
                     long totalAttendance,
                     long presentStudents,
                     long absentStudents) {

        this.totalStudents = totalStudents;
        this.totalTeachers = totalTeachers;
        this.totalAttendance = totalAttendance;
        this.presentStudents = presentStudents;
        this.absentStudents = absentStudents;

    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalTeachers() {
        return totalTeachers;
    }

    public void setTotalTeachers(long totalTeachers) {
        this.totalTeachers = totalTeachers;
    }

    public long getTotalAttendance() {
        return totalAttendance;
    }

    public void setTotalAttendance(long totalAttendance) {
        this.totalAttendance = totalAttendance;
    }

    public long getPresentStudents() {
        return presentStudents;
    }

    public void setPresentStudents(long presentStudents) {
        this.presentStudents = presentStudents;
    }

    public long getAbsentStudents() {
        return absentStudents;
    }

    public void setAbsentStudents(long absentStudents) {
        this.absentStudents = absentStudents;
    }

}