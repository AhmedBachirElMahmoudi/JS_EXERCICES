class Animal {
    crier() {
        return "L'animal fait un bruit.";
    }
}

class Chien extends Animal {
    crier() {
        return "Je aboie 🐶";
    }
}

class Chat extends Animal {
    crier() {
        return "Je miaule 🐱";
    }
}

function setupExercice4() {
    const outputDiv = document.getElementById('exercice4-output');
    const btnParams = document.getElementById('btn-exercice4');

    if (btnParams) {
        btnParams.addEventListener('click', () => {
            outputDiv.innerHTML = '';
            const animaux = [new Chien(), new Chat(), new Chien(), new Chat()];

            animaux.forEach(animal => {
                const div = document.createElement('div');
                div.style.cssText = `
                    padding: 0.75rem; 
                    margin-bottom: 0.5rem;
                    border-radius: 6px; 
                    font-family: 'JetBrains Mono', monospace; 
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    color: var(--text-primary);
                `;
                div.textContent = animal.crier();
                outputDiv.appendChild(div);
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', setupExercice4);
