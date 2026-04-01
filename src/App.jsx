import { useState } from "react";
import Login from "./components/Login";
import DashboardOuvrier from "./components/DashboardOuvrier";
import DashboardChef from "./components/DashboardChef";
import DashboardAdmin from "./components/DashboardAdmin";
import {
	UTILISATEURS_DEMO,
	TACHES_PREDEFINIES,
	TACHES_ASSIGNEES_DEMO,
	NOTIFICATIONS_DEMO,
	PALIERS,
} from "./data";

export default function App() {
	const [utilisateurConnecte, setUtilisateurConnecte] = useState(null);

	const [utilisateurs, setUtilisateurs] = useState(UTILISATEURS_DEMO);
	const [tachesBase, setTachesBase] = useState(TACHES_PREDEFINIES);
	const [tachesAssignees, setTachesAssignees] = useState(TACHES_ASSIGNEES_DEMO);
	const [notifications, setNotifications] = useState(NOTIFICATIONS_DEMO);
	const [historique, setHistorique] = useState([]);

	const ajouterHistorique = (message) => {
		const nouvelleEntree = {
			id: Date.now(),
			date: new Date().toLocaleString("fr-FR"),
			message,
		};
		setHistorique((prev) => [nouvelleEntree, ...prev]);
	};

	const creerUtilisateur = (nouvelUtilisateur) => {
		const nouveau = {
			...nouvelUtilisateur,
			id: utilisateurs.length + 1,
			xp: 0,
			palierId: 1,
			dateInscription: new Date().toISOString().split("T")[0],
		};
		setUtilisateurs([...utilisateurs, nouveau]);
		ajouterHistorique(
			`Nouveau collaborateur integre : ${nouveau.nom} (${nouveau.role} - ${nouveau.specialite})`,
		);
	};

	const ajouterTacheBase = (nouvelleTache) => {
		setTachesBase([
			...tachesBase,
			{ ...nouvelleTache, id: tachesBase.length + 1 },
		]);
		ajouterHistorique(
			`Nouvelle tache ajoutee au catalogue : ${nouvelleTache.titre} (${nouvelleTache.specialite})`,
		);
	};

	// NOUVEAU : Le chef assigne une tâche
	const assignerTache = (ouvrierId, tacheId) => {
		const nouvelleAssignation = {
			id: Date.now(),
			ouvrierId: parseInt(ouvrierId),
			tacheId: parseInt(tacheId),
			statut: "en_cours",
			progression: 0,
		};
		setTachesAssignees([...tachesAssignees, nouvelleAssignation]);
		ajouterHistorique(`Nouvelle tache assignee a un ouvrier.`);
	};

	const demanderValidation = (idAssignation) => {
		setTachesAssignees((prev) =>
			prev.map((t) =>
				t.id === idAssignation ? { ...t, statut: "en_attente" } : t,
			),
		);
		const assignation = tachesAssignees.find((t) => t.id === idAssignation);
		const ouvrier = utilisateurs.find((u) => u.id === assignation.ouvrierId);
		const tacheDetails = tachesBase.find((t) => t.id === assignation.tacheId);
		ajouterHistorique(
			`Demande de controle : ${ouvrier.nom} a termine "${tacheDetails.titre}".`,
		);
	};

	const validerParChef = (idAssignation, nomChef) => {
		const assignation = tachesAssignees.find((t) => t.id === idAssignation);
		const tacheDetails = tachesBase.find((t) => t.id === assignation.tacheId);

		setTachesAssignees((prev) =>
			prev.map((t) =>
				t.id === idAssignation
					? { ...t, statut: "terminee", progression: 100 }
					: t,
			),
		);

		setUtilisateurs((prevUsers) => {
			return prevUsers.map((user) => {
				if (user.id === assignation.ouvrierId) {
					const nouvelXP = user.xp + tacheDetails.xp;
					const palierSuivant = PALIERS.find((p) => p.id === user.palierId + 1);
					let nouveauPalierId = user.palierId;

					ajouterHistorique(
						`Validation : ${nomChef} a approuve "${tacheDetails.titre}" pour ${user.nom} (+${tacheDetails.xp} XP).`,
					);

					if (palierSuivant && nouvelXP >= palierSuivant.xpRequis) {
						nouveauPalierId = palierSuivant.id;
						const nouvelleNotif = {
							id: Date.now(),
							message: `PROMOTION : ${user.nom} atteint le palier ${palierSuivant.nom}. Augmentation salaire de +${palierSuivant.augmentation}%. Valide par ${nomChef}.`,
							date: new Date().toLocaleDateString("fr-FR"),
							lu: false,
						};
						setNotifications((prev) => [nouvelleNotif, ...prev]);
						ajouterHistorique(
							`Evolution : ${user.nom} est passe au niveau ${palierSuivant.nom}.`,
						);
					}
					return { ...user, xp: nouvelXP, palierId: nouveauPalierId };
				}
				return user;
			});
		});
	};

	const refuserParChef = (idAssignation, nomChef) => {
		const assignation = tachesAssignees.find((t) => t.id === idAssignation);
		const tacheDetails = tachesBase.find((t) => t.id === assignation.tacheId);
		const ouvrier = utilisateurs.find((u) => u.id === assignation.ouvrierId);

		setTachesAssignees((prev) =>
			prev.map((t) =>
				t.id === idAssignation ? { ...t, statut: "en_cours" } : t,
			),
		);

		ajouterHistorique(
			`Refus : ${nomChef} a demandé à ${ouvrier.nom} de recommencer "${tacheDetails.titre}".`,
		);
	};

	const marquerNotifLue = (id) => {
		setNotifications(
			notifications.map((n) => (n.id === id ? { ...n, lu: true } : n)),
		);
	};

	if (!utilisateurConnecte)
		return (
			<Login onLogin={setUtilisateurConnecte} utilisateurs={utilisateurs} />
		);

	return (
		<div>
			{utilisateurConnecte.role === "ouvrier" ||
			utilisateurConnecte.role === "stagiaire" ? (
				<DashboardOuvrier
					utilisateur={utilisateurConnecte}
					onLogout={() => setUtilisateurConnecte(null)}
					tachesBase={tachesBase}
					tachesAssignees={tachesAssignees}
					onDemanderValidation={demanderValidation}
				/>
			) : utilisateurConnecte.role === "chef" ? (
				<DashboardChef
					utilisateur={utilisateurConnecte}
					onLogout={() => setUtilisateurConnecte(null)}
					tachesBase={tachesBase}
					tachesAssignees={tachesAssignees}
					utilisateurs={utilisateurs}
					onValiderTacheChef={validerParChef}
					onRefuserTacheChef={refuserParChef}
					onAjouterTache={ajouterTacheBase}
					onAssignerTache={assignerTache}
				/>
			) : (
				<DashboardAdmin
					utilisateur={utilisateurConnecte}
					onLogout={() => setUtilisateurConnecte(null)}
					utilisateurs={utilisateurs}
					notifications={notifications}
					historique={historique}
					tachesAssignees={tachesAssignees}
					onCreerUtilisateur={creerUtilisateur}
					onMarquerNotifLue={marquerNotifLue}
				/>
			)}
		</div>
	);
}
