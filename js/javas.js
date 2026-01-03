
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            handleLogin();
        });
    }

    // --- Lógica para mostrar/ocultar contraseña (sin cambios) ---
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const eyeOpen = document.getElementById('eyeOpen');
    const eyeClosed = document.getElementById('eyeClosed');

    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            if (togglePassword) {
                togglePassword.style.display = passwordInput.value.length > 0 ? 'block' : 'none';
            }
        });
    }

    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            if (eyeOpen && eyeClosed) {
                eyeOpen.style.display = isPassword ? 'none' : 'inline';
                eyeClosed.style.display = isPassword ? 'inline' : 'none';
            }
        });
    }
});


async function handleLogin() {
    const username = document.getElementById('username').value.trim();
    // No validamos contraseña real para la demo

    if (!username) {
        Swal.fire({
            icon: 'warning',
            title: 'Campo Vacío',
            text: 'Por favor ingresa un nombre de usuario para la demo.',
            confirmButtonColor: '#d90429'
        });
        return;
    }

    console.log('Iniciando modo DEMO...');

    // Simulamos datos de usuario exitosos
    const empleadoDemo = {
        nombre: username, // Usamos el nombre que escribiste
        rol: "Administrador (Demo)"
    };

    // Guardamos en localStorage para que el Dashboard muestre el nombre
    localStorage.setItem('currentUser', empleadoDemo.nombre);
    localStorage.setItem('currentUserRole', empleadoDemo.rol);

    // Muestra la alerta de bienvenida
    await Swal.fire({
        icon: 'success',
        title: `¡Bienvenido a la Demo, ${empleadoDemo.nombre}!`,
        text: 'Ingresando al sistema...',
        timer: 1500,
        showConfirmButton: false,
        allowOutsideClick: false
    });
    
    // Redirección directa
    window.location.href = './bitacora.html';
}