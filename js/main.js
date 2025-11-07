

var data =[]  
var links =document.querySelectorAll(".nav-link")

for( var i=0 ;i< links.length ;i ++){
  links[i].addEventListener("click",function(e){
var currentMeal = e.target.innerHTML
 getData(currentMeal)

})
}

 function getData(meal){
var myHttp =new XMLHttpRequest()
myHttp.open( "get",`https://forkify-api.herokuapp.com/api/search?q=${meal}`)
myHttp.send()

myHttp.addEventListener("readystatechange",function(){
    if(myHttp.readyState == 4) {
        data = JSON.parse(myHttp.response).recipes
        console.log(data);
        displaySite()
    }
})}

  function displaySite(){
      cols=''
        for( var i=0 ;i< data.length ;i ++){
        cols += `<div class="col-md-4 g-3">
        <div class="text-center border p-2">
        <p > ID :${data[i].recipe_id} </p3>
          <img src=${data[i].image_url} class="w-100" height="200" alt="">
          <h3> ${data[i].title}title</h3>
         <a target="_blank" href="${data[i].source_url}" class="btn btn-warning">source</a>
        </div>
      </div>`
    }
    document.getElementById('rowData').innerHTML=cols
}





