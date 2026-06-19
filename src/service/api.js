const API_URL = "http://localhost:5141";

export async function login(email, senha) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, senha })
  });

  return response.json();
}

export async function getSalas(token) {
  const response = await fetch(`${API_URL}/salas`, {
    headers: {
      Authorization: "Bearer " + token
    }
  });

  return response.json();
}

export async function criarSala(token, sala) {
  await fetch(`${API_URL}/salas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify(sala)
  });
}

export async function atualizarSala(token, id, sala) {
  await fetch(`${API_URL}/salas/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify(sala)
  });
}

export async function deletarSala(token, id) {
  await fetch(`${API_URL}/salas/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token
    }
  });
}