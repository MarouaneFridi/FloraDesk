
let btnDisplayForm = document.querySelector('#btn-ajouter-plant')
let btnCancelForm = document.querySelector('#btn-cancel-form')
let form = document.getElementById('plant-form')



btnDisplayForm.addEventListener('click', () => {
    form.style.display = 'block';
    btnAddplants.style.display = 'block'
    btnAddModification.style.display = 'none'
})


btnCancelForm.addEventListener('click', () => {
    form.style.display = 'none';
})



