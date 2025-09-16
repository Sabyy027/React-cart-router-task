import axios from 'axios';
const cartApi = axios.create({
    baseURL: 'https://68c93183ceef5a150f63c5d6.mockapi.io'
});

export default cartApi;

