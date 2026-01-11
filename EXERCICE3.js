class Personne {
    #nom;
    #prenom;

    constructor(nom, prenom) {
        if (new.target === Personne) {
            throw new Error("Impossible d'instancier la classe abstraite 'Personne' directement.");
        }
        this.#nom = nom;
        this.#prenom = prenom;
    }

    get nom() {
        return this.#nom;
    }

    get prenom() {
        return this.#prenom;
    }

    sePresenter() {
        return `Je m'appelle ${this.#prenom} ${this.#nom}.`;
    }
}

class Etudiant extends Personne {
    #niveau;

    constructor(nom, prenom, niveau) {
        super(nom, prenom);
        this.#niveau = niveau;
    }

    get niveau() {
        return this.#niveau;
    }

    sePresenter() {
        return `Je m'appelle ${this.prenom} ${this.nom} et je suis étudiant en ${this.#niveau}.`;
    }
}

function setupExercice3() {
    const outputDiv = document.getElementById('exercice3-output');
    const etudiantForm = document.getElementById('create-etudiant-form');

    function logOutput(message, type = 'info') {
        const div = document.createElement('div');
        div.style.cssText = `
            padding: 0.75rem; 
            border-radius: 6px; 
            font-family: 'JetBrains Mono', monospace; 
            font-size: 0.9em;
            background: ${type === 'etudiant' ? 'rgba(168, 85, 247, 0.1)' : 'rgba(148, 163, 184, 0.1)'};
            color: ${type === 'etudiant' ? '#d8b4fe' : '#e2e8f0'};
            border: 1px solid ${type === 'etudiant' ? 'rgba(168, 85, 247, 0.2)' : 'rgba(148, 163, 184, 0.2)'};
        `;
        div.textContent = message;
        outputDiv.insertBefore(div, outputDiv.firstChild);
    }

    if (etudiantForm) {
        etudiantForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nom = document.getElementById('etudiant-nom').value;
            const prenom = document.getElementById('etudiant-prenom').value;
            const niveau = document.getElementById('etudiant-niveau').value;
            try {
                const etudiant = new Etudiant(nom, prenom, niveau);
                logOutput(etudiant.sePresenter(), 'etudiant');
                etudiantForm.reset();
            } catch (error) {
                console.error(error);
                logOutput(error.message, 'error');
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', setupExercice3);