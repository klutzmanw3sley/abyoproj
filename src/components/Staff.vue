<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const staffName = ref('Staff')

onMounted(() => {
  const user = JSON.parse(localStorage.getItem("SignUpData"))
  const isLoggedIn = localStorage.getItem("isLoggedIn")

  if (!isLoggedIn || !user || user.role !== "staff") {
    router.push('/login')
  } else {
    staffName.value = user.name
  }
})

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
          <v-card-title class="text-h5">👔 Staff Dashboard</v-card-title>
          
          <v-card-text>
            <p>Welcome, <strong>{{ staffName }}</strong>!</p>
            <p>As a staff member, you can:</p>
            <ul>
              <li>Manage your class or student lists</li>
              <li>Upload notes, assignments, or announcements</li>
              <li>Track student performance</li>
              <li>Update your profile information</li>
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
