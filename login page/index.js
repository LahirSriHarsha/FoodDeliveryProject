let form = document.querySelector("form")

form.addEventListener("submit",(e) =>{
    e.preventDefault()
    let formData = new FormData(form)
    validation(formData.get("email"),formData.get("password"))
})

let validation =async(username,password) =>{
    let response =await fetch("http://localhost:3000/users")
    let userData = await response.json()
    let user = userData.filter(
        (value) => value.email == username && value.password == password
    )
    if(user.length == 1){
        alert("login successful")

        localStorage.setItem("id",user[0].id)
        location.href = "../homepage/index.html"
    } else{
        alert("Login failes try again")
    }
}