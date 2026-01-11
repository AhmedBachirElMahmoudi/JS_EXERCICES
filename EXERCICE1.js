class CompteBancaire {
    #titulaire;
    #solde;

    constructor(titulaire, solde) {
        this.#titulaire = titulaire;
        this.#solde = solde;
    }

    getTitulaire() {
        return this.#titulaire;
    }

    getSolde() {
        return this.#solde;
    }

    deposer(montant) {
        this.#solde += montant;
    }

    retirer(montant) {
        if (this.#solde <= 0) {
            throw new Error("Solde insuffisant");
        } else if (this.#solde < montant) {
            throw new Error("Solde insuffisant");
        } else {
            this.#solde -= montant;
        }
    }
}


const form = document.getElementById('create-account-form');
const accountsList = document.getElementById('accounts-list');
const statusDiv = document.getElementById('system-status');


const accounts = [];


if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const titulaireInput = document.getElementById('titulaire');
        const soldeInput = document.getElementById('solde');

        const titulaire = titulaireInput.value;
        const solde = parseFloat(soldeInput.value);

        try {
            const newCompte = new CompteBancaire(titulaire, solde);
            accounts.push(newCompte);

            renderAccount(newCompte);

            form.reset();
            updateStatus(`Compte créé pour ${titulaire}`, 'success');
        } catch (error) {
            updateStatus(error.message, 'error');
        }
    });
}

function renderAccount(compte) {
    const card = document.createElement('div');
    card.style.background = 'rgba(255,255,255,0.05)';
    card.style.padding = '1rem';
    card.style.borderRadius = '8px';
    card.style.border = '1px solid rgba(255,255,255,0.1)';
    card.style.marginBottom = '1rem';

    const cardId = Date.now() + Math.random().toString(36).substr(2, 9);

    card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
            <div style="font-weight: bold; color: var(--text-primary); font-size: 1.1em;">${compte.getTitulaire()}</div>
            <div style="color: var(--accent-color); font-weight: bold; font-size: 1.1em;" id="solde-${cardId}">${compte.getSolde()} DH</div>
        </div>
        
        <div style="display: flex; gap: 0.5rem;">
            <input type="number" id="amount-${cardId}" placeholder="Montant" 
                   style="flex: 1; padding: 0.5rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.1); background: rgba(0,0,0,0.2); color: white; width: 80px;">
            
            <button id="btn-deposit-${cardId}" style="background: rgba(34, 197, 94, 0.2); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer;">
                Déposer
            </button>
            
            <button id="btn-withdraw-${cardId}" style="background: rgba(248, 113, 113, 0.2); color: #f87171; border: 1px solid rgba(248, 113, 113, 0.3); padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer;">
                Retirer
            </button>
        </div>
    `;

    accountsList.appendChild(card);

    const amountInput = document.getElementById(`amount-${cardId}`);
    const btnDeposit = document.getElementById(`btn-deposit-${cardId}`);
    const btnWithdraw = document.getElementById(`btn-withdraw-${cardId}`);
    const soldeDisplay = document.getElementById(`solde-${cardId}`);

    btnDeposit.addEventListener('click', () => {
        const amount = parseFloat(amountInput.value);
        if (isNaN(amount) || amount <= 0) {
            updateStatus("Montant invalide", 'error');
            return;
        }

        try {
            compte.deposer(amount);
            soldeDisplay.textContent = `${compte.getSolde()} €`;
            updateStatus(`Dépôt de ${amount}€ pour ${compte.getTitulaire()}`, 'success');
            amountInput.value = '';
        } catch (e) {
            updateStatus(e.message, 'error');
        }
    });

    btnWithdraw.addEventListener('click', () => {
        const amount = parseFloat(amountInput.value);
        if (isNaN(amount) || amount <= 0) {
            updateStatus("Montant invalide", 'error');
            return;
        }

        try {
            compte.retirer(amount);
            soldeDisplay.textContent = `${compte.getSolde()} €`;
            updateStatus(`Retrait de ${amount}€ pour ${compte.getTitulaire()}`, 'success');
            amountInput.value = '';
        } catch (e) {
            updateStatus(e.message, 'error');
        }
    });
}

function updateStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.style.color = type === 'error' ? '#f87171' : '#4ade80';
}
