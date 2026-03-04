async function getTop3Emphasis() {
    const apiUrl = "https://api.escuelajs.co/api/v1";
    try {
        const response = await fetch(`${apiUrl}/products?offset=0&limit=3`);
        if (!response.ok) throw new Error("Erro ao carregar API");
        const data = await response.json();
        setCard(data)
    } catch (error) {
        console.error(error);
        return [];
    }
}

async function loadFullCatalog() {
    const apiUrl = "https://api.escuelajs.co/api/v1/products";

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Erro ao carregar catálogo");

        const data = await response.json();

        setCardMenu(data);
    } catch (error) {
        console.error("Erro no Catálogo:", error);
    }
}

function setCard(data) {
    const clean = document.querySelector(".grid-container");
    if (!clean) return;

    clean.innerHTML = "";

    data.forEach(item => {
        const card = document.createElement("article");
        card.classList.add("card");

        let urlLimpa = item.images[0]

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${urlLimpa}" alt="${item.title}" class="card-img" onerror="this.src='https://placehold.co/600x400?text=Fashion+Store'">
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

        let urlLimpa = item.images[0]

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${urlLimpa}" alt="${item.title}" class="card-img" onerror="this.src='https://placehold.co/600x400?text=Fashion+Store'">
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

async function getProductDetails() {

    const urlParams = new URLSearchParams(window.location.search)
    const productId = urlParams.get('id')

    if (!productId) console.log("ID não encontrado")

    const apiUrl = `https://api.escuelajs.co/api/v1/products/${productId}`

    try {

        const response = await fetch(apiUrl)
        const data = await response.json();
        renderProductPage(data);

    } catch (error) {
        console.error("Erro ao carregar detalhes:", error);
        const container = document.querySelector("#featured-list");
        if (container) container.innerHTML = "<h2>Produto não encontrado.</h2>";
    }
}


function renderProductPage(data){
    const container = document.querySelector(".details-page")
    
    if(!container) return

    container.innerHTML = ""

    container.innerHTML = `
    <a href="menu.html" class="back-link" aria-label="Voltar para catálogo">
        &larr; Voltar para o Catálogo
    </a>
    <div id="product-detail" class="detail-container">
      <img src="${data.images[0]}" alt="Loading" class="detail-img">
      <div class="detail-info">
        <span class="card-category" style="font-size:1rem; margin-bottom:1rem; display:block;">
            ${data.category.name}
        </span>
        <h1>${data.title}</h1>
        <div class="detail-price">
            R$ ${data.price}
        </div>
        <p class="detail-description">
            ${data.description}
        </p>
        <button class="btn-primary" disabled>Adicionar ao Carrinho</button>
      </div>
    </div>
    `
}

async function loadCategories(){
    const apiUrl = "https://api.escuelajs.co/api/v1/categories?offset=0&limit=5"
    const response = await fetch(apiUrl)
    const data = await response.json();
    setCategories(data)
}

function setCategories(data){
    const select = document.querySelector("#category-filter")
    
    select.innerHTML = `<select id="category-filter" aria-label="Filtrar por Categoria" onchange="if(typeof filterProducts==='function') filterProducts(this.value)">
    <option value="">Todas as Categorias</option>`

    data.forEach(data => {
        select.innerHTML += `<option value="">${data.name}</option>`
    })

    select.innerHTML += " </select>"
}


function filterByCategory(data){

    const filter_category = document.querySelector("#category-filter")
    const grid_container = document.querySelector(".grid-container")
    
    filter_category.addEventListener("change", async(event) => {
    
        const productsCategory = data.filter(product => product.category.name === event.target.value)
    
        grid_container.innerHTML = ""
    
        productsCategory.forEach(produto => {
            setCard(produto);
        })
        
    })
    
    }
    


document.addEventListener("DOMContentLoaded", () => {

    const url = window.location.href.toLowerCase();

    console.log("Sistema verificando rota para:", url);

    if (url.includes("menu.html")) {
        console.log("Executando: loadFullCatalog");
        loadFullCatalog();
        loadCategories();
        filterByCategory();
    }   
    else if (url.includes("detail.html")) {
        console.log("Executando: getProductDetails");
        getProductDetails();
    }
    else {
        console.log("Executando: getTop3Emphasis");
        getTop3Emphasis();
    }
});

