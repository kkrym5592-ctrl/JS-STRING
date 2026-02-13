

function validationData(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");
    var subb = document.getElementById("subb");

result.setAttribute("class","alert alert-warning text-center");

subb.setAttribute("class","btn btn-danger btn-block");
 


    if(user=="" && email=="" && pass=="" && confirm==""){
      result.innerHTML= "Inter Data";
      return false;

    }else if (user.length<5 || user.length>15){
      result.innerHTML = "inter 5-15 charecter";
      return false;

    }else if (email.indexOf("@") == -1 ){
      result.innerHTML = "valid your email";
      return false;

    }else if (pass.length<8){
      result.innerHTML = "Week Password";
      return false;

    }else if (confirm!=pass){
      result.innerHTML = "confirm password";
      return false;
    }
}
