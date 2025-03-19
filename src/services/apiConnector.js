import axios from "axios";

// step 1 create axios instance we can use get post any method by axios.get but for generic we use create
export const axiosInstance = axios.create({});

export const apiConnector = (method, url, bodyData, headers, params) => {
    return axiosInstance({
        method: method,
        url: url,
        data: bodyData ? bodyData : null,
        headers: headers ? headers : null,
        validateStatus: function (status) {
            return true;
        },
    });
};