let plants = getFromLS() ;
//  console.log(plants);



 async function init() {
   await fetchdata()
    initStatistics()
    CRUDInit(plants)
}
init()