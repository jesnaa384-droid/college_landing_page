const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(name === "" || email === "" || phone === "" || message === ""){
        alert("Please fill all the fields.");
        return;
    }

    if(!emailPattern.test(email)){
        alert("Please enter a valid email.");
        return;
    }

    alert("Message sent successfully!");

    form.reset();

});