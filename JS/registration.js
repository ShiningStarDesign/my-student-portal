let students = fetchstudents();
let age = 0;

document.getElementById("RegistrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

     const nom = document.getElementById("Name").value.trim();
    const motifNomValide = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    if (nom === "" || !motifNomValide.test(nom)) {
        alert("Please enter a valid name (letters only).");
        return;
    }

    
    const nickname = document.getElementById("Nickname").value.trim();
    const motifNicknameValide = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    if (nickname === "" || !motifNicknameValide.test(nickname)) {
        alert("Please enter a valid nickname (letters only).");
        return;
    }

    age = Number(document.getElementById("Age").value);
    if (Number.isNaN(age) || age <= 0) {
        alert("For God sake ! Write a valid age in this input field.");
        return;
    }

    if (age < 16) {
        alert("Bro's born yesterday, you must be at least 16 years old to register.");
        return;
    }

    if (age > 30) {
        alert("You're a grow ass man, you fr ?!");
        return;
    }


    const sectorPole = document.getElementById("sectorPole").value.trim();
    const motifSectorValide = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    if (sectorPole !== "ITAD" && sectorPole !== "Information technology and application development" && sectorPole !== "Cybersecurity" && sectorPole !== "Data analysis and business intelligence" && sectorPole !== "Cloud computing and DevOps" && sectorPole !== "Artificial intelligence and machine learning" && sectorPole !== "Web development and design" && sectorPole !== "Mobile app development"
         && sectorPole !== "Game development" && sectorPole !== "UI/UX design" && sectorPole !== "Mathematics and statistics" && sectorPole !== "Physics and engineering" && sectorPole !== "Chemistry and materials science" && sectorPole !== "Biology and life sciences" && sectorPole !== "Environmental science and sustainability" && sectorPole !== "Social sciences and humanities" && sectorPole !== 
         "Business and management" && sectorPole !== "Finance and accounting" && sectorPole !== "Marketing and communications" && sectorPole !== "Law and legal studies" && sectorPole !== "Education and teaching" && sectorPole !== "Health sciences and medicine" && sectorPole !== "Management and leadership" && sectorPole !== "Entrepreneurship and innovation" && sectorPole !== "Project management" 
         && sectorPole !== "Human resources and organizational behavior" && sectorPole !== "Supply chain management" && sectorPole !== "Operations management" && sectorPole !== "Economics and econometrics" && sectorPole !== "International relations and diplomacy" && sectorPole !== "Political science and public policy" && sectorPole !== "Sociology and anthropology" &&sectorPole
          !== "Psychology and cognitive science" &&sectorPole !== "Philosophy and ethics" &&sectorPole !== "History and archaeology" &&sectorPole !== "Linguistics and language studies" &&sectorPole !== "Literature and creative writing" &&sectorPole !== "Communication and media studies" &&sectorPole !== "Journalism and reporting" &&sectorPole !== "Film and media production" &&sectorPole
           !== "Performing arts and theater" &&sectorPole !== "Visual arts and design" &&sectorPole !== "Architecture and urban planning" &&sectorPole !== "Interior design and decoration" &&sectorPole !== "Fashion design and merchandising" &&sectorPole !== "Graphic design and multimedia" &&sectorPole !== "Photography and videography" &&sectorPole !== "Culinary arts and gastronomy" &&sectorPole 
           !== "Hospitality and tourism management" &&sectorPole !== "Sports science and kinesiology" &&sectorPole !== "Exercise physiology and fitness training" &&sectorPole !== "Nutrition and dietetics" &&sectorPole !== "Public health and epidemiology" &&sectorPole !== "Nursing and healthcare administration" &&sectorPole !== "Pharmacy and pharmacology" 
    &&sectorPole !== "Dentistry and oral health" &&sectorPole !== "Veterinary medicine and animal science" &&sectorPole !== "Biomedical engineering and biotechnology" &&sectorPole !== "Genetics and genomics" &&sectorPole !== "Neuroscience and cognitive psychology" &&sectorPole !== "Immunology and infectious diseases" &&sectorPole !== "Cardiology and cardiovascular research" &&sectorPole 
    !== "Oncology and cancer research" &&sectorPole !== "Endocrinology and metabolic disorders") {
    alert("Please write about an existing field of study; are you from the Paleolithic era?+", "error");
} else if (sectorPole !== "sectorPole" && !motifSectorValide.test(sectorPole)) {
    alert("Please write about an existing field of study; are you from the Paleolithic era?.(letters only).");
   return; 
}

    const email = document.getElementById("email").value.trim();
    if (email === "") {
        alert("Please enter your email address.");
        return;
    }

    for (let i = 0; i < students.length; i++) {
        if (students[i].email.toLowerCase() === email.toLowerCase()) {
            alert("This email address is already registered.");
            return;
        }
    }


    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("ConfirmPassword").value.trim();
    const confirmPasswordPattern = /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;

    if (password.length < 6) {
        alert("Password must be at least 6 characters long, blood");
        return;
    }

    if (!confirmPasswordPattern.test(confirmPassword)) {
        alert("Confirm password contains invalid characters.");
        return;
    }

    if (confirmPassword !== password) {
        alert("Passwords do not match. How it's possible to be so dumb?");
        return;
    }

    const student = {
        name: nom,
        nickname: nickname,
        email: email,
        age: age,
        sector: sectorPole,
        password: password
    };

    students.push(student);
    savestudents(students);
    console.log(students);

    alert("Registration successful! Welcome to the club, bro.");

 localStorage.setItem("loggedInStudent", JSON.stringify(student));
    window.location.href = "dashboard.html";
});
