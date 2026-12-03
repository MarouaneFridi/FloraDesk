 let plantsContainer=document.getElementById('plants-container')

 function displayPlants(){
    plantsContainer.innerHTML="";
    let cards="";
    for(let plant of plants){
        cards+=` <article class="bg-white/50 rounded-xl p-4">
      <img src="${plant.image}" alt="" class="w-full h-60 rounded-xl object-cover" />

      <div class="flex flex-col items-center gap-2 ">
        <h3 class="text-lg font-bold">${plant.name}</h3>
        <p>Catégorie : ${plant.category}</p>
        <p>Exposition : ${plant.exposition}</p>
        <p>Quantité : ${plant.quantity}</p>
        <p>Prix : ${plant.price}</p>
        <span>En stock: ${plant.quantity} </span>

        <div class="flex flex-wrap gap-2 mt-4">
          <button id="Modifier-Plant"  class="bg-yellow-500 border-2 border-gray-300 p-3 rounded-4xl hover:translate-1">Modifier</button>
          <button id="Delete-plant" class="bg-red-400 border-2 border-gray-300 p-3 rounded-4xl hover:translate-1">Supprimer</button>
        </div>
      </div>
    </article>

        `
    }
    plantsContainer.innerHTML=cards;
 }

 form.addEventListener('click',()=>{
    
 })



 function CRUDInit(){
    displayPlants()
 }