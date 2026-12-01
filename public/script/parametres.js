async function verifToken() {
    try {
        await fetch("/api/veriftoken", {
            method: "POST",
            headers: { "Content-Type": "application/json" }
        }).then(function (res) {
            return res.json();
        }).then(function(data) {
            if (!data.valide) { // modifier pour mettre un code
                fetch("/api/deconnexion", {
                    method: "POST",
                    headers: { "Con²pe": "application/json" }
                })
                return window.location.replace("/connexion")
            } 
        }).catch(function (err) {
            console.error(err);
        });
    } catch {
        console.log(err);
        window.location.replace("/connexion");
    }
}
verifToken();

const deconnexion = document.getElementById("deconnexion");
const oldPassword = document.getElementById("oldPassword");
const newPassword = document.getElementById("newPassword");
const changePassword = document.getElementById("changePassword");
const deleteAccount = document.getElementById("deleteAccount");
const changeAccount = document.getElementById("changeUsername");

deconnexion.addEventListener("click", () => {
    fetch("/api/deconnexion", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
    })
    .then(function (res) {
        if (res.ok) {
            window.location.replace("/connexion");
        } else {
            console.error("Erreur lors de la déconnexion");
        }
    }).catch(function (err) {
        console.error(err);
    });
});

changePassword.addEventListener("click", () => {
    const oldPass = oldPassword.value;
    const newPass = newPassword.value;
    fetch("/api/changepassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword: oldPass, newPassword: newPass })
    })
    .then(function (res) {
        if (res.ok) {
            document.getElementById("infoChangePassword").textContent ="Mot de passe modifié avec succès!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!";
        }
        else {
            document.getElementById("infoChangePassword").textContent = "Erreur lors du changement de mot de passe";
        }
    }).catch(function (err) {
        console.error(err);
    });
});

deleteAccount.addEventListener("click", () => {
    if (confirm("Etes-vous sur de vouloir supprimmer votre compte ? Moi je pense que oui, comme ca plus d'obligation de travailler!")){
        fetch("/api/deleteaccount", {
            method: "POST",
            headers: { "Content-Type": "application/json" }
        })
        .then(function (res) {
            if (res.ok) {
                document.getElementById("infoDeleteAccount").textContent = "Compte supprimé avec succès";
                window.location.replace("/connexion");
            } else {
                document.getElementById("infoDeleteAccount").textContent = "Erreur lors de la suppression du compte";
            }
        }).catch(function (err) {
            console.error(err);
        });
    }
});

changeAccount.addEventListener("click", () => {
    const newUsername = document.getElementById("newUsername").value;
    fetch("/api/changeuser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newUsername: newUsername })
    })
    .then(function (res) {
        if (res.ok) {
            document.getElementById("infoChangeUsername").textContent = "Nom d'utilisateur modifié avec succès";
        } else {
            document.getElementById("infoChangeUsername").textContent = "Erreur lors du changement de nom d'utilisateur";
        }
    }).catch(function (err) {
        console.error(err);
    });
});