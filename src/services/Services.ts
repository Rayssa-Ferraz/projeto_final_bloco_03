import axios from "axios";

export const api = axios.create({
  baseURL: "https://farmacia-ug0p.onrender.com"
})

// GET
export const buscar = async (url: string, setDado: Function) => {
  const resposta = await api.get(url)
  setDado(resposta.data)
}

// POST
export const cadastrar = async (url: string, dado: Object, setDado: Function) => {
  const resposta = await api.post(url, dado)
  setDado(resposta.data)
}

// PUT
export const atualizar = async (url: string, dado: Object, setDado: Function) => {
  const resposta = await api.put(url, dado)
  setDado(resposta.data)
}

// DELETE
export const deletar = async (url: string) => {
  await api.delete(url)
}
