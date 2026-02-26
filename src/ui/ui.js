export function showPokemon(pokemon) {
    if (!pokemon) return;

    //Datos del pokemos 
    document.getElementById("pokemon-img").src = pokemon.sprite;
    document.getElementById("pokemon-name").textContent = capitalize(pokemon.name);
    document.getElementById("pokemon-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");

    //Tipos 
    const typesDiv = document.querySelector(".types");
    typesDiv.innerHTML = "";

    pokemon.types.forEach(t => {
        const span = document.createElement("span");
        span.classList.add("type", t);
        span.textContent = capitalize(t);
        typesDiv.appendChild(span);

    });

    document.getElementById("pokemon-img")
        .addEventListener("click", () => showModal(pokemon));


    //Modal
    function showModal(pokemon) {

        const modal = document.getElementById("pokemon-modal");

        // Datos básicos
        document.getElementById("modal-img").src = pokemon.sprite;
        document.getElementById("modal-name").textContent = capitalize(pokemon.name);
        document.getElementById("modal-id").textContent = "#" + pokemon.id;

        document.getElementById("modal-height").textContent = pokemon.height;
        document.getElementById("modal-weight").textContent = pokemon.weight;

        // HABILIDADES
        const abilitiesSpan = document.getElementById("modal-abilities");
        abilitiesSpan.textContent = pokemon.abilities.join(", ");

        // ESTADÍSTICAS
        const statsDiv = document.getElementById("modal-stats");
        statsDiv.innerHTML = "<h3>Estadísticas</h3>";

        pokemon.stats.forEach(s => {
        const p = document.createElement("p");

        //Definimos el api
        p.innerHTML = `<strong>${capitalize(s.stat)}:</strong> ${s.base}`;
        statsDiv.appendChild(p);
    });

        // Mostrar modal
        modal.classList.remove("hidden");
    }
}



// Cerrar modal
const modal = document.getElementById("pokemon-modal");
const closeBtn = document.getElementById("close-modal");

closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}