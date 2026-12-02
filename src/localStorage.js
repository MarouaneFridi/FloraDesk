function saveToLS(key,value){
   return localStorage.setItem(key,JSON.stringify(value))
}

function getFromLS(key){
   return JSON.parse(localStorage.getItem(key))
}