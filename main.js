'use strict';

// --- Dados dos Módulos para Conteúdo Dinâmico (Necessário para Modulo.html) ---
const moduleData = {
    colaboradores: {
        title: "Gestão de Colaboradores",
        description: "O módulo de Gestão de Colaboradores permite gerenciar o ciclo de vida completo do funcionário na empresa, desde o cadastro até o desligamento. É a base para todas as outras operações de RH.",
        features: [
            "Cadastro completo de funcionários (dados pessoais, contatos, documentos)",
            "Consulta e atualização de informações em tempo real",
            "Controle de cargos, salários e setores (histórico e atual)",
            "Gestão de documentos digitais e anexos (contratos, atestados)",
            "Controle de férias, licenças e ausências"
        ]
    },
    pagamento: {
        title: "Folha de Pagamento",
        description: "Automatize processos críticos de remuneração, garantindo a conformidade legal e a precisão nos cálculos de salários, impostos e contribuições.",
        features: [
            "Cálculo automático de salários, horas extras e adicionais noturnos",
            "Gestão de benefícios (vale-transporte, plano de saúde, alimentação)",
            "Emissão e envio de contracheques detalhados em PDF",
            "Geração de relatórios financeiros e contábeis para auditoria",
            "Integração com e-Social e sistemas bancários para pagamento"
        ]
    },
    desempenho: {
        title: "Avaliações de Desempenho",
        description: "Transforme a gestão de talentos com ciclos de avaliação justos, transparentes e focados no desenvolvimento profissional e feedback contínuo.",
        features: [
            "Formulários de avaliação personalizados (90º, 180º, 360º)",
            "Registro de feedbacks contínuos e individuais",
            "Definição e acompanhamento de metas (OKR e KPI)",
            "Métricas de desempenho por cargo e setor",
            "Planos de Desenvolvimento Individual (PDI) gerados automaticamente"
        ]
    },
    treinamento: {
        title: "Gestão de Treinamentos",
        description: "Promova a capacitação contínua, desenvolvendo as habilidades e o conhecimento da sua equipe de forma estratégica.",
        features: [
            "Catálogo e cadastro de cursos, workshops e eventos",
            "Controle de participação, frequência e notas dos colaboradores",
            "Emissão de certificados digitais de conclusão",
            "Relatórios de capacitação e cálculo de ROI (Retorno sobre Investimento)",
            "Mapeamento de necessidades de treinamento (LNT)"
        ]
    },
    acesso: {
        title: "Gestão de Acessos",
        description: "Garanta a segurança e a integridade dos dados do sistema, controlando quem acessa o quê através de perfis de usuário personalizados.",
        features: [
            "Login seguro com autenticação de dois fatores (opcional)",
            "Níveis de permissão personalizados baseados em função (RH, Admin, Colaborador)",
            "Controle de acesso a documentos e relatórios sensíveis",
            "Auditoria de segurança e logs de acesso detalhados",
            "Gerenciamento de senhas e políticas de expiração"
        ]
    },
    relatorios: {
        title: "Relatórios e Dashboards",
        description: "Tome decisões estratégicas com base em dados concretos e visualizações intuitivas de todos os processos de RH.",
        features: [
            "Dashboard interativo e personalizável (BI)",
            "Indicadores de turnover, absenteísmo e horas extras",
            "Métricas de folha de pagamento e custos com pessoal",
            "Relatórios personalizados para exportação (PDF, Excel, CSV)",
            "Análise preditiva de tendências de RH"
        ]
    }
};


// --- Funções Auxiliares (Acessíveis globalmente) ---

/**
 * Alterna a visibilidade do menu de navegação em telas pequenas (Menu Hamburguer).
 */
window.toggleMenu = function() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
    const hamburger = document.querySelector('.hamburger');
    hamburger.classList.toggle('open');
}

/**
 * Exibe o conteúdo detalhado do módulo clicado na página Modulo.html.
 * @param {string} moduleId - O ID do módulo (e.g., 'colaboradores').
 */
window.showModuleDetails = function(moduleId) {
    const detailContainer = document.getElementById('module-detail-container');
    const detailTitle = document.getElementById('module-detail-title');
    const detailContent = document.getElementById('module-detail-content');
    const moduleCards = document.querySelectorAll('.module-card');
    const notification = document.getElementById('notification');
    
    // Função para notificação temporária (se showNotification não estiver no escopo global)
    const localShowNotification = (message, type = 'success') => {
        if (notification) {
            notification.textContent = message;
            notification.className = 'notification';
            notification.classList.add(type, 'show');
            setTimeout(() => notification.classList.remove('show'), 3000);
        }
    };

    const data = moduleData[moduleId];

    if (!data) {
        localShowNotification('Conteúdo do módulo não encontrado. ID: ' + moduleId, 'error');
        return;
    }

    // 1. Limpa o estado 'active' de todos os cartões e define o ativo
    moduleCards.forEach(card => card.classList.remove('active'));
    // Encontra o cartão clicado usando o atributo data-module
    const activeCard = document.querySelector(`[data-module="${moduleId}"]`);
    if (activeCard) {
        activeCard.classList.add('active');
    }

    // 2. Constrói o HTML de funcionalidades
    let featuresHtml = `<p>${data.description}</p>`;
    featuresHtml += '<h3>Funcionalidades Chave</h3>';
    featuresHtml += '<ul>';
    data.features.forEach(feature => {
        featuresHtml += `<li>${feature}</li>`;
    });
    featuresHtml += '</ul>';

    // 3. Atualiza o contêiner de detalhes
    detailTitle.textContent = data.title;
    detailContent.innerHTML = featuresHtml;
    
    // 4. Mostra o contêiner de detalhes
    detailContainer.classList.remove('hidden');

    // 5. Rola a tela para a seção de detalhes
    detailContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


document.addEventListener('DOMContentLoaded', function() {

    // --- Cache de Elementos do DOM ---
    const notification = document.getElementById('notification');
    
    // --- Estado da Aplicação e LocalStorage ---
    const defaultUsers = {
        'admin': { password: 'admin123', name: 'Administrador', role: 'Administrador', type: 'admin' },
        'rh': { password: 'rh123', name: 'Maria Silva', role: 'Analista de RH', type: 'rh' },
        'colaborador': { password: 'col123', name: 'João Santos', role: 'Desenvolvedor', type: 'colaborador' }
    };
    let users = JSON.parse(localStorage.getItem('sgrh_users')) || defaultUsers;
    
    function saveUsersToLocalStorage() {
        localStorage.setItem('sgrh_users', JSON.stringify(users));
    }

    if (!localStorage.getItem('sgrh_users')) {
        saveUsersToLocalStorage();
    }

    // --- Funções de UI e Autenticação ---
    function showNotification(message, type = 'success') {
        if (notification) {
            notification.textContent = message;
            notification.className = 'notification';
            notification.classList.add(type, 'show');
            setTimeout(() => notification.classList.remove('show'), 3000);
        }
    }

    function handleLogin(event) {
        event.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const user = users[username];

        if (user && user.password === password) {
            // Armazena o usuário ativo temporariamente para uso no painel
            localStorage.setItem('sgrh_currentUser', JSON.stringify({ 
                username: username, 
                name: user.name, 
                role: user.role, 
                type: user.type 
            }));

            showNotification('Login bem-sucedido! Redirecionando...', 'success');
            setTimeout(() => {
                // Navega para o painel principal
                window.location.href = './PainelUsuer.html';
            }, 1000);
        } else {
            showNotification('Credenciais inválidas.', 'error');
        }
    }

    function handleRegistration(event) {
        event.preventDefault();
        const name = document.getElementById('regName').value;
        const username = document.getElementById('regUsername').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        const userType = document.getElementById('regUserType').value;

        if (!userType) {
            showNotification('Por favor, selecione um tipo de usuário.', 'error');
            return;
        }
        if (password !== confirmPassword) {
            showNotification('As senhas não coincidem.', 'error');
            return;
        }
        if (users[username]) {
            showNotification('Este nome de usuário já existe.', 'error');
            return;
        }

        const roles = { admin: 'Administrador', rh: 'Analista de RH', colaborador: 'Colaborador' };
        users[username] = { password: password, name: name, role: roles[userType], type: userType };
        saveUsersToLocalStorage();
        showNotification('Cadastro realizado com sucesso! Redirecionando...', 'success');
        setTimeout(() => {
            window.location.href = 'Login.html';
        }, 2000);
    }
    
    // --- Event Listeners (Conexão entre HTML e JavaScript) ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistration);
    }

    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁️' : '🙈';
        });
    }

    // Se estiver na página do painel, exibe a saudação (necessário para a próxima etapa)
    if (document.body.classList.contains('painel-page')) {
        const currentUser = JSON.parse(localStorage.getItem('sgrh_currentUser'));
        const userGreeting = document.getElementById('user-greeting');
        if (currentUser && userGreeting) {
            userGreeting.textContent = `Bem-vindo(a), ${currentUser.name} (${currentUser.role})`;
        } else if (userGreeting) {
            userGreeting.textContent = 'Usuário não autenticado.';
            // Opcional: Redirecionar para login se não houver usuário
            // setTimeout(() => window.location.href = './Login.html', 3000); 
        }
    }
});