let name=document.getElementById("name")
let email=document.getElementById("email")
let course=document.getElementById("course")
let phone=document.getElementById("phone")
let form=document.getElementById("studentform")
let result=document.getElementById("result")
    name.addEventListener("input",function(){
        console.log(name.value)
    });
    email.addEventListener("input",function(){
        console.log(email.value)
    });
    email.addEventListener("focus",function(){
        email.style.backgroundColor="red"
    });
    email.addEventListener("blur",function(){
        email.style.backgroundColor="green"
    });
    phone.addEventListener("input",function(){
       console.log(phone.value)
    });
    course.addEventListener("change",function(){
       console.log(course.value)
    });
    form.addEventListener("submit",function(event){
        event.preventDefault();
        let gender = document.querySelector(
            'input[name="gender"]:checked'
            );
            console.log("student form submitted succesfully🎉")
                result.innerHTML=
                "name:" + name.value +"<br>" +
                "email:" + email.value +"<br>" +
                "phone:" + phone.value+"<br>"+
                "gender:" + gender.value +"<br>"+
                "course:" + course.value +"<br>"
                "Registration Successful! 🎉";
    });
       