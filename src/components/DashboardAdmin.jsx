import { useState } from "react";
import { PALIERS } from "../data.js";

export default function DashboardAdmin({
	utilisateur,
	onLogout,
	utilisateurs,
	notifications,
	historique,
	tachesAssignees,
	onCreerUtilisateur,
	onMarquerNotifLue,
}) {
	const [onglet, setOnglet] = useState("tableau");
	const [nouvelUtilisateur, setNouvelUtilisateur] = useState({
		nom: "",
		email: "",
		role: "ouvrier",
		specialite: "bois",
		objectifTitre: "",
		objectifDelai: "3 mois",
	});
	const [ajoutOuvert, setAjoutOuvert] = useState(false);

	const notifNonLues = notifications.filter((n) => !n.lu).length;
	const ouvriers = utilisateurs.filter(
		(u) => u.role === "ouvrier" || u.role === "stagiaire",
	);
	const tachesEnCours = tachesAssignees.filter(
		(t) => t.statut === "en_cours" || t.statut === "en_attente",
	).length;

	const gererCreation = () => {
		if (nouvelUtilisateur.nom && nouvelUtilisateur.email) {
			const finalUser = {
				nom: nouvelUtilisateur.nom,
				email: nouvelUtilisateur.email,
				role: nouvelUtilisateur.role,
				specialite:
					nouvelUtilisateur.role === "chef"
						? "aucune"
						: nouvelUtilisateur.specialite,
				objectif: {
					titre: nouvelUtilisateur.objectifTitre,
					echeance: `Dans ${nouvelUtilisateur.objectifDelai}`,
				},
			};
			onCreerUtilisateur(finalUser);
			setNouvelUtilisateur({
				nom: "",
				email: "",
				role: "ouvrier",
				specialite: "bois",
				objectifTitre: "",
				objectifDelai: "3 mois",
			});
			setAjoutOuvert(false);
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
				style={{ background: "#0c1a1a", padding: "24px 20px", color: "white" }}
			>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						maxWidth: "800px",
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
							Direction & Administration
						</p>
						<h2 style={{ fontSize: "22px", fontWeight: "800", margin: 0 }}>
							{utilisateur.nom}
						</h2>
					</div>
					<div style={{ display: "flex", gap: "12px" }}>
						{notifNonLues > 0 && (
							<div
								style={{
									background: "#ef4444",
									color: "white",
									padding: "8px 12px",
									borderRadius: "6px",
									fontWeight: "800",
									fontSize: "13px",
								}}
							>
								Alertes : {notifNonLues}
							</div>
						)}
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
							Quitter
						</button>
					</div>
				</div>

				<div
					style={{
						display: "flex",
						gap: "12px",
						maxWidth: "800px",
						margin: "24px auto 0",
						flexWrap: "wrap",
					}}
				>
					{[
						{ label: "Effectif Terrain", valeur: ouvriers.length },
						{ label: "Taches actives", valeur: tachesEnCours },
					].map((stat, i) => (
						<div
							key={i}
							style={{
								flex: 1,
								minWidth: "120px",
								background: "#1a3030",
								borderRadius: "8px",
								padding: "16px",
								border: "1px solid #2a4040",
							}}
						>
							<div
								style={{
									fontSize: "24px",
									fontWeight: "900",
									color: "#ffffff",
									marginBottom: "4px",
								}}
							>
								{stat.valeur}
							</div>
							<div
								style={{
									fontSize: "13px",
									color: "#a0abaa",
									fontWeight: "500",
								}}
							>
								{stat.label}
							</div>
						</div>
					))}
				</div>
			</div>

			<div
				style={{
					display: "flex",
					background: "#ffffff",
					borderBottom: "1px solid #e5e7eb",
					maxWidth: "800px",
					margin: "0 auto",
				}}
			>
				{[
					{ id: "tableau", label: "Suivi global" },
					{ id: "equipe", label: "Annuaire RH" },
					{ id: "notifications", label: `Paie & Alertes (${notifNonLues})` },
					{ id: "historique", label: "Journal" },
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
				style={{ maxWidth: "800px", margin: "0 auto", padding: "24px 20px" }}
			>
				{onglet === "tableau" && (
					<div
						style={{
							background: "#ffffff",
							borderRadius: "8px",
							padding: "24px",
							border: "1px solid #e5e7eb",
						}}
					>
						<h4
							style={{
								fontWeight: "800",
								color: "#0c1a1a",
								fontSize: "16px",
								margin: "0 0 20px 0",
							}}
						>
							Evolution des collaborateurs
						</h4>
						{ouvriers.map((ouvrier) => {
							const palier = PALIERS.find((p) => p.id === ouvrier.palierId);
							const palierSuivant = PALIERS.find(
								(p) => p.id === ouvrier.palierId + 1,
							);
							const progression = palierSuivant
								? Math.round((ouvrier.xp / palierSuivant.xpRequis) * 100)
								: 100;
							return (
								<div key={ouvrier.id} style={{ marginBottom: "20px" }}>
									<div
										style={{
											display: "flex",
											justifyContent: "space-between",
											marginBottom: "8px",
										}}
									>
										<span
											style={{
												fontWeight: "700",
												color: "#111827",
												fontSize: "14px",
											}}
										>
											{ouvrier.nom} ({palier.nom} - {ouvrier.specialite})
										</span>
										<span
											style={{
												fontWeight: "800",
												color: "#0c1a1a",
												fontSize: "14px",
											}}
										>
											{ouvrier.xp} XP
										</span>
									</div>
									<div
										style={{
											background: "#f3f4f6",
											borderRadius: "6px",
											height: "8px",
											overflow: "hidden",
										}}
									>
										<div
											style={{
												width: `${progression}%`,
												height: "100%",
												background: "#0c1a1a",
												borderRadius: "6px",
											}}
										/>
									</div>
								</div>
							);
						})}
					</div>
				)}

				{onglet === "equipe" && (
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
								Gestion des profils
							</h3>
							<button
								onClick={() => setAjoutOuvert(!ajoutOuvert)}
								style={{
									background: "#0c1a1a",
									color: "white",
									padding: "8px 16px",
									borderRadius: "6px",
									border: "none",
									fontWeight: "700",
									cursor: "pointer",
									fontSize: "13px",
								}}
							>
								Creer un compte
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
										placeholder="Prenom & Nom"
										value={nouvelUtilisateur.nom}
										onChange={(e) =>
											setNouvelUtilisateur({
												...nouvelUtilisateur,
												nom: e.target.value,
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
										placeholder="Adresse email pro"
										value={nouvelUtilisateur.email}
										onChange={(e) =>
											setNouvelUtilisateur({
												...nouvelUtilisateur,
												email: e.target.value,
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
											value={nouvelUtilisateur.role}
											onChange={(e) =>
												setNouvelUtilisateur({
													...nouvelUtilisateur,
													role: e.target.value,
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
											<option value="ouvrier">Ouvrier / Compagnon</option>
											<option value="stagiaire">Apprenti / Stagiaire</option>
											<option value="chef">Chef de chantier</option>
										</select>
										{(nouvelUtilisateur.role === "ouvrier" ||
											nouvelUtilisateur.role === "stagiaire") && (
											<select
												value={nouvelUtilisateur.specialite}
												onChange={(e) =>
													setNouvelUtilisateur({
														...nouvelUtilisateur,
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
												<option value="bois">Metier : Bois</option>
												<option value="toiture">Metier : Toiture</option>
											</select>
										)}
									</div>

									<p
										style={{
											margin: "8px 0 0 0",
											fontSize: "13px",
											fontWeight: "700",
											color: "#0c1a1a",
										}}
									>
										Objectif a long terme :
									</p>
									<input
										placeholder="Ex: Apprendre a reparer une gouttiere"
										value={nouvelUtilisateur.objectifTitre}
										onChange={(e) =>
											setNouvelUtilisateur({
												...nouvelUtilisateur,
												objectifTitre: e.target.value,
											})
										}
										style={{
											padding: "12px",
											borderRadius: "6px",
											border: "1px solid #d1d5db",
											outline: "none",
										}}
									/>
									<select
										value={nouvelUtilisateur.objectifDelai}
										onChange={(e) =>
											setNouvelUtilisateur({
												...nouvelUtilisateur,
												objectifDelai: e.target.value,
											})
										}
										style={{
											padding: "12px",
											borderRadius: "6px",
											border: "1px solid #d1d5db",
											outline: "none",
											backgroundColor: "white",
										}}
									>
										<option value="1 mois">1 mois</option>
										<option value="3 mois">3 mois</option>
										<option value="6 mois">6 mois</option>
									</select>

									<div
										style={{ display: "flex", gap: "12px", marginTop: "8px" }}
									>
										<button
											onClick={gererCreation}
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
											Valider la creation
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

						{utilisateurs
							.filter((u) => u.role !== "admin")
							.map((u) => (
								<div
									key={u.id}
									style={{
										background: "#ffffff",
										borderRadius: "8px",
										padding: "16px 20px",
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
												color: "#0c1a1a",
												fontSize: "15px",
												margin: "0 0 4px 0",
											}}
										>
											{u.nom}
										</p>
										<p
											style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}
										>
											{u.email}
										</p>
									</div>
									<div style={{ textAlign: "right" }}>
										<span
											style={{
												display: "block",
												fontSize: "12px",
												fontWeight: "700",
												color: "#0c1a1a",
												textTransform: "uppercase",
												marginBottom: "4px",
											}}
										>
											{u.role}{" "}
											{u.specialite && u.role !== "chef"
												? `- ${u.specialite}`
												: ""}
										</span>
									</div>
								</div>
							))}
					</div>
				)}

				{onglet === "notifications" && (
					<div
						style={{ display: "flex", flexDirection: "column", gap: "12px" }}
					>
						{notifications.length === 0 ? (
							<p style={{ color: "#6b7280", fontSize: "14px" }}>
								Aucune alerte pour le moment.
							</p>
						) : null}
						{notifications.map((notif) => (
							<div
								key={notif.id}
								style={{
									background: "#ffffff",
									borderRadius: "8px",
									padding: "20px",
									border: "1px solid #e5e7eb",
									borderLeft: notif.lu
										? "1px solid #e5e7eb"
										: "4px solid #0c1a1a",
									opacity: notif.lu ? 0.6 : 1,
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
								}}
							>
								<div>
									<p
										style={{
											fontWeight: notif.lu ? "500" : "700",
											color: "#0c1a1a",
											fontSize: "14px",
											margin: "0 0 6px 0",
											lineHeight: "1.5",
										}}
									>
										{notif.message}
									</p>
									<p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
										Date : {notif.date}
									</p>
								</div>
								{!notif.lu && (
									<button
										onClick={() => onMarquerNotifLue(notif.id)}
										style={{
											background: "#f3f4f6",
											border: "1px solid #d1d5db",
											color: "#0c1a1a",
											padding: "6px 16px",
											borderRadius: "6px",
											fontSize: "13px",
											fontWeight: "700",
											cursor: "pointer",
										}}
									>
										Traiter
									</button>
								)}
							</div>
						))}
					</div>
				)}

				{onglet === "historique" && (
					<div
						style={{ display: "flex", flexDirection: "column", gap: "12px" }}
					>
						{historique.length === 0 ? (
							<p style={{ color: "#6b7280", fontSize: "14px" }}>
								Le journal est vide.
							</p>
						) : null}
						{historique.map((entree) => (
							<div
								key={entree.id}
								style={{
									background: "white",
									padding: "16px",
									borderBottom: "1px solid #e5e7eb",
									display: "flex",
									flexDirection: "column",
								}}
							>
								<p
									style={{
										fontSize: "14px",
										color: "#111827",
										fontWeight: "600",
										margin: "0 0 4px 0",
									}}
								>
									{entree.message}
								</p>
								<span style={{ fontSize: "11px", color: "#9ca3af" }}>
									{entree.date}
								</span>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
