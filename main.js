class Student{
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    if (!name || name.trim() === "") {
      throw new Error("Please enter student name.");
    }
    this.name = name.trim();
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
    }

    #checkValue(val, label) {
        if (val === "" || val === null || isNaN(val)) {
            throw new Error(`حقل "${label}" مطلوب ولا يمكن تركه فارغاً.`);
        }
        const num = Number(val);
        if (num < 0 || num > 100) {
            throw new Error(`قيمة "${label}" يجب أن تكون بين 0 و 100.`);
        }
        return num;
    }

    set grade1(val) { this.#grade1 = this.#checkValue(val, "الدرجة الأولى"); }
    get grade1() { return this.#grade1; }

    set grade2(val) { this.#grade2 = this.#checkValue(val, "الدرجة الثانية"); }
    get grade2() { return this.#grade2; }

    set grade3(val) { this.#grade3 = this.#checkValue(val, "الدرجة الثالثة"); }
    get grade3() { return this.#grade3; }

    set attendance(val) { this.#attendance = this.#checkValue(val, "نسبة الحضور"); }
    get attendance() { return this.#attendance; }

    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}
const studentsList = [];

const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const mercyReportBox = document.getElementById("mercyReportBox");

function renderStudents() {
  if (studentsList.length === 0) {
    studentsListBox.innerHTML = "<p class='text-muted mb-0'>No students added yet.</p>";
    return;
  }

  studentsListBox.innerHTML = studentsList
    .map(
      (st, idx) => `
      <div class="border-bottom py-2">
        <strong>${idx + 1}. ${st.name}</strong> —
        Grades: [${st.grade1}, ${st.grade2}, ${st.grade3}] |
        Avg: <strong>${st.getAverage().toFixed(2)}</strong> |
        Attendance: <strong>${st.attendance}%</strong>
      </div>
    `
    )
    .join("");
}

addStudentBtn.addEventListener("click", () => {
  errorBox.classList.add("d-none");
  errorBox.textContent = "";

  try {
    const student = new Student(
      studentNameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    renderStudents();

    studentNameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (err) {
    errorBox.textContent = err.message;
    errorBox.classList.remove("d-none");
  }
});

mercyBtn.addEventListener("click", () => {
  if (studentsList.length === 0) {
    mercyReportBox.innerHTML = "<p class='text-muted mb-0'>Add students first to activate mercy committee.</p>";
    return;
  }

  const eligibleStudents = studentsList.filter(
    (st) => st.getAverage() >= 45 && st.getAverage() < 50 && st.attendance >= 75
  );

  const updatedStudents = studentsList.map((st) => {
    const isEligible = eligibleStudents.includes(st);
    const finalAvg = isEligible ? 50 : st.getAverage();
    return {
      name: st.name,
      oldAvg: st.getAverage(),
      finalAvg: finalAvg,
      status: finalAvg >= 50 ? "Passed" : "Failed",
      mercyApplied: isEligible
    };
  });

  const totalFinalAvg = updatedStudents.reduce((sum, item) => sum + item.finalAvg, 0);
  const classAvg = (totalFinalAvg / updatedStudents.length).toFixed(2);

  mercyReportBox.innerHTML = `
    <p><strong>Mercy beneficiaries count:</strong> ${eligibleStudents.length}</p>
    <p><strong>Final class average:</strong> ${classAvg}</p>
    <hr>
    ${updatedStudents
      .map(
        (item) => `
      <div class="py-1">
        <strong>${item.name}</strong> —
        Final Avg: <strong>${item.finalAvg.toFixed(2)}</strong> —
        Status: <strong>${item.status}</strong>
        ${item.mercyApplied ? "<span class='badge bg-warning text-dark'>Mercy (50)</span>" : ""}
      </div>
    `
      )
      .join("")}
  `;
});