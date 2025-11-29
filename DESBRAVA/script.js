const mapLinks = {
    "Dia de Fazenda Completo": "https://maps.app.goo.gl/MpakDGng3ZvnkCc4A",
    "Lavandário Refúgio do Sol": "https://maps.app.goo.gl/bkB6JMWjMatrANc79",
    "Café Colonial da Nonna": "https://maps.app.goo.gl/vJXkFpBzWxShjc148",
    "Cavalgada Rota dos Canyons": "https://maps.app.goo.gl/8TCoiW5NGqb8MFYt9",
    "Colha e Pague de Uvas": "https://www.google.com/maps/place/Vinícola+Família+Viel+e+Giardino+Viel/@-26.9918247,-52.8086671,12z",
    "Piquenique na Vinícola": "https://www.google.com/maps/place/Vinícola+Família+Viel+e+Giardino+Viel/@-26.9918247,-52.8086671,12z",
    "Trilha do Malacara":"https://maps.app.goo.gl/ofZ1fD4qY3neiWW68",
    "Tour na Vinícola Panceri":"https://maps.app.goo.gl/q4xsRA8fcn6dS7wx5",
    "Lavandário":"https://maps.app.goo.gl/zbGhkpWkh6Kd8rnd6",
    "Tour Cervejaria":"https://maps.app.goo.gl/DeFaauZVLay8JH9S7", 
    "Colheita de Maçã":"https://maps.app.goo.gl/7DauNYeTCr7pXNAAA",
    "Voo Livre":"https://maps.app.goo.gl/oExkgZ277D5TDZ3T7",
    "Granja Natter":"https://maps.app.goo.gl/J2q1MyFWRsBKkkBx5",
    "Experiência de Ordenha":"https://maps.app.goo.gl/n29gx73MeJn3YtNHA",
    "Colha e Pague":"https://maps.app.goo.gl/n29gx73MeJn3YtNHA",
    "Culinária Tradicional Balseiro":"https://maps.app.goo.gl/CacL5JarXzniANRk7",
    "Cavalgada ao Pôr do Sol": "https://maps.app.goo.gl/8TCoiW5NGqb8MFYt9",
};

document.addEventListener('DOMContentLoaded', function() {
    checkLoginState();

    if(window.location.pathname.includes('viajante.html')) {
        verificarDadosAntigos();
        
        inicializarReservasPadrao();
        renderReservations();
        setupCardClickEvents(); 
        
        const urlParams = new URLSearchParams(window.location.search);
        if(urlParams.get('view') === 'reservas') {
            switchView('reservas');
        }
    } else {
        setupCardClickEvents();
    }

    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    if(searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            window.location.href = `explorar.html?busca=${searchInput.value}`;
        });
    }
});

// --- DADOS PADRÃO ---
const reservasPadrao = [
    {
        id: 1,
        img: "img/colhauva.jpg",
        title: "Colha e Pague de Uvas",
        status: "Confirmada",
        date: "2025-12-12",
        time: "09:00",
        guests: 2,
        location: "Chapecó, SC",
        total: "R$ 170,00",
        mapQuery: "Vinícola, Chapecó - SC"
    },
    {
        id: 2,
        img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80",
        title: "Café Colonial da Nonna",
        status: "Concluída",
        date: "2025-10-15",
        time: "16:00",
        guests: 4,
        location: "Nova Veneza, SC",
        total: "R$ 190,00",
        mapQuery: "Restaurante Veneza, Nova Veneza - SC"
    },
    {
        id: 1001, 
        img: "https://images.unsplash.com/photo-1584225064785-c62a8b43d148?auto=format&fit=crop&w=300&q=80",
        title: "Tour Cervejaria",
        status: "Confirmada",
        date: "2025-11-27",
        time: "08:00",
        guests: 2,
        location: "Treze Tílias, SC",
        total: "R$ 100,00",
        mapQuery: "Cervejaria, Treze Tílias - SC"
    }
];

// Função para limpar dados antigos e quebrados
function verificarDadosAntigos() {
    const dados = JSON.parse(localStorage.getItem('minhasReservas') || '[]');
    if (dados.length > 0 && !dados[0].mapQuery) {
        localStorage.removeItem('minhasReservas');
    }
}

function inicializarReservasPadrao() {
    const salvas = JSON.parse(localStorage.getItem('minhasReservas') || '[]');
    
    // VERIFICAÇÃO DE SEGURANÇA:
    // Se não tiver nenhuma reserva salva OU se não tiver a Cervejaria salva,
    // ele reseta para o padrão novo
    const temCervejaria = salvas.some(r => r.title === "Tour Cervejaria");

    if (salvas.length === 0 || !temCervejaria) {
        localStorage.setItem('minhasReservas', JSON.stringify(reservasPadrao));
        console.log("Reservas padrão atualizadas com Cervejaria.");
    }
}

// --- MAPAS E DETALHES ---
function verDetalhes(id) {
    const reservas = JSON.parse(localStorage.getItem('minhasReservas') || '[]');
    // O ID pode vir como string ou number, == compara os dois
    const reserva = reservas.find(r => r.id == id);

    if (reserva) {
        // Preenche imagem se existir no modal (adicionado para garantir)
        const modalImg = document.querySelector('#modal-detalhes img');
        if(modalImg && reserva.img) modalImg.src = reserva.img;

        // Preenche textos
        document.getElementById('detail-title').innerText = reserva.title;
        
        const dateEl = document.getElementById('detail-date');
        if(dateEl) dateEl.innerText = formatDate(reserva.date);
        
        const timeEl = document.getElementById('detail-time');
        if(timeEl) timeEl.innerText = reserva.time;
        
        const locEl = document.getElementById('detail-location');
        if(locEl) locEl.innerText = reserva.location;

        // --- MAPA ---
        const query = reserva.mapQuery || reserva.location;
        const mapUrl = `https://maps.google.com/maps?q=$${encodeURIComponent(query)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
        
        const mapFrame = document.getElementById('detail-map');
        if(mapFrame) {
            mapFrame.src = mapUrl;
        }

        openModal('modal-detalhes');
    }
}


// --- RESTO DAS FUNÇÕES (UI, FILTROS, AGENDAMENTO) ---

function renderReservations() {
    const container = document.getElementById('lista-reservas-container');
    if(!container) return;

    const reservas = JSON.parse(localStorage.getItem('minhasReservas') || '[]');
    
    const reservasParaMostrar = reservas.filter(res => res.id > 1000); 

    if(reservasParaMostrar.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; color:#999; margin: 2rem 0; padding: 20px; border: 1px dashed #ddd; border-radius: 12px;">
                <p>Nenhuma reserva nova agendada.</p>
            </div>`;
        return;
    }

    container.innerHTML = reservasParaMostrar.map(res => {
        return `
        <div class="reservation-card">
            <img src="${res.img}" class="res-img" alt="${res.title}">
            <div class="res-info">
                <div class="res-header">
                    <h3>${res.title}</h3>
                    <span class="res-status status-confirmed">${res.status}</span>
                </div>
                <div class="res-date">
                    <i class="fa-regular fa-calendar"></i> ${formatDate(res.date)} • ${res.time}
                    <span style="margin-left: 10px; font-size: 0.8rem;">(${res.guests} pessoas)</span>
                </div>
                <p class="location"><i class="fa-solid fa-location-dot"></i> ${res.location}</p>
                <p style="margin-top:5px; font-weight:bold; color:var(--primary-color)">${res.total}</p>
            </div>
            <div class="res-actions">
                <button class="btn-outline-small" onclick="verDetalhes(${res.id})">Detalhes</button>
                <button class="btn-outline-small" style="color:#ef4444; border-color:#ef4444" onclick="cancelarReserva(${res.id})">Cancelar</button>
            </div>
        </div>`;
    }).join('');
}

function setupCardClickEvents() {
    const cards = document.querySelectorAll('.card, .match-card');
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            if(e.target.closest('.btn-like') || e.target.closest('.btn-register')) return;

            const img = card.querySelector('img').src;
            const title = card.querySelector('h3').innerText;
            
            let location = "Localização Indefinida";
            let price = 0;

            const locEl = card.querySelector('.location');
            if(locEl) location = locEl.innerText;

            const priceEl = card.querySelector('.price');
            if(priceEl) {
                const priceText = priceEl.innerText; 
                price = parseFloat(priceText.replace('R$', '').split('/')[0].trim());
            }

            openBookingModal(img, title, location, price);
        });
    });
}

function openBookingModal(img, title, loc, price) {
    const modal = document.getElementById('modal-agendar');

    document.getElementById('booking-img').src = img;
    document.getElementById('booking-title').innerText = title;
    document.getElementById('booking-location').innerText = loc;
    document.getElementById('booking-price-value').value = price;
    document.getElementById('booking-price-display').innerText = `R$ ${price}`;

    const mapBtn = document.getElementById('booking-map-btn');
    if (mapBtn) { 
        if (mapLinks[title]) {
            mapBtn.href = mapLinks[title];
            mapBtn.style.display = "block";
        } else {
            mapBtn.style.display = "none";
        }
    }

    updateTotal();
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('booking-date').min = today;

    modal.style.display = 'flex';
}


function updateTotal() {
    const price = parseFloat(document.getElementById('booking-price-value').value);
    const guests = parseInt(document.getElementById('booking-guests').value) || 1;
    const total = price * guests;
    const totalEl = document.getElementById('booking-total');
    if(totalEl) totalEl.innerText = `R$ ${total.toFixed(2)}`;
}

function confirmBooking() {
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    
    if(!date || !time) {
        alert("Por favor, selecione dia e horário.");
        return;
    }

    const location = document.getElementById('booking-location').innerText;

    const novaReserva = {
        id: Date.now(), 
        img: document.getElementById('booking-img').src,
        title: document.getElementById('booking-title').innerText,
        location: location,
        date: date,
        time: time,
        guests: document.getElementById('booking-guests').value,
        total: document.getElementById('booking-total').innerText,
        status: 'Confirmada',
        mapQuery: location
    };

    let reservas = JSON.parse(localStorage.getItem('minhasReservas') || '[]');
    reservas.unshift(novaReserva);
    localStorage.setItem('minhasReservas', JSON.stringify(reservas));

    const modal = document.getElementById('modal-agendar');
    if(modal) modal.style.display = 'none';

    if(window.location.pathname.includes('viajante.html')) {
        renderReservations();
        switchView('reservas');
    } else {
        window.location.href = 'viajante.html?view=reservas';
    }
}

function formatDate(dateString) {
    if(!dateString) return "--/--/----";
    const datePart = dateString.split('-');
    if(datePart.length === 3) {
        return `${datePart[2]}/${datePart[1]}/${datePart[0]}`;
    }
    return dateString;
}

function cancelarReserva(id) {
    if(confirm("Deseja realmente cancelar esta reserva?")) {
        let reservas = JSON.parse(localStorage.getItem('minhasReservas') || '[]');
        reservas = reservas.filter(r => r.id !== id);
        localStorage.setItem('minhasReservas', JSON.stringify(reservas));
        renderReservations();
    }
}

function realizarCadastro(event) {
    event.preventDefault();
    const nomeInput = document.getElementById('nomeCadastro');
    const nomeSalvo = nomeInput ? nomeInput.value : "Viajante";
    localStorage.setItem('nomeUsuario', nomeSalvo);
    localStorage.setItem('usuarioLogado', 'true');
    window.location.href = 'viajante.html';
}

function realizarLogin(event) {
    event.preventDefault();
    const tipoLogin = localStorage.getItem('tipoLogin');

    if (!localStorage.getItem('nomeUsuario')) {
        localStorage.setItem('nomeUsuario', 'Ana');
    }
    localStorage.setItem('usuarioLogado', 'true');

    if (tipoLogin === 'anfitriao') {
        window.location.href = 'painel.html';
    } else {
        window.location.href = 'viajante.html';
    }
}

function realizarLogout() {
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'index.html';
}

function checkLoginState() {
    const isLogged = localStorage.getItem('usuarioLogado') === 'true';
    if (isLogged) {
        const authButtons = document.querySelector('.auth-buttons');
        const container = document.querySelector('.nav-container');
        const existingUserMenu = document.querySelector('.user-menu');
        const nomeExibicao = localStorage.getItem('nomeUsuario') || 'Viajante';

        if (existingUserMenu) {
            const nomeSpan = existingUserMenu.querySelector('.user-name');
            if(nomeSpan) nomeSpan.innerText = `Olá, ${nomeExibicao}`;
            return;
        }

        if (authButtons) {
            authButtons.remove();
            const userMenuHTML = `
                <div class="user-menu" onclick="toggleUserMenu()">
                    <span class="user-name">Olá, ${nomeExibicao}</span>
                    <i class="fa-solid fa-chevron-down" style="font-size: 0.8rem; color: #666;"></i>

                    <div class="user-dropdown" id="userDropdown">
                        <a href="viajante.html"><i class="fa-solid fa-compass"></i> Painel do Viajante</a>
                        <a href="viajante.html?view=reservas"><i class="fa-solid fa-ticket"></i> Minhas Reservas</a>
                        <hr>
                        <a href="#" onclick="realizarLogout()" style="color: #ef4444;"><i class="fa-solid fa-right-from-bracket"></i> Sair</a>
                    </div>
                </div>
                <div class="mobile-menu-icon"><i class="fa-solid fa-bars"></i></div>
            `;
            container.insertAdjacentHTML('beforeend', userMenuHTML);
        }
    }
}

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if(dropdown) dropdown.classList.toggle('show');
}

window.onclick = function(event) {
    if (!event.target.closest('.user-menu')) {
        var d = document.getElementsByClassName("user-dropdown");
        for (var i=0; i<d.length; i++) if (d[i].classList.contains('show')) d[i].classList.remove('show');
    }
    if (event.target.classList.contains('modal-overlay')) {
        event.target.style.display = "none";
    }
}

function switchView(viewName) {
    const viewExplorar = document.getElementById('view-explorar');
    if(!viewExplorar) return;

    document.getElementById('view-explorar').style.display = 'none';
    document.getElementById('view-reservas').style.display = 'none';
    const viewMatches = document.getElementById('view-matches');
    if(viewMatches) viewMatches.style.display = 'none';

    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(el => el.classList.remove('active'));

    if (viewName === 'explorar') {
        document.getElementById('view-explorar').style.display = 'block';
        const active = document.querySelector('[onclick="switchView(\'explorar\')"]');
        if(active) active.classList.add('active');
    } else if (viewName === 'reservas') {
        document.getElementById('view-reservas').style.display = 'block';
        const active = document.querySelector('[onclick="switchView(\'reservas\')"]');
        if(active) active.classList.add('active');
        renderReservations(); // Garante que a lista atualiza ao clicar na aba
    } else if (viewName === 'matches') {
        if(viewMatches) {
            viewMatches.style.display = 'block';
            const active = document.querySelector('[onclick="switchView(\'matches\')"]');
            if(active) active.classList.add('active');
        }
    }
}

function openModal(modalId) {
    const m = document.getElementById(modalId);
    if(m) m.style.display = 'flex';
}
function closeModal(modalId) {
    const m = document.getElementById(modalId);
    if(m) m.style.display = 'none';
}

function filterCards(category, btnElement) {
    const cards = document.querySelectorAll('.match-card');
    const buttons = document.querySelectorAll('.vibe-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'todos' || cardCategory === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function rate(stars) {
    const allStars = document.querySelectorAll('.star-rating i');
    allStars.forEach((star, index) => {
        if (index < stars) {
            star.classList.add('active'); star.classList.remove('fa-regular'); star.classList.add('fa-solid');
        } else {
            star.classList.remove('active'); star.classList.add('fa-regular'); star.classList.remove('fa-solid');
        }
    });
}
function submitReview() { alert("Enviado!"); closeModal('modal-avaliar'); }