
 async function fetchdata(){
    try{
        let response = await fetch(`data/plants.json`)
        let data = await response.json()
        saveToLS("plants",data.plants)
    }
    catch(error){
        console.log("the error is : "+error);   
    }  
}

