let studentRecord = {
    name: "Parshotam",
    id: "123",
    city: "Karachi",
    institute: "Saylani",
    email: "pawan@example.com",
    phone: "0123456789",
    enrollmentDate: "04-25-2025",
    classLevel: "Junior",

    subjects: [
        { subject: "Mathematics", grade: "A" },
        { subject: "Computer Science", grade: "B+" },
        { subject: "Physics", grade: "A-" },
        { subject: "English Literature", grade: "C" },
        { subject: "History", grade: "B" },
        { subject: "Chemistry", grade: "A+" }
    ],

    gpa: 3.02
};

function displayGrades() {
    let containerHtml = document.getElementById('grades-container');
    let htmlContent = '';

    htmlContent += `
        <h2>Student Information</h2>
        <div>
            <span>Student Name:</span>
            <span>${studentRecord.name} (${studentRecord.id})</span>
        </div>
        <div>
            <span>Institute:</span>
            <span>${studentRecord.institute} (${studentRecord.city})</span>
        </div>
        <div>
            <span>Class Level:</span>
            <span>${studentRecord.classLevel} (Enrolled: ${studentRecord.enrollmentDate})</span>
        </div>
        <div>
            <span>Contact:</span>
            <span>${studentRecord.email} | ${studentRecord.phone}</span>
        </div>
        <div>
            <span>Overall GPA:</span>
            <span>${studentRecord.gpa}</span>
        </div>
    `;

    htmlContent += `
        <h2>Subject Grades</h2>
        <table>
            <thead>
                <tr>
                    <th>Subject</th>
                    <th>Grade</th>
                </tr>
            </thead>
            <tbody>
    `;

    studentRecord.subjects.forEach(item => {
        htmlContent += `
            <tr>
                <td>${item.subject}</td>
                <td>${item.grade}</td>
            </tr>
        `;
    });

    htmlContent += `
            </tbody>
        </table>
    `;

    containerHtml.innerHTML = htmlContent;

}

displayGrades();
