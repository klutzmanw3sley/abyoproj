<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const adminName = ref('Admin')

// ✅ Check if user is logged in and role is admin
onMounted(() => {
  const user = JSON.parse(localStorage.getItem("SignUpData"))
  const isLoggedIn = localStorage.getItem("isLoggedIn")

  if (!isLoggedIn || !user || user.role !== "admin") {
    router.push('/login') // Redirect if not admin
  } else {
    adminName.value = user.name // Display admin’s name if available
  }
})

// ✅ Logout function
function logout() {
  localStorage.removeItem("isLoggedIn")
  router.push('/login')
}
</script>

<template>
  <v-container class="mt-10">
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card class="pa-6" elevation="4">
          <v-card-title class="text-h5">👑 Admin Dashboard</v-card-title>
          
          <v-card-text>
            <p>Welcome, <strong>{{ adminName }}</strong>!</p>
            <p>You are logged in as an <strong>Admin</strong>. From here, you can:</p>
            <ul>
              <li>Manage students and staff</li>
              <li>View system statistics</li>
              <li>Handle user complaints or issues</li>
              <li>Update website settings</li>
            </ul>
          </v-card-text>

          <v-card-actions>
            <v-btn color="red" variant="flat" @click="logout">Logout</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
ul {
  margin-left: 20px;
}
</style>
