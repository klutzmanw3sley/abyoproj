import { defineStore } from "pinia";
import axios from "axios";

export const useVisitorsStore = defineStore("visitors", {
  state: () => ({
    visitors: [],
    loading: false,
    error: null,
  }),

  actions: {
    // Fetch all visitors
    async fetchVisitors() {
      try {
        this.loading = true;
        const response = await axios.get("http://127.0.0.1:8000/api/visitors");
        this.visitors = response.data;
        this.loading = false;
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to load visitors";
        this.loading = false;
      }
    },

    // Create visitor
    async addVisitor(data) {
      try {
        const response = await axios.post("http://127.0.0.1:8000/api/visitors", data);
        this.visitors.unshift(response.data); // add to top
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to add visitor";
      }
    },

    // Update visitor
    async updateVisitor(id, data) {
      try {
        const response = await axios.put(`http://127.0.0.1:8000/api/visitors/${id}`, data);

        const index = this.visitors.findIndex(v => v.id === id);
        if (index !== -1) {
          this.visitors[index] = response.data;
        }
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to update visitor";
      }
    },

    // Delete visitor
    async deleteVisitor(id) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/visitors/${id}`);
        this.visitors = this.visitors.filter(v => v.id !== id);
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to delete visitor";
      }
    },
  },
});
