document.addEventListener('DOMContentLoaded', () => {
    // ==============================================
    // LÓGICA DE LA BARRA DE BÚSQUEDA
    // ==============================================
    const searchInput = document.getElementById('search-input');
    const clearSearchButton = document.getElementById('clear-search');
    
    // 1. Permite escribir al hacer clic (ya que el input está `readonly` en HTML)
    searchInput.addEventListener('click', () => {
        searchInput.removeAttribute('readonly');
        searchInput.focus();
    });

    // 2. Muestra/Oculta el icono de limpiar (X) al escribir
    searchInput.addEventListener('input', () => {
        if (searchInput.value.length > 0) {
            // Muestra el botón 'X'
            clearSearchButton.style.display = 'flex';
        } else {
            // Oculta el botón 'X'
            clearSearchButton.style.display = 'none';
        }
    });

    // 3. Lógica para limpiar el campo de búsqueda
    clearSearchButton.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchButton.style.display = 'none';
        searchInput.focus();
    });

    // ==============================================
    // LÓGICA DE SELECCIÓN DE BOTONES (Clase 'active')
    // ==============================================
    const navButtons = document.querySelectorAll('.nav-button');

    navButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // 1. Remover la clase 'active' de todos los botones
            navButtons.forEach(btn => btn.classList.remove('active'));

            // 2. Agregar la clase 'active' al botón clickeado
            // Utilizamos currentTarget para asegurar que se selecciona el <a>
            event.currentTarget.classList.add('active');
            
            // La navegación (scroll a la sección #ID) es manejada por el HTML y CSS (scroll-behavior)
            console.log(`Navegación simulada a la sección: ${event.currentTarget.getAttribute('data-page')}`);
        });
    });

});