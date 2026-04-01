import { useState } from "react";

export default function Login({ onLogin, utilisateurs }) {
	const [email, setEmail] = useState("");
	const [motDePasse, setMotDePasse] = useState("");
	const [erreur, setErreur] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		const user = utilisateurs.find((u) => u.email === email);
		if (user && motDePasse === "1234") {
			onLogin(user);
		} else {
			setErreur("Email ou mot de passe incorrect");
		}
	};

	return (
		<div
			style={{
				minHeight: "100vh",
				background: "#fefcf8",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "20px",
				fontFamily: "system-ui, sans-serif",
			}}
		>
			<div
				style={{
					background: "white",
					borderRadius: "8px",
					padding: "40px",
					width: "100%",
					maxWidth: "400px",
					border: "1px solid #e5e7eb",
					boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
				}}
			>
				<div style={{ textAlign: "center", marginBottom: "32px" }}>
					<h1 style={{ fontSize: "24px", fontWeight: "800", color: "#0c1a1a" }}>
						ChantierPro
					</h1>
					<p style={{ color: "#6b7280", marginTop: "4px", fontSize: "14px" }}>
						Portail des collaborateurs
					</p>
				</div>

				<div
					style={{
						background: "#f9fafb",
						borderLeft: "4px solid #0c1a1a",
						padding: "12px 16px",
						marginBottom: "24px",
						fontSize: "12px",
						color: "#4b5563",
					}}
				>
					<p
						style={{ fontWeight: "700", marginBottom: "8px", color: "#0c1a1a" }}
					>
						Acces Demo (Mdp: 1234)
					</p>
					<div
						style={{
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: "6px",
						}}
					>
						<p>admin@...</p>
						<p>chef@...</p>
						<p>ouvrier1@...</p>
						<p>stagiaire@...</p>
					</div>
				</div>

				<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
					<div>
						<label
							style={{
								fontSize: "13px",
								fontWeight: "600",
								color: "#374151",
								display: "block",
								marginBottom: "8px",
							}}
						>
							Adresse Email
						</label>
						<input
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							style={{
								width: "100%",
								padding: "14px 16px",
								borderRadius: "6px",
								border: "1px solid #d1d5db",
								fontSize: "14px",
								outline: "none",
							}}
						/>
					</div>
					<div>
						<label
							style={{
								fontSize: "13px",
								fontWeight: "600",
								color: "#374151",
								display: "block",
								marginBottom: "8px",
							}}
						>
							Mot de passe
						</label>
						<input
							type="password"
							value={motDePasse}
							onChange={(e) => setMotDePasse(e.target.value)}
							style={{
								width: "100%",
								padding: "14px 16px",
								borderRadius: "6px",
								border: "1px solid #d1d5db",
								fontSize: "14px",
								outline: "none",
							}}
						/>
					</div>
					{erreur && (
						<div
							style={{
								background: "#fef2f2",
								color: "#dc2626",
								padding: "10px",
								borderRadius: "6px",
								fontSize: "13px",
								textAlign: "center",
								fontWeight: "500",
							}}
						>
							{erreur}
						</div>
					)}
					<button
						onClick={handleSubmit}
						style={{
							width: "100%",
							padding: "14px",
							background: "#0c1a1a",
							color: "white",
							border: "none",
							borderRadius: "6px",
							fontSize: "15px",
							fontWeight: "700",
							marginTop: "8px",
							cursor: "pointer",
						}}
					>
						Se connecter
					</button>
				</div>
			</div>
		</div>
	);
}
