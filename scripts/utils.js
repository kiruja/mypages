function fetchSubjects() {
    // This function simulates fetching subjects from an API or database
    return [
        { id: 1, name: "Mathematics" },
        { id: 2, name: "Science" },
        { id: 3, name: "History" },
        { id: 4, name: "Literature" }
    ];
}

function fetchClasses(subjectId) {
    // This function simulates fetching classes based on the selected subject
    const classes = {
        1: [
            { id: 1, name: "Algebra", timings: ["10:00 AM", "2:00 PM"] },
            { id: 2, name: "Geometry", timings: ["11:00 AM", "3:00 PM"] }
        ],
        2: [
            { id: 3, name: "Physics", timings: ["9:00 AM", "1:00 PM"] },
            { id: 4, name: "Chemistry", timings: ["12:00 PM", "4:00 PM"] }
        ],
        3: [
            { id: 5, name: "World History", timings: ["10:30 AM", "1:30 PM"] },
            { id: 6, name: "Modern History", timings: ["11:30 AM", "3:30 PM"] }
        ],
        4: [
            { id: 7, name: "Poetry", timings: ["10:15 AM", "2:15 PM"] },
            { id: 8, name: "Prose", timings: ["11:15 AM", "3:15 PM"] }
        ]
    };
    return classes[subjectId] || [];
}

function formatDate(date) {
    // This function formats a date object into a readable string
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}