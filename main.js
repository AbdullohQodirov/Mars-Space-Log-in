 const login = document.getElementById("login");
    const password = document.getElementById("password");
    const submit = document.getElementById("submit");
    const eye = document.getElementById("eye");
    const tabs = document.querySelectorAll(".tabs button");


    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
      });
    });

  
    eye.addEventListener("click", () => {
      const hidden = password.type === "password";
      password.type = hidden ? "text" : "password";
      eye.classList.toggle("open", hidden);
    });

   
    document.getElementById("form").addEventListener("input", () => {
      submit.disabled = !(login.value.trim() && password.value);
    });


    const students = [
      {
        login: "12345",
        password: "mars2026",
        name: "Ali",
        surname: "Valiyev",
        coins: 250,
        group: "Frontend-1",
        teacher: "Sardor Karimov"
      }
    ];

    const error = document.getElementById("error");
    const form = document.getElementById("form");


    form.addEventListener("input", () => error.textContent = "");

    form.addEventListener("submit", event => {
      event.preventDefault();


      const student = students.find(s =>
        s.login === login.value.trim() && s.password === password.value
      );

      if (!student) {
        error.textContent = "Неверный логин или пароль";
        return;
      }

    
      localStorage.setItem("student", JSON.stringify({
        name: student.name,
        surname: student.surname,
        coins: student.coins,
        group: student.group,
        teacher: student.teacher
      }));


      location.href = "profile.html";
    });