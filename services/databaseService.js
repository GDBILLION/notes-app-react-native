import { database } from "./appwrite";
import { Query } from "react-native-appwrite";

const databaseService = {
    //List Documents
    async listDocuments (dbId, colId) {
        try {
            const response = await database.listDocuments(dbId, colId);
            return response.documents || [];
        } catch (error) {

            // Appwrite error could be in multiple locations
            const message =
                error?.message ||
                error?.response?.message ||
                error?.response?.errors?.[0] ||
                JSON.stringify(error);
            console.error("Error fetching documents:", message);
            return {error: message};
        }
    },

    //create document
    async createDocument (dbId, colId, data, id=null) {
        try {
            return await database.createDocument(dbId, colId, id || undefined, data);
        } catch (error) {
            console.error("Error creating document:", error.message);  
            return {error: error.message}; 
        }
    },

    //update document
    async updateDocument(dbId, colId, id, data) {
        try {
            return await database.updateDocument(dbId, colId, id, data);
        } catch (error) {
             console.error("Error updating document:", error.message);  
            return {error: error.message}; 
        }
    },

    //delete document
    async deleteDocument (dbId, colId, id) {
        try {
            await database.deleteDocument(dbId, colId, id);
            return {success: true};
        } catch (error) {
          console.error("Error deleting document:", error.message);  
            return {error: error.message};  
        }
    }
}

export default databaseService;