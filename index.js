
// 1.  Array of students
let students = [
    {
        name: "Ada",
        score: 85,
        department: "Computer Science"
    },
    {
        name: "John",
        score: 45,
        department: "Software Engineering"
    },
    {
        name: "Maryam",
        score: 72,
        department: "Computer Science"
    },
    {
        name: "Daud",
        score: 38,
        department: "Psychology"
    },
    {
        name: "Abdulrahman",
        score: 90,
        department: "Economics"
    }
];

// 2. Adding a new student using push()
students.push({
    name: "Bilal",
    score: 65,
    department: "Mechatronics"
});

// 3. for loop; to display all students
console.log("ALL STUDENTS");

for (let i = 0; i < students.length; i++) {
    console.log("Name:", students[i].name);
    console.log("Score:", students[i].score);
    console.log("Department:", students[i].department);

    // Check if student passed or failed
    if (students[i].score >= 50) {
        console.log("Status: Passed");
    } else {
        console.log("Status: Failed");
    }
}

// 4. The average score
function calculateAverage() {
    let totalScore = 0;

    for (let i = 0; i < students.length; i++) {
        totalScore += students[i].score;
    }

    return totalScore / students.length;
}

// 5. student's details
function displayStudent(name) {
    for (let i = 0; i < students.length; i++) {
        if (students[i].name === name) {
            console.log("STUDENT DETAILS");
            console.log("Name:", students[i].name);
            console.log("Score:", students[i].score);
            console.log("Department:", students[i].department);
            return;
        }
    }

    console.log("Student not found.");
}

// 6.filter() to get students that passed
let passedStudents = students.filter(function(student) {
    return student.score >= 50;
});

console.log("STUDENTS WHO PASSED");
console.log(passedStudents);

// 7. Use filter() to get the students that failed
let failedStudents = students.filter(function(student) {
    return student.score < 50;
});

console.log("STUDENTS WHO FAILED");
console.log(failedStudents);

// 8. Use map() to get only the students names
let studentNames = students.map(function(student) {
    return student.name;
});

console.log("STUDENT NAMES");
console.log(studentNames);

// 9. Display the average score
console.log("CLASS AVERAGE");
console.log(calculateAverage());

// 10. Display a particular student's details
displayStudent("Abdulrahman");