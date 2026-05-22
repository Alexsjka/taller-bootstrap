document.addEventListener('DOMContentLoaded', function() {
    
    const infoModal = document.getElementById('infoModal');
    if (infoModal) {
        infoModal.addEventListener('show.bs.modal', function (event) {
            
            const button = event.relatedTarget;
            
            const titulo = button.getAttribute('data-titulo');
            const descripcion = button.getAttribute('data-desc');
            
            const modalTitle = infoModal.querySelector('.modal-title');
            const modalBodyText = infoModal.querySelector('#modalDescripcion');
            
            modalTitle.textContent = titulo;
            modalBodyText.textContent = descripcion;
        });
    }

   
    const formulario = document.getElementById('formularioContacto');
    if (formulario) {
        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            
            alert("¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.");
            formulario.reset();
        });
    }
});