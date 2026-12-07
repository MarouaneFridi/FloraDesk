
const searchesContainer = document.querySelector('#searches-Container')
const searchInput = document.querySelector('#search-plant')
const filterCategory = document.querySelector('#filter-category')

searchesContainer.addEventListener('input', (event) => {
    let search = searchInput.value
    let category = filterCategory.value;
    handelSearchAndFilter(search, category)
})

function handelSearchAndFilter(search = "", category = "") {

    let searchedfor = plants.filter((plant) => {
        return plant.name.includes(search) && (
            category === 'all' ? true : plant.category.includes(category)
        )
    })
    sort(searchedfor)
    displayPlants(searchedfor);
}