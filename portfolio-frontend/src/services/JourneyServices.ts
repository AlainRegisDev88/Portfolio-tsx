import api from "./api";

export const JourneyServices = {
    getJourney: async () =>{
        try {
            const result = await api.get('/journey/');
            return result
        } catch (error) {
            console.log(error)
            throw error
        }
    }
}