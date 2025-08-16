var siteNameinput=document.getElementById("siteName");
var siteURLinput=document.getElementById("siteURL");


var  websitlist=[];
if (JSON.parse(localStorage.getItem("web"))!==null) {
    websitlist=JSON.parse(localStorage.getItem("web"));
displaydate();

    
}
function add() {

  if (valid()===true&&valid2()) {
    var websit={

        name:siteNameinput.value.trim(), 
        url:siteURLinput.value.trim(), 

    };

websitlist.push(websit);
localStorage.setItem("web",JSON.stringify(websitlist));
displaydate();
 clear();
console.log( websitlist);

    
  }
    
}


function clear() {
    siteNameinput.value=null;
    siteURLinput.value=null;
     siteNameinput.classList.remove("is-valid")
         siteURLinput.classList.remove("is-valid")

}


function displaydate() 

{
    var cartona="";
    for (let i = 0; i < websitlist.length; i++) {
        cartona +=`
        <table class="table mt-3">
  <thead>
    <tr>
      <th scope="col" class="text-center">Index</th>
      <th scope="col"class="text-center">Website Name</th>
      <th scope="col"class="text-center">Visit</th>
      <th scope="col"class="text-center">Delete</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td scope="row"class="text-center">${i+1}</td>
      <td class="text-center">${websitlist[i].name}</td>
      <td class="text-center">
        <a href=${websitlist[i].url} target="_blank" class="btn btn-primary btn-sm ">
          <i class="fa-solid fa-eye me-1"></i> Visit
        </a>
      </td>
      <td class="text-center"> <button class="btn btn-danger btn-sm" onclick="Delete(${i})">
          <i class="fa-solid fa-trash me-1"></i> Delete
        </button></td>
    </tr>
  </tbody>
</table>



        </div>
        
        
        `;
        
    }
    document.getElementById("mohamed").innerHTML=cartona;
    
}

function Delete(index) {
     websitlist.splice(index,1);
    localStorage.setItem("web",JSON.stringify(websitlist));
        displaydate() ;

    
}

function valid() {

  var regex=/^[a-z0-9_-]{3,15}$/
  var text=siteNameinput.value;
 var p=document.getElementById("va")

  if (regex.test(text)) {
    siteNameinput.classList.add("is-valid")
    siteNameinput.classList.remove("is-invalid")
        p.classList.add("d-none")

    return true;

  }
  else{
    siteNameinput.classList.remove("is-valid")
    siteNameinput.classList.add("is-invalid")
    p.classList.remove("d-none")
    return false;

  }
  
}

function valid2() {

  var regex=/^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)$/
  var text=siteURLinput.value;
 var p=document.getElementById("vaz")

  if (regex.test(text)) {
    siteURLinput.classList.add("is-valid")
    siteURLinput.classList.remove("is-invalid")
        p.classList.add("d-none")

    return true;

  }
  else{
    siteURLinput.classList.remove("is-valid")
    siteURLinput.classList.add("is-invalid")
    p.classList.remove("d-none")
    return false;

  }
  
}


// let p1=new Map();
// p1.set("name","mohamed said");
// p1.set("age",23);
// p1.set("salery",6000);
// p1.set("gender"," male");

// let x =p1.values();

// for(const z of x){
//   console.log(z);
  
// }