export const PALIERS = [
	{ id: 1, nom: "Novice", xpRequis: 0, couleur: "#e5e7eb", augmentation: 0 },
	{ id: 2, nom: "Initie", xpRequis: 500, couleur: "#d1d5db", augmentation: 5 },
	{
		id: 3,
		nom: "Expert",
		xpRequis: 1500,
		couleur: "#9ca3af",
		augmentation: 10,
	},
	{
		id: 4,
		nom: "Maitre",
		xpRequis: 3000,
		couleur: "#d97706",
		augmentation: 15,
	},
];

export const UTILISATEURS_DEMO = [
	{
		id: 1,
		nom: "Jean Admin",
		email: "admin@carpentari.be", // <-- Modifié ici
		role: "admin",
		xp: 0,
		palierId: 4,
	},
	{
		id: 2,
		nom: "Marc Chef",
		email: "chef@carpentari.be",
		role: "chef",
		xp: 2000,
		palierId: 3,
	},
	{
		id: 3,
		nom: "Lucas Ouvrier",
		email: "ouvrier1@carpentari.be",
		role: "ouvrier",
		xp: 350,
		palierId: 1,
		specialite: "toiture",
		objectif: {
			titre: "Apprendre a reparer une gouttiere",
			echeance: "Dans 3 mois",
		},
	},
	{
		id: 4,
		nom: "Paul Stagiaire",
		email: "stagiaire@carpentari.be",
		role: "stagiaire",
		xp: 50,
		palierId: 1,
		specialite: "bois",
		objectif: {
			titre: "Maitriser la decoupe de charpente",
			echeance: "Dans 2 mois",
		},
	},
];

export const TACHES_PREDEFINIES = [
	{
		id: 1,
		titre: "Securiser le perimetre",
		description: "Installer les barrieres de securite.",
		specialite: "commune",
		xp: 50,
		dureeJours: 1,
	},
	{
		id: 2,
		titre: "Pose de gouttiere",
		description: "Assister sur la pose des gouttieres en zinc.",
		specialite: "toiture",
		xp: 150,
		dureeJours: 2,
	},
	{
		id: 3,
		titre: "Decoupe de chevron",
		description: "Preparer les pieces de bois pour la charpente.",
		specialite: "bois",
		xp: 150,
		dureeJours: 1,
	},
];

export const TACHES_ASSIGNEES_DEMO = [
	{ id: 101, ouvrierId: 3, tacheId: 1, statut: "en_cours", progression: 50 },
	{ id: 102, ouvrierId: 3, tacheId: 2, statut: "en_cours", progression: 10 },
];

export const NOTIFICATIONS_DEMO = [];
