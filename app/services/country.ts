import axios from "axios";

const url: string = "http://my-app.local/api/country";

export const create = async (data: object) => await axios.post(`${url}/create`, data);

export const datapages = async (page: number, perpage: number, filter: object) => await axios.patch(`${url}/${page}/${perpage}/datatable`, filter);

export const edit = async (param: number) => await axios.get(`${url}/${param}/edit`);
