class PersonneEcole {
    #nom;
    #email;

    constructor(nom, email) {
        if (new.target === PersonneEcole) {
            throw new Error("Impossible d'instancier la classe abstraite 'PersonneEcole'.");
        }
        this.#nom = nom;
        this.#email = email;
    }

    get nom() { return this.#nom; }
    get email() { return this.#email; }

    sePresenter() {
        return `Je m'appelle ${this.#nom} et mon email est ${this.#email}.`;
    }
}

class EtudiantEcole extends PersonneEcole {
    #niveau;
    #notes;

    constructor(nom, email, niveau) {
        super(nom, email);
        this.#niveau = niveau;
        this.#notes = [];
    }

    ajouterNote(note) {
        this.#notes.push(note);
    }

    calculerMoyenne() {
        if (this.#notes.length === 0) return 0;
        const somme = this.#notes.reduce((acc, curr) => acc + curr, 0);
        return somme / this.#notes.length;
    }

    sePresenter() {
        const moyenne = this.calculerMoyenne().toFixed(2);
        return `${super.sePresenter()} Je suis étudiant en ${this.#niveau} avec une moyenne de ${moyenne}.`;
    }
}

class Professeur extends PersonneEcole {
    #specialite;
    #salaire;

    constructor(nom, email, specialite, salaire) {
        super(nom, email);
        this.#specialite = specialite;
        this.#salaire = salaire;
    }

    sePresenter() {
        return `${super.sePresenter()} Je suis professeur de ${this.#specialite}.`;
    }
}

class Ecole {
    #listePersonnes;

    constructor() {
        this.#listePersonnes = [];
    }

    ajouterPersonne(personne) {
        this.#listePersonnes.push(personne);
    }

    afficherTout() {
        return this.#listePersonnes.map(p => p.sePresenter());
    }
}

// Global instance for the school
const monEcole = new Ecole();

function setupExercice6() {
    const outputDiv = document.getElementById('exercice6-output');
    const formEtudiant = document.getElementById('ecole-add-etudiant');
    const formProf = document.getElementById('ecole-add-prof');
    const btnAfficher = document.getElementById('ecole-afficher-tout');

    function logOutput(message, type = 'info') {
        const div = document.createElement('div');
        div.style.cssText = `
            padding: 0.75rem; 
            margin-bottom: 0.5rem;
            border-radius: 6px; 
            font-family: 'JetBrains Mono', monospace; 
            background: ${type === 'prof' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)'};
            border: 1px solid ${type === 'prof' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(59, 130, 246, 0.2)'};
            color: ${type === 'prof' ? '#6ee7b7' : '#93c5fd'};
        `;
        div.textContent = message;
        outputDiv.insertBefore(div, outputDiv.firstChild);
    }

    if (formEtudiant) {
        formEtudiant.addEventListener('submit', (e) => {
            e.preventDefault();
            const nom = document.getElementById('ecole-etud-nom').value;
            const email = document.getElementById('ecole-etud-email').value;
            const niveau = document.getElementById('ecole-etud-niveau').value;
            const notesStr = document.getElementById('ecole-etud-notes').value;

            const etudiant = new EtudiantEcole(nom, email, niveau);
            if (notesStr) {
                notesStr.split(',').forEach(n => etudiant.ajouterNote(parseFloat(n.trim())));
            }
            monEcole.ajouterPersonne(etudiant);
            logOutput(`Étudiant ajouté: ${etudiant.nom}`, 'etudiant');
            formEtudiant.reset();
        });
    }

    if (formProf) {
        formProf.addEventListener('submit', (e) => {
            e.preventDefault();
            const nom = document.getElementById('ecole-prof-nom').value;
            const email = document.getElementById('ecole-prof-email').value;
            const spe = document.getElementById('ecole-prof-spe').value;
            const salaire = parseFloat(document.getElementById('ecole-prof-salaire').value);

            const prof = new Professeur(nom, email, spe, salaire);
            monEcole.ajouterPersonne(prof);
            logOutput(`Professeur ajouté: ${prof.nom}`, 'prof');
            formProf.reset();
        });
    }

    if (btnAfficher) {
        btnAfficher.addEventListener('click', () => {
            outputDiv.innerHTML = '';
            const presentations = monEcole.afficherTout();
            if (presentations.length === 0) {
                logOutput("L'école est vide.", 'info');
            } else {
                presentations.forEach(p => logOutput(p, p.includes('professeur') ? 'prof' : 'etudiant'));
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', setupExercice6);
