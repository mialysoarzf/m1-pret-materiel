const EQUIPEMENTS = {
  "VP-001": {
    designation: "Vidéoprojecteur",
    etat: "Disponible",
    badgeClass: "text-bg-success",
    salle: "Salle B12",
    achat_date: "2023"
  },
  "STB-001": {
    designation: "Stabilisateur",
    etat: "Prêté",
    badgeClass: "text-bg-warning",
    salle: "Studio A",
    achat_date: "2024"
  },
  "MC-001": {
    designation: "Micro",
    etat: "En panne",
    badgeClass: "text-bg-danger",
    salle: "Atelier",
    achat_date: "2020"
  },
  "TV-001": {
    designation: "Téléviseur",
    etat: "Disponible",
    badgeClass: "text-bg-success",
    salle: "Salle C04",
    achat_date: "2022"
  }
};

const PRETS = {
  "PRET-001": {
    id:1,
    equip_id: "VP-001",
    date_emprunt: "12/11",
    date_retour: "14/11",
    emprunteur: "Rakoto"
  },

  "PRET-002": {
    id:2,
    equip_id: "VP-001",
    date_emprunt: "03/11",
    date_retour: "05/11",
    emprunteur: "Rasoa"
  },

  "PRET-003": {
    id:3,
    equip_id: "STB-001",
    date_emprunt: "19/11",
    date_retour: "23/11",
    emprunteur:"Jeannot"
  },

  "PRET-004": {
    id:3,
    equip_id: "TV-001",
    date_emprunt: "01/11",
    date_retour: "04/11",
    emprunteur: "Robert"
  },

  "PRET-005": {
    id:4,
    equip_id: "MC-001",
    date_emprunt: "12/11",
    date_retour: "14/11",
    emprunteur: "Julie"
  },

  "PRET-006": {
    id:5,
    equip_id: "TV-001",
    date_emprunt: "22/11",
    date_retour: "30/11",
    emprunteur:"Sara"
  }
  
};

const param = new URLSearchParams(window.location.search);
const ref = param.get("ref");
const container = document.getElementById("fiche_equip");
const item = ref ? EQUIPEMENTS[ref] : null;


// const item2 = ref2 ? PRETS[ref2] : null;

if(!item){
    container.innerHTML = `
    <div class="card-body">
    <h2 class="h4 text-danger>Element introuvable</h2>
    <p class="mb-0>Rien ne correspond a ceci</p>
    </div>
    `;
}
else {

  const pretsEquipement = Object.entries(PRETS)
    .map(([code, pret]) => ({ code, ...pret }))
    .filter((pret) => pret.equip_id === ref);


  let historiqueHtml = "";
  if (pretsEquipement.length === 0) {
    historiqueHtml = `<p class="text-body-secondary mb-0">Aucun prêt enregistré pour cet équipement.</p>`;
  } else {
    const lignes = pretsEquipement
      .map(
        (pret) => `
          <tr>
            <td>${pret.code}</td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        `
      )
      .join("");

    historiqueHtml = `
      <div class="table-responsive">
        <table class="table table-sm table-striped align-middle mb-0">
          <thead>
            <tr>
              <th>Code</th>
              <th>Emprunteur</th>
              <th>Emprunt</th>
              <th>Retour prévu</th>
            </tr>
          </thead>
          <tbody id="historique_prets_body">
            ${lignes}
          </tbody>
        </table>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <div>
          <p class="text-body-secondary small mb-1">Id : <span id="id_equip"></span></p>
          <h2 class="h3 mb-0" id="nom_equip"></h2>
        </div>
        <span class="badge rounded-pill ${item.badgeClass}" id="etat_equip"></span>
      </div>
      <p class="mb-2"><strong>Emplacement :</strong> <span id="salle_equip"></span></p>
      <p class="mb-4"><strong>Acheté en :</strong> <span id="achat_date_equip"></span></p>

      <div class="mb-4">
        <a href="formulaire.html?equipement=${encodeURIComponent(ref)}" class="btn btn-info">
          Emprunter
        </a>
      </div>

      <h3 class="h5 mb-3">Historique prêts</h3>
      ${historiqueHtml}
    </div>
  `;

  document.getElementById("id_equip").textContent = ref;
  document.getElementById("nom_equip").textContent = item.designation;
  document.getElementById("etat_equip").textContent = item.etat;
  document.getElementById("salle_equip").textContent = item.salle;
  document.getElementById("achat_date_equip").textContent = item.achat_date;

  const tbody = document.getElementById("historique_prets_body");
  if (tbody) {
    const rows = tbody.querySelectorAll("tr");
    pretsEquipement.forEach((pret, index) => {
      const cells = rows[index].querySelectorAll("td");
      cells[1].textContent = pret.emprunteur;
      cells[2].textContent = pret.date_emprunt;
      cells[3].textContent = pret.date_retour;
    });
  }
}