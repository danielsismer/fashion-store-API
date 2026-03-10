// 1. Variável Global
let todosOsProdutos = [];

// 2. Funções de Busca da API
async function getTop3Emphasis() {
    const apiUrl = "https://api.escuelajs.co/api/v1";
    try {
        const response = await fetch(`${apiUrl}/products?offset=0&limit=3`);
        if (!response.ok) throw new Error("Erro ao carregar API");
        const data = await response.json();
        setCard(data); // Renderiza no grid-container
    } catch (error) {
        console.error(error);
    }
}

async function loadFullCatalog() {
    const apiUrl = "https://api.escuelajs.co/api/v1/products";
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Erro ao carregar catálogo");
        todosOsProdutos = await response.json(); 
        setCardMenu(todosOsProdutos); // Renderiza no products-list
    } catch (error) {
        console.error("Erro no Catálogo:", error);
    }
}

async function loadCategories() {
    const apiUrl = "https://api.escuelajs.co/api/v1/categories?offset=0&limit=5";
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        setCategories(data);
    } catch (error) {
        console.error("Erro ao carregar categorias:", error);
    }
}

async function getProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (!productId) return;

    const apiUrl = `https://api.escuelajs.co/api/v1/products/${productId}`;
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        renderProductPage(data);
    } catch (error) {
        console.error("Erro ao carregar detalhes:", error);
    }
}

// 3. Funções de Renderização e Filtro
function setCard(data) {
    const clean = document.querySelector(".grid-container");
    if (!clean) return;
    clean.innerHTML = "";
    data.forEach(item => {
        const card = document.createElement("article");
        card.classList.add("card");
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${item.images[0]}" alt="${item.title}" class="card-img" onerror="this.src='https://placehold.co/600x400?text=Fashion+Store'">
            </div>
            <div class="card-content">
                <span class="card-category">${item.category.name}</span>
                <h3 class="card-title">${item.title}</h3>
                <div class="card-footer">
                    <span class="card-price">R$ ${item.price},00</span>
                    <a href="detail.html?id=${item.id}" class="btn-primary btn-small">Ver Detalhes</a>
                </div>
            </div>`;
        clean.appendChild(card);
    });
}

function setCardMenu(data) {
    const clean = document.querySelector("#products-list");
    if (!clean) return;
    clean.innerHTML = "";
    data.forEach(item => {
        const card = document.createElement("article");
        card.classList.add("card");
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${item.images[0]}" alt="${item.title}" class="card-img" onerror="this.src='https://placehold.co/600x400?text=Fashion+Store'">
            </div>
            <div class="card-content">
                <span class="card-category">${item.category.name}</span>
                <h3 class="card-title">${item.title}</h3>
                <div class="card-footer">
                    <span class="card-price">R$ ${item.price},00</span>
                    <a href="detail.html?id=${item.id}" class="btn-primary btn-small">Ver Detalhes</a>
                </div>
            </div>`;
        clean.appendChild(card);
    });
}

function renderProductPage(data) {
    const container = document.querySelector(".details-page");
    if (!container) return;
    container.innerHTML = `
        <a href="menu.html" class="back-link">&larr; Voltar para o Catálogo</a>
        <div class="detail-container">
            <img src="${data.images[0]}" alt="${data.title}" class="detail-img">
            <div class="detail-info">
                <h1>${data.title}</h1>
                <p>R$ ${data.price}</p>
                <p>${data.description}</p>
            </div>
        </div>`;
}

function setCategories(data) {
    const select = document.querySelector("#category-filter");
    if (!select) return;
    select.innerHTML = `<option value="">Todas as Categorias</option>`;
    data.forEach(item => {
        select.innerHTML += `<option value="${item.id}">${item.name}</option>`;
    });
}

function filterProducts(categoryId) {
    const listaFiltrada = categoryId === "" 
        ? todosOsProdutos 
        : todosOsProdutos.filter(prod => prod.category.id == categoryId);
    setCardMenu(listaFiltrada);
}

// 4. Inicialização
document.addEventListener("DOMContentLoaded", () => {
    const url = window.location.href.toLowerCase();

    if (url.includes("menu.html")) {
        loadFullCatalog();
        loadCategories();
    } else if (url.includes("detail.html")) {
        getProductDetails();
    } else {
        getTop3Emphasis();
    }
});