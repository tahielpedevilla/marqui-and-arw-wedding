export function sendProximosPasos(data) {
	fetch("/api/proximos-pasos", {
		method: "POST",
		body: JSON.stringify(data),
	})
		.then((res) => res.json())
		.then((response) => {
			alert(response.message)
		})
		.catch((err) => {
			alert(err)
		})
}
