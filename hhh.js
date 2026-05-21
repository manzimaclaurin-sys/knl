const btnOpenModal = document.querySelector('.open-modal-btn');
const btnCloseModal = document.querySelector('.close-modal-btn');
const modal = document.querySelector('.model');
const overlay = document.querySelector('.overlay');

btnOpenModal.addEventListener('click', () => {

   modal.classList.remove('hidden');
   overlay.classList.remove('hidden');

});
btnCloseModal.addEventListener('click', () => {

    modal.classList.add('hidden');
    overlay.classList.add('hidden');
});
