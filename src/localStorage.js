let key = "plants"

function saveToLS(value) {
   return localStorage.setItem(key, JSON.stringify(value))
}

function getFromLS() {
   return JSON.parse(localStorage.getItem(key)) || []
}
