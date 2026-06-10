const fieldOne = document.getElementById("first_name");
const fieldTwo = document.getElementById("last_name");
const fieldEmail = document.getElementById("email");
const fieldGeneral = document.getElementById("general");
const fieldSupport = document.getElementById("support");
const fieldMessage = document.getElementById("message");
const form = document.getElementById("form");
const errorMessgeFirstName = document.getElementById("errorFirstName")
const errorMessgeLastName = document.getElementById("errorLastName")
const errorMessgeEmail = document.getElementById("errorEmail")
const errorMessageQuery = document.getElementById("errorQuery")
const errorMessage = document.getElementById("errorMessage")
const errorChexbox = document.getElementById("errorMessageChexbox")
const message = document.getElementById("message");
const fieldRadioGeneral = document.getElementById("fieldRadioGeneral")
const fieldRadioSupport = document.getElementById("fieldRadioSupport")
form.addEventListener("submit", onSubmit);

function onSubmit(e) {
    e.preventDefault();

    try {
        if (form === '' || fieldOne.value === '' || fieldTwo.value === '' || fieldEmail.value === '' || fieldGeneral.value === '' || fieldSupport.value === '' || fieldMessage === '') {
            form.classList.add("error")
            fieldOne.classList.add("error")
            fieldTwo.classList.add("error")
            fieldEmail.classList.add("error")
            message.classList.add("error")
            fieldRadioGeneral.classList.add("error")
            fieldRadioSupport.classList.add("error")
            errorMessgeFirstName.innerText = "This field is a required"
            errorMessgeLastName.innerText = "This field is a required"
            errorMessgeEmail.innerText = "Please Enter your email address"
            errorMessageQuery.innerText = "Please Select a query type"
            errorMessage.innerText = "This field is required"
            errorMessage.innerText = "This field is required"
            errorChexbox.innerText = "To Submit this form, please concest to boing constasted"

        } else {
            localStorage.setItem("nama_depan", fieldOne)
        }
    } catch (error) {
        return console.log(error)
    }
}