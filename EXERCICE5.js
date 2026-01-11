class Forme {
    constructor() {
        if (new.target === Forme) {
            throw new Error("Cannot instantiate abstract class Forme");
        }
    }

    calculerSurface() {
        throw new Error("Method 'calculerSurface()' must be implemented.");
    }
}

class Rectangle extends Forme {
    constructor(largeur, hauteur) {
        super();
        this.largeur = largeur;
        this.hauteur = hauteur;
    }

    calculerSurface() {
        return this.largeur * this.hauteur;
    }
}

class Cercle extends Forme {
    constructor(rayon) {
        super();
        this.rayon = rayon;
    }

    calculerSurface() {
        return Math.PI * Math.pow(this.rayon, 2);
    }
}

function setupExercice5() {
    const outputDiv = document.getElementById('exercice5-output');
    const formRect = document.getElementById('calc-rect-form');
    const formCercle = document.getElementById('calc-cercle-form');

    function logOutput(message) {
        const div = document.createElement('div');
        div.style.cssText = `
            padding: 0.75rem; 
            margin-bottom: 0.5rem;
            border-radius: 6px; 
            font-family: 'JetBrains Mono', monospace; 
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.2);
            color: #fca5a5;
        `;
        div.textContent = message;
        outputDiv.insertBefore(div, outputDiv.firstChild);
    }

    if (formRect) {
        formRect.addEventListener('submit', (e) => {
            e.preventDefault();
            const w = parseFloat(document.getElementById('rect-w').value);
            const h = parseFloat(document.getElementById('rect-h').value);
            const rect = new Rectangle(w, h);
            logOutput(`Surface Rectangle (${w}x${h}) = ${rect.calculerSurface()}`);
        });
    }

    if (formCercle) {
        formCercle.addEventListener('submit', (e) => {
            e.preventDefault();
            const r = parseFloat(document.getElementById('cercle-r').value);
            const cercle = new Cercle(r);
            logOutput(`Surface Cercle (r=${r}) = ${cercle.calculerSurface().toFixed(2)}`);
        });
    }
}

document.addEventListener('DOMContentLoaded', setupExercice5);
