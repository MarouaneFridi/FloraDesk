let plants = getFromLS("plants");
 console.log(plants);
 

function init(){
    fetchdata()
    initStatistics()
    CRUDInit()
}
init()