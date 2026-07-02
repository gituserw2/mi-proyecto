document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío nativo por defecto
        
        // Obtener elementos
        const nombre = document.getElementById('nombre');
        const email = document.getElementById('email');
        const mensaje = document.getElementById('mensaje');
        
        // Elementos de error
        const errorNombre = document.getElementById('error-nombre');
        const errorEmail = document.getElementById('error-email');
        const errorMensaje = document.getElementById('error-mensaje');
        const successMessage = document.getElementById('success-message');
        
        // Limpiar errores previos
        errorNombre.textContent = '';
        errorEmail.textContent = '';
        errorMensaje.textContent = '';
        successMessage.textContent = '';
        
        let isValid = true;
        
        // Validar Nombre
        if (nombre.value.trim() === '') {
            errorNombre.textContent = 'Por favor, ingresa tu nombre.';
            isValid = false;
        }
        
        // Validar Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            errorEmail.textContent = 'Por favor, ingresa tu correo electrónico.';
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            errorEmail.textContent = 'El formato de correo no es válido.';
            isValid = false;
        }
        
        // Validar Mensaje
        if (mensaje.value.trim() === '') {
            errorMensaje.textContent = 'Por favor, escribe un mensaje.';
            isValid = false;
        }
        
        // Si todo es válido, simular envío con éxito
        if (isValid) {
            successMessage.textContent = '¡Gracias! Tu mensaje ha sido enviado con éxito.';
            successMessage.style.color = 'black';
            form.reset(); // Resetea los campos del formulario
        }
    });
});