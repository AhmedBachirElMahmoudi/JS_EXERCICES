class Utilisateur {
    #nom;
    #age;
    #email;

    constructor(nom, age, email) {
        this.#nom = nom;
        if (age < 18 || age > 120) {
            throw new Error("L'âge doit être supérieur ou égal à 18 ans.");
        }
        else {
            this.#age = age;
        }

        if (!email.includes('@')) {
            throw new Error("L'email doit contenir un '@'.");
        } else {
            this.#email = email;
        }
    }

    get nom() {
        return this.#nom;
    }

    set nom(value) {
        this.#nom = value;
    }

    get age() {
        return this.#age;
    }

    get email() {
        return this.#email;
    }
}


function setupExercice2() {
    const form2 = document.getElementById('create-user-form');
    const usersList = document.getElementById('users-list');
    const users = [];

    function renderUsers() {
        if (!usersList) return;
        usersList.innerHTML = '';
        users.forEach(user => {
            const userCard = document.createElement('div');
            userCard.style.cssText = 'background: rgba(255, 255, 255, 0.05); padding: 1rem; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.1);';
            userCard.innerHTML = `
                <div style="font-weight: bold; color: var(--accent-color);">${user.nom}</div>
                <div style="color: var(--text-secondary); font-size: 0.9em;">Age: ${user.age} ans</div>
                <div style="color: var(--text-secondary); font-size: 0.9em;">Email: ${user.email}</div>
            `;
            usersList.appendChild(userCard);
        });
    }

    if (form2) {
        form2.addEventListener('submit', (e) => {
            e.preventDefault();

            const nom = document.getElementById('user-nom').value;
            const age = parseInt(document.getElementById('user-age').value);
            const email = document.getElementById('user-email').value;

            try {
                const user = new Utilisateur(nom, age, email);
                users.push(user);
                updateStatus(`Utilisateur ${user.nom} créé avec succès`, 'success');
                renderUsers();
                form2.reset();
            } catch (error) {
                updateStatus(error.message, 'error');
            }
        });
    }
}


document.addEventListener('DOMContentLoaded', setupExercice2);