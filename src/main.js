let plants = getFromLS();
//  console.log(plants);



function init() {
    fetchdata()
    initStatistics()
    CRUDInit(plants)
}
init()