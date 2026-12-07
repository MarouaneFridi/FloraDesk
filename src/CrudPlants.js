let plantsContainer = document.getElementById('plants-container')
let inputs = [...form.querySelectorAll(['input[name]', 'select'])];
const btnAddplants = document.querySelector('#btn-add-plant')
const btnAddModification = document.querySelector('#btn-add-Modification')
function displayPlants(plants) {
  if (plants.length == null) {
    Swal.fire({
      title: `sorry there is no planst disponible in this moment`,
      text: 'Do you want to continue',
      icon: 'error',
      confirmButtonText: 'Cool'

    })
  }
  plantsContainer.innerHTML = "";
  let cards = "";
  for (let plant of plants) {
    cards += ` <article class="bg-white/50 rounded-xl p-4 relative">
      <img src="${plant.image}" alt="" class="w-full h-60 rounded-xl object-cover" />
       ${plant.quantity <= 5 ? `
    <span class="bg-red-500 text-white text-xs px-3 py-1 rounded-full absolute top-6 right-6">
      Low Stock
    </span>
  ` : ""}
      <div class="flex flex-col items-center gap-2 ">
      <p>Catégorie : ${plant.category}</p>
      <h3 class="text-lg font-bold">${plant.name}</h3>
      <hp class="text-lg ">${plant.scientificName}</hp>
        <p>Exposition : ${plant.exposition}</p>
        <p>Quantité : ${plant.quantity}</p>
        <p>Prix : ${plant.price}</p>
        <span>En stock: ${plant.quantity} </span>

        <div class="flex flex-wrap gap-2 mt-4">
          <button id="Modifier-Plant" data-id=${plant.id} class="bg-yellow-500 border-2 border-gray-300 p-3 rounded-4xl hover:translate-1">Modifier</button>
          <button id="Delete-plant" data-id=${plant.id} class="bg-red-400 border-2 border-gray-300 p-3 rounded-4xl hover:translate-1">Supprimer</button>
        </div>
      </div>
    </article>

        `
  }
  return plantsContainer.innerHTML = cards;
}

function handleCreatPlant() {
  form.addEventListener('submit', (event) => {
    event.preventDefault()

    const inputData = new FormData(form);
    const formData = Object.fromEntries(inputData.entries())
    console.log(formData);



    if (Object.values(formData).some((value) => value.trim() == "")) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "please put your informations !",
      });
      return;
    }

    let validation = validatePlant(
      formData.name,
      formData.scientificName,
      formData.category,
      formData.quantity,
      formData.watering,
      formData.exposition,
      formData.price
    )

    if (validation) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `${validation} !`,
      });
      return;
    }


    const plan = {
      id: Date.now(),
      name: formData.name,
      scientificName: formData.scientificName,
      category: formData.category,
      exposition: formData.exposition,
      watering: formData.watering,
      quantity: +formData.quantity,
      price: +formData.price,
      image: formData.image
    };


    plants.unshift(plan);
    saveToLS(plants);
    displayPlants(plants)

    Swal.fire({
      icon: "success",
      title: "Success!",
      text: "Plant added successfully"
    });

    form.reset();
    form.style.display = 'none';
  })

}

function handleDeletePlant() {

  plantsContainer.addEventListener('click', (event) => {

    const btnDEletePlant = event.target.closest('#Delete-plant')
    if (!btnDEletePlant) return;

    let DeleteID = btnDEletePlant.dataset.id;

    console.log(DeleteID);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        plants = plants.filter((plant) => { return plant.id != DeleteID })
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
        saveToLS(plants);
        displayPlants(plants)
      }
    });

  })
}

function read(element, booleen) {
  element.readOnly = booleen

}



function handleModifierPlant() {

  plantsContainer.addEventListener('click', (event) => {

    const btnModifierPlant = event.target.closest('#Modifier-Plant')
    if (!btnModifierPlant) return;
    form.style.display = 'block'

    let ModifierID = btnModifierPlant.dataset.id;
    console.log(ModifierID);

    let ModifierPlant = plants.find((plant) => plant.id == ModifierID)

    for (let i of inputs) {
      i.value = ModifierPlant[i.name]
    }

    handlevalidationModifier(ModifierPlant)
  })
}


function handlevalidationModifier(ModifierPlant) {

  btnAddplants.style.display = 'none'
  btnAddModification.style.display = 'block'

  btnAddModification.addEventListener('click', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const formData = Object.fromEntries(data.entries())


    for (let key of Object.keys(formData)) {
      if (key in ModifierPlant) {
        ModifierPlant[key] = formData[key];
      }
    }


    saveToLS(plants);
    displayPlants(plants);
    ModifierPlant = 0;
    Swal.fire({
      icon: "success",
      title: "Success!",
      text: "Plant updated successfully"
    });

    form.reset();

    form.style.display = 'none';

  });

}





function CRUDInit() {
  displayPlants(plants)
  handleCreatPlant()
  handleDeletePlant()
  handleModifierPlant()
}