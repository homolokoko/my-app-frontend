import axios from "axios";

const url: string = "http://my-app.local/api/user";

export const signin = async (data: object) => await axios.post(`${url}/sign-in`, data);

export const signup = async (data: object) => await axios.post(`${url}/sign-up`, data);

export const retrieve = async (data: []) => await axios.get(`${url}/retrieve`);