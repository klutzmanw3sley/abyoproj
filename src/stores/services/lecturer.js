import { defineStore } from "pinia";
import axios from "axios";

export const useLecturersStore = defineStore("lecturers", {
  state: () => ({
    lecturers: [],
    loading: false,
    error: null,
  }),

  actions: {
    // Fetch all lecturers from your API
    async fetchLecturers() {
      try {
        this.loading = true;
        const response = await axios.get("http://127.0.0.1:8000/api/lecturers");
        this.lecturers = response.data;
        this.loading = false;
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to load lecturers";
        this.loading = false;
      }
    },

    // Add a new lecturer
    async addLecturer(data) {
      try {
        const response = await axios.post("http://127.0.0.1:8000/api/lecturers", data);
        this.lecturers.push(response.data);
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to create lecturer";
      }
    },

    // Update lecturer
    async updateLecturer(id, data) {
      try {
        const response = await axios.put(`http://127.0.0.1:8000/api/lecturers/${id}`, data);

        // update local list
        const index = this.lecturers.findIndex(l => l.id === id);
        if (index !== -1) {
          this.lecturers[index] = response.data;
        }
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to update lecturer";
      }
    },

    // Delete lecturer
    async deleteLecturer(id) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/lecturers/${id}`);
        this.lecturers = this.lecturers.filter(l => l.id !== id);
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to delete lecturer";
      }
    }
  }
});
