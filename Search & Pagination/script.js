
let students = [
    { id: 0, name: "Rahul", age: 23 },
    { id: 1, name: "Mehul", age: 20 },
    { id: 2, name: "Ali", age: 29 },
    { id: 3, name: "Uvesh", age: 18 },
    { id: 4, name: "Reeya", age: 24 },
    { id: 5, name: "Suresh", age: 27 },
    { id: 6, name: "Munir", age: 27 },
    { id: 7, name: "Alya", age: 19 },
    { id: 8, name: "Omer", age: 23 },
    { id: 9, name: "Abubakar", age: 23 },
    { id: 10, name: "John", age: 25 },
    { id: 11, name: "Alex", age: 26 },
    { id: 12, name: "Jorden", age: 25 }
];

let studentList = document.getElementById("studentList");
let searchInput = document.getElementById("searchInput");

let previewBtn = document.getElementById("previewBtn");
let nextBtn = document.getElementById("nextBtn");
let pageNumber = document.getElementById("pageNumber");

let currentPage = 1;
let itemsPerPage = 4;

let filterStudent = students;

function displayStudents() {

    studentList.innerHTML = "";

    let totalPages = Math.ceil(filterStudent.length / itemsPerPage);

    let startIndex = (currentPage - 1) * itemsPerPage;
    let endIndex = startIndex + itemsPerPage;

    let currentStudents = filterStudent.slice(startIndex, endIndex);

    currentStudents.map((student) => {

        studentList.innerHTML += `
            <div class="student">
                <h2>ID: ${student.id}</h2>
                <h2>Name: ${student.name}</h2>
                <h2>Age: ${student.age}</h2>
            </div>
        `;
    });

    if (currentStudents.length === 0) {
        studentList.innerHTML = "<h2>No students found</h2>";
    }

    pageNumber.innerText = `Page ${currentPage} of ${totalPages}`;

    previewBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

nextBtn.addEventListener("click", () => {

    let totalPages = Math.ceil(filterStudent.length / itemsPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        displayStudents();
    }
});

previewBtn.addEventListener("click", () => {

    if (currentPage > 1) {
        currentPage--;
        displayStudents();
    }
});

searchInput.addEventListener("input", () => {

    let searchValue = searchInput.value.toLowerCase();

    filterStudent = students.filter((student) => {
        return student.name.toLowerCase().includes(searchValue);
    });

    currentPage = 1;

    displayStudents();
});

displayStudents();
