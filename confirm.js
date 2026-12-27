//NavBar==================================================================================
//font style-----------------------------
let font = document.querySelector("#font");
let mainContainer = document.querySelector("#mainContainer");
font.addEventListener("change", () => {
    mainContainer.style.fontFamily = font.value;
    // console.log(font.value, "selected");
});

//color accent--------------------------
let accent = document.querySelector("#accent");
let navBar = document.querySelector("#navbar");
let leftSide = document.querySelector("#left");
let rightSide = document.querySelector("#right");


accent.addEventListener("change", () => {

    if(accent.value === "CherryBlossom") {
        navBar.style.backgroundColor = "#800F2F";
        mainContainer.style.backgroundColor = "#FF758F";
        leftSide.style.backgroundColor = "#FFB3C1";
        rightSide.style.backgroundColor = " white";
    }
    else if(accent.value === "Default"){
        navBar.style.backgroundColor = "#597bdf";
        navBar.style.color = "#f0f8ff";
        leftSide.style.backgroundColor = "#e3d8e8";
        rightSide.style.backgroundColor = "white";
        mainContainer.style.backgroundColor = "white";
    }
    else{
        navBar.style.backgroundColor = "#16425b";
        mainContainer.style.backgroundColor = "#9bb1ff";
        leftSide.style.backgroundColor = "#e2fdff";
        rightSide.style.backgroundColor = "#e2fdff";
    }
});

//for donwloading pdf ------------------------------------------------
// making object to customize pdf page after /download
let customization = {
    filename: "ResumeBuilder.pdf",
    margin: 10,

    image: {
        type: "jpeg",
        quality: 0.98
    },

    html2canvas: {
        scale: 2,
        useCORS: true
    },

    jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait"
    },

    pagebreak: {
        mode: ["css", "legacy"]
    }
};
let downloadBtn = document.querySelector("#downloadPDF");
let rightContainer = document.querySelector("#right");
downloadBtn.addEventListener("click", () => {
    html2pdf().set(customization).from(rightContainer).save();
});


//========================================================================================================
//Resume object
let resume = {
    prsonalDetails: {
        name: "",
        gmail: "",
        phone: "",
        address: ""
    },
    education: [],
    projects: [],
    experience:[],
    skills:[],
    profSummary: ""
};

function saveData (){
    localStorage.setItem("resumeData", JSON.stringify(resume));
};

function loadData() {
    let retrievedData = localStorage.getItem("resumeData");
    if (retrievedData === null){
        return
    }
    let restoredResume = JSON.parse(retrievedData);
    resume = restoredResume;
    // resume = restoredResume;

    //restoring personal Details
    document.querySelector("#fullname").value = restoredResume.prsonalDetails.name;
    document.querySelector("#mail").value = restoredResume.prsonalDetails.gmail;
    document.querySelector("#telephone").value = restoredResume.prsonalDetails.phone;
    document.querySelector("#address").value = restoredResume.prsonalDetails.address;
    //previewing personal Details
    document.querySelector("#previewName").innerText = restoredResume.prsonalDetails.name;
    document.querySelector("#previewMail").innerText = restoredResume.prsonalDetails.gmail;
    document.querySelector("#previewTele").innerText = restoredResume.prsonalDetails.phone;
    document.querySelector("#previewAdd").innerText = restoredResume.prsonalDetails.address;

    //restoring professional Summary
    document.querySelector("#summary").value = restoredResume.profSummary;
    document.querySelector("#previewSumarry").innerText = restoredResume.profSummary;

    // For Education----
    restoredResume.education.forEach((obj) => {

        let divLeft = document.createElement("div");
        divLeft.setAttribute("class", "divLeftEdu");
        let divRight = document.createElement("div");
        divRight.setAttribute("class", "divRightEdu");

        let inputScl = document.createElement("input");
        let inputCourse = document.createElement("input");
        let inputCoursepreview = document.createElement("p");
        let inputSclpreview = document.createElement("h4");
        inputScl.value = obj.school;
        inputSclpreview.innerText = obj.school;
        inputCourse.value = obj.course;
        inputCoursepreview.innerText = obj.course;

        //left side
        document.querySelector("#educationContainer").append(divLeft);
        inputScl.style.marginBottom = "10px";
        divLeft.append(inputScl);
        inputCourse.style.marginLeft = "50px";
        divLeft.append(inputCourse);

        //right side
        document.querySelector("#educationRight").append(divRight);
        divRight.append(inputSclpreview);
        divRight.append(inputCoursepreview);

        inputScl.addEventListener("input",() => {
            inputSclpreview.innerText = inputScl.value;
            obj.school = inputScl.value;
            saveData();
        });

        inputCourse.addEventListener("input",() => {
            inputCoursepreview.innerText = inputCourse.value;
            obj.course = inputCourse.value;
            saveData();
        });
    });
        
    //For SKills 
    restoredResume.skills.forEach((obj) => {
        //for dynamically created inputs
        let divSkillLeft = document.createElement("div");
        divSkillLeft.setAttribute("class", "divSkillLeft")
        let divSkillRight = document.createElement("div");
        divSkillRight.setAttribute("class", "divSkillRight");

        let inputSkill = document.createElement("textarea");
        inputSkill.setAttribute("rows", "5");
        inputSkill.value = obj.skill;
        
        let inputSkillpreview = document.createElement("p");
        inputSkillpreview.innerText = obj.skill;

        //appending in left side
        document.querySelector("#skillContainer").append(divSkillLeft);
        divSkillLeft.append(inputSkill);

        //appending im right side
        document.querySelector("#skillRight").append(divSkillRight);
        divSkillRight.append(inputSkillpreview );

        inputSkill.addEventListener("input", () => {
            inputSkillpreview.innerText = inputSkill.value;
            obj.skill = inputSkill.value;
            saveData();
        });
    });

    //For Projects 
    restoredResume.projects.forEach((obj) => {
        
        let divProjectLeft = document.createElement("div");
        divProjectLeft.setAttribute("class","divProjectLeft");
        let divProjectRight = document.createElement("div");
        divProjectRight.setAttribute("class","divProjectRight");

        let inputProject = document.createElement("textarea");
        inputProject.setAttribute("rows", "5");
        inputProject.value = obj.Project;
        let previewProject = document.createElement("p");
        previewProject.innerText = obj.Project;
        
        //appending left side
        document.querySelector("#projectContainer").append(divProjectLeft);
        divProjectLeft.append(inputProject);

        ///appending in right side
        document.querySelector("#projectRight").append(divProjectRight);
        divProjectRight.append(previewProject);


        inputProject.addEventListener("input", () => {
            previewProject.innerText = inputProject.value;
            //updating/fetching input in object as user types
            obj.Project = inputProject.value;
            saveData();
        });

    });

    //for experience section
    restoredResume.experience.forEach((obj) => {

        let divRightExp = document.createElement("div");
        divRightExp.setAttribute("class", "divRightExp");
        let divLeftExp = document.createElement("div");
        divLeftExp.setAttribute("class", "divLeftExp");
         //input fields for left side
        
        let inputJob = document.createElement("textarea");
        inputJob.value = obj.Jobrole;
        let inputCompany = document.createElement("textarea");
        inputCompany.value = obj.Company;
        let inputDuration = document.createElement("textarea");
        inputDuration.value = obj.Duration;
        let inputDescription = document.createElement("textarea");
        inputDescription.value = obj.Description;

        //input fields for right side
        let headJobPreview = document.createElement("h3");
        headJobPreview.innerText = "Job Role:";
        let inputJobPreview = document.createElement("p"); 
        inputJobPreview.innerText = obj.Jobrole;
        
        let headCompanyPreview = document.createElement("h3"); 
        headCompanyPreview.innerText = "Company Name:"
        let inputCompanyPreview = document.createElement("p");
        inputCompanyPreview.innerText = obj.Company;

        let headDurationPreview = document.createElement("h3");
        headDurationPreview.innerText = "Duration:";
        let inputDurationPreview = document.createElement("p");
        inputDurationPreview.innerText = obj.Duration;

        let headDescriptionPreview = document.createElement("h3"); 
        headDescriptionPreview.innerText = "Short description of your job description:";
        let inputDescriptionPreview = document.createElement("p");
        inputDescriptionPreview.innerText = obj.Description;

        //appending input fields in left side
        document.querySelector("#experienceContainer").append(divLeftExp);
        divLeftExp.append(inputJob);
        divLeftExp.append(inputCompany);
        divLeftExp.append(inputDuration);
        divLeftExp.append(inputDescription);

        //appending input fields in right side
        // document.querySelector("#RightExperinece").append(document.createElement("br"));
        document.querySelector("#RightExperinece").append(divRightExp);
        divRightExp.append(headJobPreview);
        divRightExp.append(inputJobPreview);
        divRightExp.append(headCompanyPreview);
        divRightExp.append(inputCompanyPreview);
            
        divRightExp.append(headDurationPreview);
        divRightExp.append(inputDurationPreview);
            
        divRightExp.append(headDescriptionPreview);
        divRightExp.append(inputDescriptionPreview);

        document.querySelector("#RightExperinece").append(document.createElement("hr"));
        inputJob.addEventListener("input", () => {
            inputJobPreview.innerText = inputJob.value;
            obj.Jobrole = inputJob.value;
            saveData();
        });

        inputCompany.addEventListener("input" ,() => {
            inputCompanyPreview.innerText = inputCompany.value;
            obj.Company = inputCompany.value;
            saveData();
        });
            
        inputDuration.addEventListener("input" ,() => {
            inputDurationPreview.innerText = inputDuration.value;
            obj.Duration = inputDuration.value;
            saveData();
        });

        inputDescription.addEventListener("input" ,() => {
            inputDescriptionPreview.innerText = inputDescription.value;
            obj.Description= inputDescription.value;
            saveData();
        });
    });
};





//==============================================================================================
// for Resume Header -----------------------

let fullname = document.querySelector("#fullname");
let previewName = document.querySelector("#previewName");
fullname.addEventListener("input",() => {
    // console.log(fullname.value);
    previewName.innerText = fullname.value;
    resume.prsonalDetails.name = fullname.value;
    saveData();
});

let email = document.querySelector("#mail");
let previewEmail = document.querySelector("#previewMail");
email.addEventListener("input",() => {
    
    previewEmail.innerText = email.value;
    resume.prsonalDetails.gmail = email.value;
    saveData();
});

let phone = document.querySelector("#telephone");
let previewTele = document.querySelector("#previewTele");
phone.addEventListener("input", () => {
    previewTele.innerText = phone.value;
    resume.prsonalDetails.phone = phone.value;
    saveData();
});

let address = document.querySelector("#address");
let previewAdd  = document.querySelector("#previewAdd");
address.addEventListener("input", () => {
    previewAdd.innerText = address.value;
    resume.prsonalDetails.address = address.value;
    saveData();
});

//============================================================================================
//Adding multiple Entries For different fields

//FOR Education Field
let addEducation = document.querySelector("#addEducation");
addEducation.addEventListener("click", () => {
    
    //pushing the empty values of education , so it can be updated later while input gets triggred
    let educationEntry = {
        school:"",
        course:""
    }; 
    resume.education.push(educationEntry); 
    saveData();

    //Creating inputs fields
    // let div = document.querySelector("#educationContainer");
    let divLeft = document.createElement("div");
    divLeft.setAttribute("class", "divLeftEdu");
    let divRight = document.createElement("div");
    divRight.setAttribute("class", "divRightEdu");
    
    let inputScl = document.createElement("input");
    let inputCourse = document.createElement("input");
    let inputCoursepreview = document.createElement("p");
    let inputSclpreview = document.createElement("h4");

    //appending the new input fields  in left side
    inputScl.setAttribute("placeholder","School/College");
    inputScl.setAttribute("type","text");
    inputCourse.setAttribute("placeholder","Course");
    inputCourse.setAttribute("type","text");
    // inputScl.style.marginLeft ="50px";
    inputCourse.style.marginLeft ="50px";

    document.querySelector("#educationContainer").append(divLeft); // creating a div  and append it at end of left Education <section> (outside)
    divLeft.append(inputScl);
    divLeft.append(inputCourse);

    //appeding <p> in Education for preview 
    let previewRightEducation = document.querySelector("#educationRight");
    // previewRightEducation.append(br);
    previewRightEducation.append(divRight);
    divRight.append(inputSclpreview);
    divRight.append(inputCoursepreview);

    //To show preview of upcoming multiple entries  +fetching inputs and storing it in resume(Object)
    inputScl.addEventListener("input",() => {
        inputSclpreview.innerText = inputScl.value;
        educationEntry.school = inputScl.value;
        saveData();
    });

    inputCourse.addEventListener("input",() => {
        inputCoursepreview.innerText = inputCourse.value;
        educationEntry.course = inputCourse.value;
        saveData();
    });
});

//removing addtional entries for education
let removeEducation = document.querySelector("#removeEducation");
removeEducation.addEventListener("click" , () => {
    document.querySelector(".divLeftEdu").remove();
    document.querySelector(".divRightEdu").remove();
    resume.education.shift();
    saveData();
});


//========================================================================================
//Adding multiple Entries for skills 
let addSkill = document.querySelector("#addSkill");

addSkill.addEventListener("click", () => {
    //creating a object 
    let skillEntry = {
        skill: ""
    }
    resume.skills.push(skillEntry);
    saveData();

    //Creating new input fields
    let inputSkill = document.createElement("textarea");
    inputSkill.setAttribute("rows", "5");
    let inputSkillpreview = document.createElement("p");

    let divSkillLeft = document.createElement("div");
    divSkillLeft.setAttribute("class", "divSkillLeft")
    let divSkillRight = document.createElement("div");
    divSkillRight.setAttribute("class", "divSkillRight");
    // let br = document.createElement("br");

    //appending the new input fields  in left side
    
    document.querySelector("#skillContainer").append(divSkillLeft);
    divSkillLeft.append(inputSkill);

    //appeding <p> in Education for preview 

    let previewRightSkill = document.querySelector("#skillRight");
    previewRightSkill.append(document.createElement("br"));
    previewRightSkill.append(divSkillRight);
    divSkillRight.append(inputSkillpreview );

    //To show preview of multiple entries + fetching inputs and storing it in resume(Object)
    inputSkill.addEventListener("input", () => {
        inputSkillpreview.innerText = inputSkill.value;
        skillEntry.skill = inputSkill.value;
        saveData();
    });
});

//removing addtional entries for skill
let removeSkill = document.querySelector("#removeSkill");
removeSkill.addEventListener("click" , () => {
    document.querySelector(".divSkillLeft").remove();
    document.querySelector(".divSkillRight").remove();
    resume.skills.shift();
    saveData();
});

//========================================================================================
//Adding multiple Entries for projects
let addProject = document.querySelector("#addProject");

addProject.addEventListener("click", () => {

    let projectEntry = {
        Project: ""
    }
    resume.projects.push(projectEntry);
    saveData();

    //creating new input fields 
    let inputProject = document.createElement("textarea");
    inputProject.setAttribute("rows", "5");
    let previewProject = document.createElement("p");


    let divProjectLeft = document.createElement("div");
    divProjectLeft.setAttribute("class","divProjectLeft");
    let divProjectRight = document.createElement("div");
    divProjectRight.setAttribute("class","divProjectRight");
    //Appending new input fields in left side
    document.querySelector("#projectContainer").append(divProjectLeft);
    divProjectLeft.append(inputProject);


    //Appending new inputs field in right side
    let previewRightProject = document.querySelector("#projectRight");
    previewRightProject.append(divProjectRight);
    divProjectRight.append(previewProject);

    inputProject.addEventListener("input", () => {
        previewProject.innerText = inputProject.value;
        //updating/fetching input in object as user types
        projectEntry.Project = inputProject.value;
        saveData();
    });

});

//removing addtional entries for Project
let removeProject = document.querySelector("#removeProject");
removeProject.addEventListener("click" , () => {
    document.querySelector(".divProjectLeft").remove();
    document.querySelector(".divProjectRight").remove();
    resume.projects.shift();
    saveData();
});


//==========================================================================================
//Adding multiple Entries for experience
let addExp = document.querySelector("#addExp");

addExp.addEventListener("click", () => {
    let expEntry = {
        Jobrole : "",
        Company : "",
        Duration : "",
        Description : ""
    };

    resume.experience.push(expEntry);
    saveData();

    let divRightExp = document.createElement("div");
    divRightExp.setAttribute("class", "divRightExp");
    let divLeftExp = document.createElement("div");
    divLeftExp.setAttribute("class", "divLeftExp");
    let hr = document.createElement("hr");
    hr.setAttribute("class","hr");

    //creating  input fields in left side
    let inputJob = document.createElement("textarea");
    inputJob.setAttribute("placeholder","Job Role");
    let inputCompany = document.createElement("textarea");
    inputCompany.setAttribute("placeholder","Company Name");
    let inputDuration = document.createElement("textarea");
    inputDuration.setAttribute("placeholder","Duration");
    let inputDescription = document.createElement("textarea");
    inputDescription.setAttribute("placeholder","Short description");

    ////creating  input fields in right side
    let headJobPreview = document.createElement("h3");
    headJobPreview.innerText = "Job Role:";
    let inputJobPreview = document.createElement("p");  
    // inputJobPreview.setAttribute("class","sameline");
    let headCompanyPreview = document.createElement("h3"); 
    headCompanyPreview.innerText = "Company Name:"
    let inputCompanyPreview = document.createElement("p");
    // inputCompanyPreview.setAttribute("class","sameline");
    let headDurationPreview = document.createElement("h3");
    headDurationPreview.innerText = "Duration:";
    let inputDurationPreview = document.createElement("p");
    // inputDurationPreview.setAttribute("class","sameline");
    let headDescriptionPreview = document.createElement("h3"); 
    headDescriptionPreview.innerText = "Short description of your job :";
    let inputDescriptionPreview = document.createElement("p");
    // inputDescriptionPreview.setAttribute("class","sameline");

    

    //appending input fields in left side
    let divExperience = document.querySelector("#experienceContainer");
    divExperience.append(divLeftExp);
    // divExperience.append(document.createElement("br"));
    divLeftExp.append(inputJob);
    divLeftExp.append(inputCompany);
    divLeftExp.append(inputDuration);
    divLeftExp.append(inputDescription);

    //appending input fields in right side
    
    let previewRightExp = document.querySelector("#RightExperinece");
    
    
    previewRightExp.append(divRightExp);

    divRightExp.append(headJobPreview);
    divRightExp.append(inputJobPreview);
    
    divRightExp.append(headCompanyPreview);
    divRightExp.append(inputCompanyPreview);
    
    divRightExp.append(headDurationPreview);
    divRightExp.append(inputDurationPreview);
    
    divRightExp.append(headDescriptionPreview);
    divRightExp.append(inputDescriptionPreview);

    previewRightExp.append(hr);
    
    inputJob.addEventListener("input", () => {
        inputJobPreview.innerText = inputJob.value;
        expEntry.Jobrole = inputJob.value;
        saveData();
    });

    inputCompany.addEventListener("input" ,() => {
        inputCompanyPreview.innerText = inputCompany.value;
        expEntry.Company = inputCompany.value;
        saveData();
    });

    inputDuration.addEventListener("input" ,() => {
        inputDurationPreview.innerText = inputDuration.value;
        expEntry.Duration = inputDuration.value;
        saveData();
    });

    inputDescription.addEventListener("input" ,() => {
        inputDescriptionPreview.innerText = inputDescription.value;
        expEntry.Description= inputDescription.value;
        saveData();
    });
});

let removeExp = document.querySelector("#removeExp");
removeExp.addEventListener("click", () => {
    document.querySelector(".divLeftExp").remove();
    document.querySelector(".divRightExp").remove();
    document.querySelector(".hr").remove();
    resume.experience.shift();
    saveData();
});
//==========================================================================================

// Professional Summary---------------------------
let summary = document.querySelector("#summary");

let previewSummary = document.querySelector("#previewSumarry");
summary.addEventListener("input", () => {
    previewSummary.innerText = summary.value;
    resume.profSummary =  summary.value;
    saveData();
});



//preventDefault()-------------------------------------------------------------
let form = document.querySelector("form");
form.addEventListener("submit", (evt) => {
    evt.preventDefault();
} );




//Template----------------------------------------------------------
function template(){
    let template = document.querySelector("#template");
    let link = document.querySelector("#confirmLink");
    template.addEventListener("change", () => {
        if(template.value === "Template1"){
            link.href = "template1.css";
        }
        else if(template.value === "Template2"){
            link.href = "template2.css";
        }
    });
}

template();

loadData();