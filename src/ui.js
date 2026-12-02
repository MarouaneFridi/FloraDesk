let btnDisplayForm = document.querySelector('#btn-ajouter-plant')
let btnCancelForm = document.querySelector('#btn-cancel-form')
let form = document.getElementById('plant-form')


btnDisplayForm.addEventListener('click',()=>{
    form.style.display='block';
})


btnCancelForm.addEventListener('click',()=>{
    form.style.display='none';
})



