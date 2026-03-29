const axios = require("axios");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InN1bWl0OTlAZ21haWwuY29tIiwiaWQiOiI2N2RkNThlMmUwZWRjMjRiYzNmYjMwZTIiLCJhY2NvdW50VHlwZSI6IlVzZXIiLCJpYXQiOjE3NDQ4NzQ3MjEsImV4cCI6MTc0NDg4MTkyMX0.s7rfOT2XEzP9den65cVTxl1XY6zCup9RPJUaEdzxY8M";
const apiUrl = "http://localhost:4000/api/focus/";

const getStartTime = (daysAgo, hour = 8, minutes = 0) => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysAgo);
    startDate.setHours(hour, minutes, 0, 0);
    return startDate;
}

const createDummySessions = async () => {
    let daysAgo = 0;
    for (let i = 0; i < 8; i++) {
        const baseTime = getStartTime(daysAgo);
        const startTime = new Date(baseTime.getTime() + (i + 1) * 60 * 60 * 1000);
        const endTime = new Date(startTime.getTime() + 25 * 60 * 1000);

        const sessionData = {
            duration: 60,
            startTime: startTime.toISOString(),
            endTime: endTime.toISOString(),
            completedAt: endTime.toISOString(),
            createdAt: startTime.toISOString(),
        };

        try {
            const response = await axios.post(apiUrl, sessionData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });
            console.log('Response: ', response.data);
            const readableStarttime = new Date(response.data.session.startTime).toLocaleString();
            const readableEndtime = new Date(response.data.session.endTime).toLocaleString();
            console.log('Session ' + (i + 1));
            console.log('Start Time: ', readableStarttime);
            console.log('End Time: ', readableEndtime);
            // console.log();
            // console.log();
        } catch (error) {
            console.log('Error creating session: ', error);
        }
    }
}

createDummySessions();