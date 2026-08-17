import axios from "axios";

const url: string = "http://my-app.local/api/student";

export const create = async (data: object) => await axios.post(`${url}/create`, data);

export const signup = async (data: object) => await axios.post(`${url}/sign-up`, data);

export const retrieve = async (data: []) => await axios.get(`${url}/retrieve`);