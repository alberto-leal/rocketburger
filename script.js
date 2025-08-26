// Aguarda o documento HTML ser completamente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // ---- LÓGICA PARA ANIMAÇÃO DE SCROLL (FADE-IN) ----

    // Seleciona todos os elementos que devem ter a animação
    const elementsToFadeIn = document.querySelectorAll('.fade-in');

    // Configurações para o Intersection Observer
    // 'threshold: 0.1' significa que a animação começará quando 10% do elemento estiver visível
    const observerOptions = {
        root: null, // Observa em relação à viewport do navegador
        rootMargin: '0px',
        threshold: 0.1
    };

    // Cria um novo Observer
    const observer = new IntersectionObserver((entries, observer) => {
        // Percorre cada elemento que está sendo observado
        entries.forEach(entry => {
            // Se o elemento está visível na tela (intersecting)
            if (entry.isIntersecting) {
                // Adiciona a classe '.is-visible', que ativa a animação no CSS
                entry.target.classList.add('is-visible');
                // Para de observar este elemento para que a animação não se repita
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Pede ao observer para observar cada um dos elementos selecionados
    elementsToFadeIn.forEach(element => {
        observer.observe(element);
    });

    // ---- LÓGICA PARA O FORMULÁRIO DE CONTATO ----

    // Seleciona o formulário
    const contactForm = document.querySelector('.contact-form');
    
    // Adiciona um evento ao enviar o formulário
    contactForm.addEventListener('submit', (event) => {
        // Previne o comportamento padrão de recarregar a página
        event.preventDefault();

        // Simulação de envio: exibe um alerta de sucesso
        // Em um projeto real, aqui você faria uma requisição para um backend
        alert('Mensagem enviada! Logo entraremos em contato.');

        // Limpa os campos do formulário após o envio
        contactForm.reset();
    });

});
