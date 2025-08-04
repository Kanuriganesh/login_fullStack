const formEl = document.getElementById("loginForm") 
formEl.addEventListener("submit",function(event){
     event.preventDefault()  
     const userName = document.getElementById("username").value.trim()
     const password = document.getElementById("password").value.trim()
     if(!userName || !password){
         alert("Please fill all the fields.")
     } 
     fetch("http://localhost:3000/login/",{
         method:"POST", 
         headers:{
             "Content-Type":"application/json"
         }, 
         body:JSON.stringify({userName,password})
     }) 
     .then(res=>res.json())
     .then(data=>{
         if(data.success){
             alert("Login Successful")  
             document.getElementById("username").value=''
             document.getElementById("password").value =''
         } 
         else{
              alert("Invalid username or password.");
         }
     }) 
     .catch(err=> console.log(err.message))
}) 