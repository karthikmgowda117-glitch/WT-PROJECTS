// Single-Box Engineering Course Registration (100% Frontend, No Backend)

const COURSES = [
  {
    code: "BCS401",
    title: "Analysis & Design of Algorithms",
    category: "Core",
    credits: 4
  },
  {
    code: "BCS403",
    title: "Database Management Systems",
    category: "Core",
    credits: 4
  },
  {
    code: "BAI402",
    title: "Artificial Intelligence & Machine Learning",
    category: "Elective",
    credits: 4
  },
  {
    code: "BCS456B",
    title: "Full-Stack Web Development",
    category: "Elective",
    credits: 3
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const formView = document.getElementById("formView");
  const receiptView = document.getElementById("receiptView");
  const courseListEl = document.getElementById("courseList");
  const selectedSummaryEl = document.getElementById("selectedSummary");
  const statusBannerEl = document.getElementById("statusBanner");
  const clearBtn = document.getElementById("clearBtn");

  const receiptIdEl = document.getElementById("receiptId");
  const receiptDateEl = document.getElementById("receiptDate");
  const receiptStudentInfoEl = document.getElementById("receiptStudentInfo");
  const receiptCoursesBodyEl = document.getElementById("receiptCoursesBody");
  const receiptTotalCreditsEl = document.getElementById("receiptTotalCredits");
  const printReceiptBtn = document.getElementById("printReceiptBtn");
  const newRegBtn = document.getElementById("newRegBtn");

  const selectedCodes = new Set();

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
    );

  const showBanner = (message, isError = false) => {
    statusBannerEl.textContent = message;
    statusBannerEl.classList.toggle("error", isError);
    statusBannerEl.classList.remove("hidden");
  };

  const hideBanner = () => {
    statusBannerEl.classList.add("hidden");
    statusBannerEl.textContent = "";
    statusBannerEl.classList.remove("error");
  };

  const clearErrors = () => {
    document.querySelectorAll(".error-msg").forEach((el) => {
      el.textContent = "";
    });
    document.querySelectorAll(".invalid").forEach((el) => {
      el.classList.remove("invalid");
    });
  };

  const setFieldError = (fieldId, msg) => {
    const input = document.getElementById(fieldId);
    const err = document.getElementById(`err-${fieldId}`);
    if (input) input.classList.add("invalid");
    if (err) err.textContent = msg;
  };

  const updateSummary = () => {
    const chosen = COURSES.filter((c) => selectedCodes.has(c.code));
    const credits = chosen.reduce((sum, c) => sum + c.credits, 0);
    selectedSummaryEl.textContent = `${chosen.length} selected · ${credits} credits`;
  };

  const renderCourses = () => {
    courseListEl.innerHTML = "";
    COURSES.forEach((course) => {
      const checked = selectedCodes.has(course.code);
      const label = document.createElement("label");
      label.className = `course-option${checked ? " selected" : ""}`;
      label.innerHTML = `
        <input type="checkbox" value="${course.code}" ${checked ? "checked" : ""} />
        <span class="course-info">
          <span class="course-title">${course.code} — ${course.title}</span>
          <span class="course-sub">${course.category} · ${course.credits} Credits</span>
        </span>
      `;

      const checkbox = label.querySelector('input[type="checkbox"]');
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          selectedCodes.add(course.code);
        } else {
          selectedCodes.delete(course.code);
        }
        label.classList.toggle("selected", checkbox.checked);
        document.getElementById("err-courses").textContent = "";
        updateSummary();
      });

      courseListEl.appendChild(label);
    });
  };

  const resetAll = (notify = true) => {
    form.reset();
    selectedCodes.clear();
    clearErrors();
    renderCourses();
    updateSummary();
    if (notify) {
      showBanner("Form cleared. All fields and selected courses have been reset.");
    } else {
      hideBanner();
    }
  };

  clearBtn.addEventListener("click", () => {
    resetAll(true);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();
    hideBanner();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const usn = document.getElementById("usn").value.trim().toUpperCase();
    const semester = document.getElementById("semester").value;
    const branch = document.getElementById("branch").value;

    let valid = true;

    if (fullName.length < 2) {
      setFieldError("fullName", "Please enter your full name.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError("email", "Please enter a valid email address.");
      valid = false;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      setFieldError("phone", "Enter a valid 10-digit mobile number.");
      valid = false;
    }
    if (usn.length < 4) {
      setFieldError("usn", "Please enter your USN / Roll Number.");
      valid = false;
    }
    if (!semester) {
      setFieldError("semester", "Please select your semester.");
      valid = false;
    }
    if (!branch) {
      setFieldError("branch", "Please select your engineering branch.");
      valid = false;
    }

    const chosenCourses = COURSES.filter((c) => selectedCodes.has(c.code));
    if (chosenCourses.length === 0) {
      document.getElementById("err-courses").textContent =
        "Please select at least one course.";
      valid = false;
    }

    if (!valid) {
      showBanner("Please fill in all required fields and select at least one course.", true);
      return;
    }

    const refId = `ENG-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowFormatted = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
    const totalCredits = chosenCourses.reduce((sum, c) => sum + c.credits, 0);

    receiptIdEl.textContent = refId;
    receiptDateEl.textContent = nowFormatted;

    const studentDetails = [
      { label: "Full Name", value: fullName },
      { label: "USN / Roll No.", value: usn },
      { label: "Email", value: email },
      { label: "Phone", value: phone },
      { label: "Branch", value: branch },
      { label: "Semester", value: semester }
    ];

    receiptStudentInfoEl.innerHTML = studentDetails
      .map(
        (item) => `
          <div class="receipt-kv">
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </div>
        `
      )
      .join("");

    receiptCoursesBodyEl.innerHTML = chosenCourses
      .map(
        (c) => `
          <tr>
            <td><strong>${c.code}</strong></td>
            <td>${c.title}</td>
            <td>${c.credits}</td>
          </tr>
        `
      )
      .join("");

    receiptTotalCreditsEl.textContent = `${totalCredits} Credits`;

    formView.classList.add("hidden");
    receiptView.classList.remove("hidden");
  });

  printReceiptBtn.addEventListener("click", () => {
    window.print();
  });

  newRegBtn.addEventListener("click", () => {
    receiptView.classList.add("hidden");
    formView.classList.remove("hidden");
    resetAll(false);
  });

  renderCourses();
  updateSummary();
});
