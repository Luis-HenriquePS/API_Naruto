function getCharacters() {
    let character = document.querySelector('#nome').value;
    const resultDiv = document.getElementById('resultDiv');
    let message = "";

    fetch('https://naruto-br-api.site/characters')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            character = character.charAt(0).toUpperCase() + character.slice(1);
            
            data.forEach(char => {

                if (char.name.includes(character)) {
                    message += `
                    <div class="character">
                        <img src="${char.profile_image}" alt="">
                        <div>
                            <p><strong>Nome:</strong> ${char.name}</p>
                            <p><strong>Vila:</strong> ${char.village.name}</p>
                            <p><strong>Rank:</strong> ${char.rank}</p>
                            <p><strong>Resumo:</strong> ${char.summary}</p>
                        </div>
                    </div>
                    <br>`;
                    console.log(char.name);
                }
            });
            resultDiv.innerHTML = message;
        }
        );

}

const allInputs = document.querySelectorAll('input[type="text"]');
allInputs.forEach(inp => inp.value = "");