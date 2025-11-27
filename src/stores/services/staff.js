import { defineStore } from "pinia";
import axios from "axios";

export const useStaffStore = defineStore("staff", {
  state: () => ({
    staff: [],
    loading: false,
    error: null,
  }),

  actions: {
    // Fetch all staff
    async fetchStaff() {
      try {
        this.loading = true;
        const response = await axios.get("http://127.0.0.1:8000/api/staff");
        this.staff = response.data;
        this.loading = false;
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to load staff";
        this.loading = false;
      }
    },

    // Add new staff member
    async addStaff(data) {
      try {
        const response = await axios.post("http://127.0.0.1:8000/api/staff", data);
        this.staff.push(response.data);
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to create staff member";
      }
    },

    // Update staff member
    async updateStaff(id, data) {
      try {
        const response = await axios.put(`http://127.0.0.1:8000/api/staff/${id}`, data);

        const index = this.staff.findIndex(s => s.id === id);
        if (index !== -1) {
          this.staff[index] = response.data;
        }
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to update staff member";
      }
    },

    // Delete staff member
    async deleteStaff(id) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/staff/${id}`);
        this.staff = this.staff.filter(s => s.id !== id);
      } catch (err) {
        this.error = err.response?.data?.message || "Failed to delete staff member";
      }
    }
  }
});
