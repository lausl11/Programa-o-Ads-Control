// =================================
//  ANIMAÇÃO
// =================================


const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});




// =================================
// FILTRO DE PREÇO
// =================================

const minPrice = document.getElementById("min-price");
const maxPrice = document.getElementById("max-price");

const minLabel = document.getElementById("min-price-label");
const maxLabel = document.getElementById("max-price-label");

const rangeProgress = document.getElementById("range-progress");

const priceMin = Number(minPrice.min);
const priceMax = Number(minPrice.max);

const formatPrice = (value) => {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 0
    });
};

function updatePriceRange() {

    let min = Number(minPrice.value);
    let max = Number(maxPrice.value);

    const minGap = 50000;

    // Impede os marcadores de se cruzarem

    if (max - min < minGap) {

        if (document.activeElement === minPrice) {
            minPrice.value = max - minGap;
        } else {
            maxPrice.value = min + minGap;
        }

        min = Number(minPrice.value);
        max = Number(maxPrice.value);
    }

    // Atualiza os valores escritos

    minLabel.textContent = formatPrice(min);
    maxLabel.textContent =
        max === priceMax
            ? formatPrice(max) + "+"
            : formatPrice(max);

    // Calcula a posição dos marcadores

    const minPercent =
        ((min - priceMin) / (priceMax - priceMin)) * 100;

    const maxPercent =
        ((max - priceMin) / (priceMax - priceMin)) * 100;

    // Atualiza a faixa dourada

    rangeProgress.style.left = minPercent + "%";

    rangeProgress.style.width =
        (maxPercent - minPercent) + "%";
}

minPrice.addEventListener("input", updatePriceRange);
maxPrice.addEventListener("input", updatePriceRange);

updatePriceRange();


/* =================================
   FILTRO DINÂMICO DE LOCALIZAÇÃO
================================= */

const citySelect = document.getElementById("city");
const neighborhoodSelect = document.getElementById("neighborhood");

// Bairros organizados por cidade.
// Preencheremos após confirmar a relação no vídeo.

const neighborhoodsByCity = {
    bertioga: [],
    guaruja: [],
    guarulhos: [],
    itanhaem: [],
    itariri: [],
    peruibe: []
};

// Atualiza os bairros conforme a cidade

citySelect.addEventListener("change", function () {

    const selectedCity = citySelect.value;

    // Limpa as opções anteriores

    neighborhoodSelect.innerHTML = "";

    if (!selectedCity) {

        neighborhoodSelect.disabled = true;

        neighborhoodSelect.innerHTML = `
            <option value="">
                Selecione uma cidade primeiro
            </option>
        `;

        return;
    }

    const neighborhoods = neighborhoodsByCity[selectedCity];

    if (!neighborhoods || neighborhoods.length === 0) {

        neighborhoodSelect.disabled = true;

        neighborhoodSelect.innerHTML = `
            <option value="">
                Bairros ainda não cadastrados
            </option>
        `;

        return;
    }


    // Adiciona os bairros correspondentes

    neighborhoods.forEach(function (neighborhood) {

        const option = document.createElement("option");

        option.value = neighborhood.value;
        option.textContent = neighborhood.name;

        neighborhoodSelect.appendChild(option);

    });

});
