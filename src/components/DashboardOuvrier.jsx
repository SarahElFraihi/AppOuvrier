import { useState } from "react";
import { PALIERS } from "../data.js";

export default function DashboardOuvrier({
	utilisateur,
	onLogout,
	tachesBase,
	tachesAssignees,
	onDemanderValidation,
}) {
	const [onglet, setOnglet] = useState("accueil");

	const mesTaches = tachesAssignees.filter(
		(t) => t.ouvrierId === utilisateur.id,
	);
	const palierActuel = PALIERS.find((p) => p.id === utilisateur.palierId);
	const palierSuivant = PALIERS.find((p) => p.id === utilisateur.palierId + 1);
	const progressionPalier = palierSuivant
		? Math.round((utilisateur.xp / palierSuivant.xpRequis) * 100)
		: 100;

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
						alignItems: "flex-start",
						maxWidth: "600px",
						margin: "0 auto",
					}}
				>
					<div>
						<p
							style={{
								fontSize: "14px",
								color: "#9ca3af",
								marginBottom: "4px",
							}}
						>
							Portail Terrain
						</p>
						<h2 style={{ fontSize: "24px", fontWeight: "800", margin: 0 }}>
							{utilisateur.nom}
						</h2>
						<div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
							<span
								style={{
									background: "#1a3030",
									color: "white",
									padding: "4px 12px",
									borderRadius: "6px",
									fontSize: "12px",
									fontWeight: "700",
								}}
							>
								{palierActuel.nom.toUpperCase()}
							</span>
							<span
								style={{
									border: "1px solid #2a4040",
									color: "#9ca3af",
									padding: "4px 12px",
									borderRadius: "6px",
									fontSize: "12px",
									fontWeight: "700",
									textTransform: "uppercase",
								}}
							>
								{utilisateur.specialite}
							</span>
						</div>
					</div>
					<div style={{ textAlign: "right" }}>
						<div
							style={{
								fontSize: "32px",
								fontWeight: "900",
								color: "#d97706",
								lineHeight: "1",
							}}
						>
							{utilisateur.xp}
						</div>
						<div
							style={{ fontSize: "12px", color: "#9ca3af", marginTop: "4px" }}
						>
							POINTS XP
						</div>
						<button
							onClick={onLogout}
							style={{
								background: "transparent",
								border: "1px solid #4b5563",
								color: "#e5e7eb",
								padding: "6px 16px",
								borderRadius: "6px",
								fontSize: "12px",
								fontWeight: "600",
								marginTop: "12px",
								cursor: "pointer",
							}}
						>
							Quitter
						</button>
					</div>
				</div>

				{palierSuivant && (
					<div style={{ maxWidth: "600px", margin: "24px auto 0" }}>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								fontSize: "13px",
								color: "#d1d5db",
								marginBottom: "8px",
								fontWeight: "500",
							}}
						>
							<span>Objectif : {palierSuivant.nom}</span>
							<span>
								{utilisateur.xp} / {palierSuivant.xpRequis} XP
							</span>
						</div>
						<div
							style={{
								background: "#374151",
								borderRadius: "6px",
								height: "12px",
								overflow: "hidden",
							}}
						>
							<div
								style={{
									width: `${progressionPalier}%`,
									height: "100%",
									background: "#d97706",
									transition: "width 1s ease",
								}}
							/>
						</div>
					</div>
				)}
			</div>

			<div
				style={{
					display: "flex",
					background: "white",
					borderBottom: "1px solid #e5e7eb",
					maxWidth: "600px",
					margin: "0 auto",
				}}
			>
				{[
					{ id: "accueil", label: "Taches en cours" },
					{ id: "taches", label: "Historique" },
					{ id: "paliers", label: "Paliers" },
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
				style={{ maxWidth: "600px", margin: "0 auto", padding: "24px 20px" }}
			>
				{onglet === "accueil" && (
					<div
						style={{ display: "flex", flexDirection: "column", gap: "24px" }}
					>
						{utilisateur.objectif && (
							<div
								style={{
									background: "#ffffff",
									borderRadius: "8px",
									padding: "20px",
									border: "1px solid #d1d5db",
									borderLeft: "4px solid #0c1a1a",
								}}
							>
								<p
									style={{
										color: "#6b7280",
										fontSize: "12px",
										fontWeight: "700",
										textTransform: "uppercase",
										marginBottom: "8px",
									}}
								>
									Objectif principal
								</p>
								<h4
									style={{
										fontSize: "16px",
										fontWeight: "800",
										margin: "0 0 8px 0",
										color: "#0c1a1a",
									}}
								>
									{utilisateur.objectif.titre}
								</h4>
								<span
									style={{
										fontSize: "13px",
										fontWeight: "600",
										color: "#d97706",
									}}
								>
									Echeance : {utilisateur.objectif.echeance}
								</span>
							</div>
						)}

						<h3
							style={{
								fontSize: "16px",
								fontWeight: "800",
								color: "#0c1a1a",
								margin: "0",
							}}
						>
							Taches assignees
						</h3>

						{mesTaches
							.filter((t) => t.statut === "en_cours")
							.map((tache) => {
								const infos = tachesBase.find((t) => t.id === tache.tacheId);
								return (
									<div
										key={tache.id}
										style={{
											background: "white",
											borderRadius: "8px",
											padding: "20px",
											border: "1px solid #e5e7eb",
										}}
									>
										<div
											style={{
												display: "flex",
												justifyContent: "space-between",
												marginBottom: "12px",
											}}
										>
											<h4
												style={{
													fontWeight: "700",
													fontSize: "15px",
													color: "#0c1a1a",
													margin: 0,
												}}
											>
												{infos?.titre}
											</h4>
											<span
												style={{
													color: "#d97706",
													fontWeight: "800",
													fontSize: "13px",
												}}
											>
												+{infos?.xp} XP
											</span>
										</div>
										<p
											style={{
												color: "#4b5563",
												fontSize: "13px",
												marginBottom: "16px",
												lineHeight: "1.5",
											}}
										>
											{infos?.description}
										</p>
										<button
											onClick={() => onDemanderValidation(tache.id)}
											style={{
												width: "100%",
												background: "#0c1a1a",
												color: "white",
												padding: "12px",
												borderRadius: "6px",
												border: "none",
												fontWeight: "700",
												cursor: "pointer",
											}}
										>
											Demander le controle au chef
										</button>
									</div>
								);
							})}

						{mesTaches.filter((t) => t.statut === "en_cours").length === 0 && (
							<div
								style={{
									background: "white",
									borderRadius: "8px",
									padding: "30px",
									textAlign: "center",
									border: "1px solid #e5e7eb",
								}}
							>
								<p
									style={{
										color: "#374151",
										fontWeight: "600",
										fontSize: "15px",
										margin: "0 0 8px 0",
									}}
								>
									Aucune tache en cours.
								</p>
							</div>
						)}
					</div>
				)}

				{onglet === "taches" && (
					<div
						style={{ display: "flex", flexDirection: "column", gap: "12px" }}
					>
						{mesTaches
							.filter((t) => t.statut !== "en_cours")
							.map((tache) => {
								const infos = tachesBase.find((t) => t.id === tache.tacheId);
								const enAttente = tache.statut === "en_attente";
								return (
									<div
										key={tache.id}
										style={{
											background: "white",
											borderRadius: "8px",
											padding: "16px",
											border: "1px solid #e5e7eb",
											borderLeft: enAttente
												? "4px solid #d97706"
												: "4px solid #059669",
										}}
									>
										<div
											style={{
												display: "flex",
												justifyContent: "space-between",
												alignItems: "flex-start",
											}}
										>
											<div>
												<h4
													style={{
														fontWeight: "700",
														color: "#0c1a1a",
														margin: "0 0 4px 0",
														fontSize: "14px",
													}}
												>
													{infos?.titre}
												</h4>
												<p
													style={{
														color: "#6b7280",
														fontSize: "12px",
														margin: 0,
														textTransform: "capitalize",
													}}
												>
													{infos?.specialite}
												</p>
											</div>
											<span
												style={{
													fontSize: "12px",
													fontWeight: "700",
													color: enAttente ? "#d97706" : "#059669",
												}}
											>
												{enAttente ? "En attente validation" : "Terminee"}
											</span>
										</div>
									</div>
								);
							})}
					</div>
				)}

				{onglet === "paliers" && (
					<div
						style={{ display: "flex", flexDirection: "column", gap: "12px" }}
					>
						{PALIERS.map((palier) => {
							const estActuel = palier.id === utilisateur.palierId;
							return (
								<div
									key={palier.id}
									style={{
										background: estActuel ? "#0c1a1a" : "white",
										borderRadius: "8px",
										padding: "16px",
										border: "1px solid #e5e7eb",
										color: estActuel ? "white" : "#111827",
									}}
								>
									<div
										style={{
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
													margin: "0 0 4px 0",
												}}
											>
												{palier.nom}
											</p>
											<p
												style={{
													fontSize: "12px",
													color: estActuel ? "#9ca3af" : "#6b7280",
													margin: 0,
												}}
											>
												{palier.xpRequis} XP requis
											</p>
										</div>
										{palier.augmentation > 0 && (
											<span
												style={{
													fontWeight: "800",
													color: estActuel ? "#d97706" : "#059669",
													fontSize: "14px",
												}}
											>
												+{palier.augmentation}% salaire
											</span>
										)}
									</div>
								</div>
							);
						})}
					</div>
				)}
			</div>
		</div>
	);
}
