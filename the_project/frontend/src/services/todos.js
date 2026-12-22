import axios from "axios"
const baseUrl = "/todos"

const getAll = () => {
    const request = axios.get(baseUrl)
    return request.then(response => response.data)
}

const create = async (newTodo) => {
    const response = await axios.post(baseUrl, newTodo)
    return response.data
}

export default { getAll, create }