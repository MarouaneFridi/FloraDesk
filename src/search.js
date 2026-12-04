
const searchesContainer = document.querySelector('#searches-Container')
const searchInput=document.querySelector('#search-plant')
const filterCategory=document.querySelector('#filter-category')

searchesContainer.addEventListener('input',(event)=>{
    let search=event.target.value;
    let type=event.target.dataset.name;
    if(event.target!=searchInput && event.target!=filterCategory)return;
    console.log(search);
    console.log(type);
    if(search=="all"){
        displayPlants(plants)
        return;
    }
    handelSearchAndFilter(search, type)
})

function handelSearchAndFilter(search, type){

 let searchedfor=plants.filter((plant)=>plant[type].includes(search))
 displayPlants(searchedfor)
}