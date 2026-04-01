import { useState } from "react";
import { PALIERS } from "../data.js";

export default function DashboardChef({
	utilisateur,
	onLogout,
	tachesBase,
	tachesAssignees,
	utilisateurs,
	onValiderTacheChef,
	onRefuserTacheChef,
	onAjouterTache,
	onAssignerTache,
}) {
	const [onglet, setOnglet] = useState("equipe");
	const [nouvelleTache, setNouvelleTache] = useState({
		titre: "",
		description: "",
		xp: 100,
		specialite: "commune",
	});
	const [ajoutOuvert, setAjoutOuvert] = useState(false);

	// Variables pour l'assignation de tâche
	const [ouvrierSelectionne, setOuvrierSelectionne] = useState("");
	const [tacheSelectionnee, setTacheSelectionnee] = useState("");

	const ouvriers = utilisateurs.filter(
		(u) => u.role === "ouvrier" || u.role === "stagiaire",
	);
	const tachesEnAttente = tachesAssignees.filter(
		(t) => t.statut === "en_attente",
	);

	// Filtrer les tâches disponibles selon la spécialité de l'ouvrier sélectionné
	const ouvrierCible = utilisateurs.find(
		(u) => u.id === parseInt(ouvrierSelectionne),
	);
	const tachesFiltrees = ouvrierCible
		? tachesBase.filter(
				(t) =>
					t.specialite === "commune" ||
					t.specialite === ouvrierCible.specialite,
			)
		: [];

	const validerFormulaireTache = () => {
		if (nouvelleTache.titre) {
			onAjouterTache(nouvelleTache);
			setNouvelleTache({
				titre: "",
				description: "",
				xp: 100,
				specialite: "commune",
			});
			setAjoutOuvert(false);
		}
	};

	const gererAssignation = () => {
		if (ouvrierSelectionne && tacheSelectionnee) {
			onAssignerTache(ouvrierSelectionne, tacheSelectionnee);
			setOuvrierSelectionne("");
			setTacheSelectionnee("");
		}
	};

	return (
		<div
			style={{
				minHeight: "100vh",
				background: "#fefcf8",
				fontFamily: "system-ui, sans-serif",
			}}
		>
			<div
				style={{
					background: "#0c1a1a",
					padding: "24px 20px",
					color: "#ffffff",
				}}
			>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						maxWidth: "700px",
						margin: "0 auto",
					}}
				>
					<div>
						<p
							style={{
								fontSize: "13px",
								color: "#a0abaa",
								marginBottom: "4px",
							}}
						>
							Chef de chantier
						</p>
						<h2 style={{ fontSize: "22px", fontWeight: "800", margin: 0 }}>
							{utilisateur.nom}
						</h2>
					</div>
					<button
						onClick={onLogout}
						style={{
							background: "#1a3030",
							border: "1px solid #2a4040",
							color: "white",
							padding: "8px 16px",
							borderRadius: "6px",
							fontSize: "13px",
							fontWeight: "600",
							cursor: "pointer",
						}}
					>
						Deconnexion
					</button>
				</div>
			</div>

			<div
				style={{
					display: "flex",
					background: "#ffffff",
					borderBottom: "1px solid #e5e7eb",
					maxWidth: "700px",
					margin: "0 auto",
				}}
			>
				{[
					{ id: "equipe", label: "Equipe & Validations" },
					{ id: "taches", label: "Base de Taches" },
				].map((item) => (
					<button
						key={item.id}
						onClick={() => setOnglet(item.id)}
						style={{
							flex: 1,
							padding: "16px 8px",
							background: "none",
							border: "none",
							color: onglet === item.id ? "#0c1a1a" : "#6b7280",
							fontWeight: onglet === item.id ? "700" : "500",
							fontSize: "14px",
							borderBottom:
								onglet === item.id
									? "3px solid #0c1a1a"
									: "3px solid transparent",
							cursor: "pointer",
						}}
					>
						{item.label}
					</button>
				))}
			</div>

			<div
				style={{ maxWidth: "700px", margin: "0 auto", padding: "24px 20px" }}
			>
				{onglet === "equipe" && (
					<div
						style={{ display: "flex", flexDirection: "column", gap: "24px" }}
					>
						{/* Module d'assignation intelligent */}
						<div
							style={{
								background: "#ffffff",
								borderRadius: "8px",
								padding: "20px",
								border: "1px solid #e5e7eb",
							}}
						>
							<h4
								style={{
									color: "#0c1a1a",
									fontWeight: "800",
									margin: "0 0 16px 0",
									fontSize: "15px",
								}}
							>
								Assigner une tache sur le terrain
							</h4>
							<div
								style={{
									display: "flex",
									gap: "12px",
									alignItems: "flex-end",
									flexWrap: "wrap",
								}}
							>
								<div style={{ flex: 1, minWidth: "200px" }}>
									<label
										style={{
											display: "block",
											fontSize: "12px",
											fontWeight: "700",
											marginBottom: "6px",
											color: "#374151",
										}}
									>
										Ouvrier / Collaborateur
									</label>
									<select
										value={ouvrierSelectionne}
										onChange={(e) => setOuvrierSelectionne(e.target.value)}
										style={{
											width: "100%",
											padding: "10px",
											borderRadius: "6px",
											border: "1px solid #d1d5db",
											outline: "none",
											backgroundColor: "white",
										}}
									>
										<option value="">Selectionner un collaborateur...</option>
										{ouvriers.map((o) => (
											<option key={o.id} value={o.id}>
												{o.nom} ({o.specialite})
											</option>
										))}
									</select>
								</div>
								<div style={{ flex: 1, minWidth: "200px" }}>
									<label
										style={{
											display: "block",
											fontSize: "12px",
											fontWeight: "700",
											marginBottom: "6px",
											color: "#374151",
										}}
									>
										Tache disponible (selon specialite)
									</label>
									<select
										value={tacheSelectionnee}
										onChange={(e) => setTacheSelectionnee(e.target.value)}
										disabled={!ouvrierSelectionne}
										style={{
											width: "100%",
											padding: "10px",
											borderRadius: "6px",
											border: "1px solid #d1d5db",
											outline: "none",
											backgroundColor: ouvrierSelectionne ? "white" : "#f3f4f6",
										}}
									>
										<option value="">Selectionner une tache...</option>
										{tachesFiltrees.map((t) => (
											<option key={t.id} value={t.id}>
												{t.titre}
											</option>
										))}
									</select>
								</div>
								<button
									onClick={gererAssignation}
									disabled={!ouvrierSelectionne || !tacheSelectionnee}
									style={{
										padding: "10px 20px",
										background:
											!ouvrierSelectionne || !tacheSelectionnee
												? "#d1d5db"
												: "#0c1a1a",
										color: "white",
										border: "none",
										borderRadius: "6px",
										fontWeight: "700",
										cursor:
											!ouvrierSelectionne || !tacheSelectionnee
												? "not-allowed"
												: "pointer",
									}}
								>
									Confirmer
								</button>
							</div>
						</div>

						{/* Tâches en attente de contrôle */}
						{tachesEnAttente.length > 0 && (
							<div
								style={{
									background: "#fffbeb",
									border: "1px solid #d97706",
									borderRadius: "8px",
									padding: "20px",
								}}
							>
								<h4
									style={{
										color: "#92400e",
										fontWeight: "800",
										margin: "0 0 16px 0",
										fontSize: "15px",
									}}
								>
									Controles qualite en attente
								</h4>
								<div
									style={{
										display: "flex",
										flexDirection: "column",
										gap: "12px",
									}}
								>
									{tachesEnAttente.map((tache) => {
										const infos = tachesBase.find(
											(t) => t.id === tache.tacheId,
										);
										const ouvrier = utilisateurs.find(
											(u) => u.id === tache.ouvrierId,
										);
										return (
											<div
												key={tache.id}
												style={{
													background: "white",
													padding: "16px",
													borderRadius: "6px",
													border: "1px solid #e5e7eb",
													display: "flex",
													justifyContent: "space-between",
													alignItems: "center",
												}}
											>
												<div>
													<p
														style={{
															fontWeight: "700",
															color: "#0c1a1a",
															margin: "0 0 4px 0",
															fontSize: "14px",
														}}
													>
														{infos?.titre}
													</p>
													<p
														style={{
															fontSize: "12px",
															color: "#6b7280",
															margin: 0,
														}}
													>
														Fait par :{" "}
														<span
															style={{ fontWeight: "700", color: "#0c1a1a" }}
														>
															{ouvrier?.nom}
														</span>
													</p>
												</div>
												<button
													onClick={() =>
														onValiderTacheChef(tache.id, utilisateur.nom)
													}
													style={{
														background: "#059669",
														color: "white",
														border: "none",
														padding: "8px 16px",
														borderRadius: "6px",
														fontWeight: "700",
														cursor: "pointer",
														fontSize: "13px",
													}}
												>
													Valider (+{infos?.xp} XP)
												</button>
											</div>
										);
									})}
								</div>
							</div>
						)}

						<div>
							<h3
								style={{
									fontSize: "16px",
									fontWeight: "800",
									color: "#0c1a1a",
									margin: "0 0 12px 0",
								}}
							>
								Vue d'ensemble collaborateurs
							</h3>
							<div
								style={{
									display: "flex",
									flexDirection: "column",
									gap: "12px",
								}}
							>
								{ouvriers.map((ouvrier) => {
									const palier = PALIERS.find((p) => p.id === ouvrier.palierId);
									return (
										<div
											key={ouvrier.id}
											style={{
												background: "#ffffff",
												borderRadius: "8px",
												padding: "16px",
												border: "1px solid #e5e7eb",
												display: "flex",
												justifyContent: "space-between",
												alignItems: "center",
											}}
										>
											<div>
												<p
													style={{
														fontWeight: "800",
														fontSize: "15px",
														color: "#0c1a1a",
														margin: "0 0 4px 0",
													}}
												>
													{ouvrier.nom}
												</p>
												<span
													style={{
														color: "#6b7280",
														fontSize: "12px",
														fontWeight: "600",
														textTransform: "uppercase",
													}}
												>
													{ouvrier.role} - {ouvrier.specialite} ({palier.nom})
												</span>
											</div>
											<div
												style={{
													fontWeight: "800",
													color: "#d97706",
													fontSize: "15px",
												}}
											>
												{ouvrier.xp} XP
											</div>
										</div>
									);
								})}
							</div>
						</div>
					</div>
				)}

				{onglet === "taches" && (
					<div
						style={{ display: "flex", flexDirection: "column", gap: "16px" }}
					>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
							}}
						>
							<h3
								style={{
									fontSize: "16px",
									fontWeight: "800",
									color: "#0c1a1a",
									margin: 0,
								}}
							>
								Catalogue des taches
							</h3>
							<button
								onClick={() => setAjoutOuvert(!ajoutOuvert)}
								style={{
									background: "#0c1a1a",
									color: "#ffffff",
									border: "none",
									padding: "8px 16px",
									borderRadius: "6px",
									fontWeight: "700",
									fontSize: "13px",
									cursor: "pointer",
								}}
							>
								Nouveau modele
							</button>
						</div>

						{ajoutOuvert && (
							<div
								style={{
									background: "#ffffff",
									borderRadius: "8px",
									padding: "20px",
									border: "2px solid #0c1a1a",
								}}
							>
								<div
									style={{
										display: "flex",
										flexDirection: "column",
										gap: "12px",
									}}
								>
									<input
										placeholder="Titre de la tache"
										value={nouvelleTache.titre}
										onChange={(e) =>
											setNouvelleTache({
												...nouvelleTache,
												titre: e.target.value,
											})
										}
										style={{
											padding: "12px",
											borderRadius: "6px",
											border: "1px solid #d1d5db",
											outline: "none",
										}}
									/>
									<input
										placeholder="Description detaillee..."
										value={nouvelleTache.description}
										onChange={(e) =>
											setNouvelleTache({
												...nouvelleTache,
												description: e.target.value,
											})
										}
										style={{
											padding: "12px",
											borderRadius: "6px",
											border: "1px solid #d1d5db",
											outline: "none",
										}}
									/>

									<div style={{ display: "flex", gap: "12px" }}>
										<select
											value={nouvelleTache.specialite}
											onChange={(e) =>
												setNouvelleTache({
													...nouvelleTache,
													specialite: e.target.value,
												})
											}
											style={{
												flex: 1,
												padding: "12px",
												borderRadius: "6px",
												border: "1px solid #d1d5db",
												outline: "none",
												backgroundColor: "white",
											}}
										>
											<option value="commune">
												Commune (Securite, Nettoyage...)
											</option>
											<option value="bois">Specialite : Bois</option>
											<option value="toiture">Specialite : Toiture</option>
										</select>
										<input
											type="number"
											placeholder="XP"
											value={nouvelleTache.xp}
											onChange={(e) =>
												setNouvelleTache({
													...nouvelleTache,
													xp: parseInt(e.target.value),
												})
											}
											style={{
												width: "80px",
												padding: "12px",
												borderRadius: "6px",
												border: "1px solid #d1d5db",
												outline: "none",
											}}
										/>
									</div>

									<div
										style={{ display: "flex", gap: "10px", marginTop: "8px" }}
									>
										<button
											onClick={validerFormulaireTache}
											style={{
												flex: 1,
												padding: "12px",
												background: "#0c1a1a",
												color: "white",
												border: "none",
												borderRadius: "6px",
												fontWeight: "700",
												cursor: "pointer",
											}}
										>
											Enregistrer la tache
										</button>
										<button
											onClick={() => setAjoutOuvert(false)}
											style={{
												padding: "12px 20px",
												background: "#f3f4f6",
												color: "#374151",
												border: "1px solid #d1d5db",
												borderRadius: "6px",
												fontWeight: "600",
												cursor: "pointer",
											}}
										>
											Annuler
										</button>
									</div>
								</div>
							</div>
						)}

						{tachesBase.map((tache) => (
							<div
								key={tache.id}
								style={{
									background: "#ffffff",
									borderRadius: "8px",
									padding: "16px",
									border: "1px solid #e5e7eb",
								}}
							>
								<div
									style={{ display: "flex", justifyContent: "space-between" }}
								>
									<div>
										<h4
											style={{
												fontWeight: "800",
												fontSize: "14px",
												color: "#0c1a1a",
												margin: "0 0 4px 0",
											}}
										>
											{tache.titre}
										</h4>
										<span
											style={{
												color: "#6b7280",
												fontSize: "12px",
												textTransform: "capitalize",
												fontWeight: "600",
											}}
										>
											Metier : {tache.specialite}
										</span>
									</div>
									<div
										style={{
											color: "#d97706",
											fontWeight: "800",
											fontSize: "14px",
										}}
									>
										+{tache.xp} XP
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
