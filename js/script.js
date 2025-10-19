// tema claro/escuro
const themeIcon = document.getElementById("theme-icon");

// verifica o tema salvo para manter na navegação
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.classList.remove("bx-moon");
    themeIcon.classList.add("bx-sun");
}

// alternar tema claro/escuro ao clicar
themeIcon.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeIcon.classList.remove("bx-moon");
        themeIcon.classList.add("bx-sun");
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.classList.remove("bx-sun");
        themeIcon.classList.add("bx-moon");
        localStorage.setItem("theme", "light");
    }
});

// validação de envio do formulário
const form = document.getElementById("contact-form");
const alertBox = document.getElementById("alert-box");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // regex para validação de padrão de email 'nome@dominio.com'

        if (!name || !email || !message) {
            showAlert("Por favor, preencha todos os campos.", true);
            return;
        }

        if (!emailPattern.test(email)) {
            showAlert("Por favor, insira um e-mail válido (ex: nome@dominio.com).", true);
            return;
        }

        // se tudo estiver correto
        form.reset();
        showAlert("Mensagem enviada com sucesso!");
    });
}

// função de exibição da mensagem (erro/sucesso)
function showAlert(message, isError = false) {
    alertBox.textContent = message;
    alertBox.classList.remove("hidden", "error", "success");

    if (isError) {
        alertBox.classList.add("error"); // vermelho para erro
    } else {
        alertBox.classList.add("success"); // verde para sucesso
    }

    // animação para caixa de alerta
    setTimeout(() => alertBox.classList.add("show"), 10);

    // fadeout para caixa de alerta
    setTimeout(() => {
        alertBox.classList.remove("show");
        setTimeout(() => alertBox.classList.add("hidden"), 300);
    }, 3000);
}

// menu hamburguer
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}
