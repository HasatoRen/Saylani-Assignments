var name = prompt("Enter your Name: ");
var eng = +prompt("Enter your Marks of Subject English(100): ");
var math = +prompt("Enter your Marks of Subject Mathematics(100): ");
var isl = +prompt("Enter your Marks of Subject Islamiat(50): ");
var bio = +prompt("Enter your Marks of Subject Biology(100): ");
var cs = +prompt("Enter your Marks of Subject Computer Science(100): ");

var totalMarks = eng + math + isl + bio + cs;
var percentage = (totalMarks / 450) * 100;
var grade;

if (percentage <= 100 && percentage >= 0) {
  if (percentage >= 80) {
    grade = "A+";
  } else if (percentage >= 70) {
    grade = "A";
  } else if (percentage >= 60) {
    grade = "B";
  } else if (percentage >= 50) {
    grade = "C";
  } else if (percentage >= 40) {
    grade = "D";
  } else {
    grade = "F";
  }
} else {
  alert("Please enter valid marks.");
  grade = "Invalid";
}

document.write("<div class='container my-5'><div class='card shadow-lg border-0 rounded-4 overflow-hidden mx-auto' style='max-width: 750px;'><div class='card-header bg-primary text-white text-center py-4'><h1 class='h3 fw-bold text-uppercase mb-1'>Student Marksheet</h1></div><div class='bg-light px-4 py-3 border-bottom d-flex justify-content-between align-items-center'><span class='fs-5 fw-semibold text-dark'>Name: <span class='text-primary'>" + name + "</span></span></div><div class='table-responsive'><table class='table table-bordered table-hover text-center align-middle mb-0'><thead class='table-secondary'><tr><th rowspan='2' class='align-middle py-3'>S.No.</th><th rowspan='2' class='align-middle text-start ps-4 py-3'>Subjects</th><th colspan='2' class='py-2'>Marks</th></tr><tr><th class='py-2'>Obtained Marks</th><th class='py-2'>Total Marks</th></tr></thead><tbody class='table-group-divider'><tr><td class='fw-semibold'>1</td><td class='text-start ps-4'>English</td><td class='fw-bold'>" + eng + "</td><td class='text-muted'>100</td></tr><tr><td class='fw-semibold'>2</td><td class='text-start ps-4'>Mathematics</td><td class='fw-bold'>" + math + "</td><td class='text-muted'>100</td></tr><tr><td class='fw-semibold'>3</td><td class='text-start ps-4'>Islamiat</td><td class='fw-bold'>" + isl + "</td><td class='text-muted'>50</td></tr><tr><td class='fw-semibold'>4</td><td class='text-start ps-4'>Biology</td><td class='fw-bold'>" + bio + "</td><td class='text-muted'>100</td></tr><tr><td class='fw-semibold'>5</td><td class='text-start ps-4'>Computer Science</td><td class='fw-bold'>" + cs + "</td><td class='text-muted'>100</td></tr></tbody><tfoot class='table-light fw-bold'><tr><td colspan='2' class='py-3 fs-5'>Grand Total: <span class='text-primary'>" + totalMarks + " / 450</span></td><td colspan='2' class='py-3 fs-5'>Grade: <span class='badge bg-success px-3 py-2'>" + grade + " Grade</span></td></tr></tfoot></table></div></div></div>");

