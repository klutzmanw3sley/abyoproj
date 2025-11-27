<script setup>
import { ref } from 'vue'
import { useRouter } from "vue-router"
import axios from 'axios'   // <-- import axios

const router = useRouter()

// Show/Hide Password
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Models
const name = ref('')
const email = ref('')
const phone = ref('')
const deliveryAddress = ref('')
const password = ref('')
const confirmPassword = ref('')
const role = ref('')

// Optional: error message
const errorMessage = ref("")

async function signup() {
  if (password.value !== confirmPassword.value) {
    errorMessage.value = "Passwords do not match"
    return
  }

  const signUpData = {
    name: name.value,
    email: email.value,
    phone: phone.value,
    deliveryAddress: deliveryAddress.value,
    password: password.value,
    role: role.value
  }

  try {
    // ▶️ Send signup request to backend API
    const response = await axios.post("http://172.16.40.253:8000/api/register", signUpData)

    // Check response
    if (response.data.user) {
      localStorage.setItem("user", JSON.stringify(response.data.user))
      localStorage.setItem("token", response.data.token)
      router.push('/login') // Redirect to login after successful signup
    } else {
      errorMessage.value = "Signup failed: Invalid server response."
    }

  } catch (err) {
    if (err.response) {
      errorMessage.value = err.response.data.message || "Signup failed"
    } else {
      errorMessage.value = "Network error. Backend not reachable."
    }
  }
}
</script>

<template>
  <v-container align="center">
    <v-row>
      <v-col>
        <v-card class="pa-6" width="600" color="indigo-darken-4">
          <v-card-title>Sign Up</v-card-title>

          <!-- Display errors -->
          <p v-if="errorMessage" style="color:red;font-weight:bold;">{{ errorMessage }}</p>

          <v-text-field v-model="name" label="Name" :rules="[(v) => !!v || 'Name is required']"></v-text-field>

          <v-text-field v-model="email" label="Email"
            :rules="[ (v) => !!v || 'Email is required', (v) => /.+@.+\..+/.test(v) || 'Email must be valid']"></v-text-field>

          <v-select
            v-model="role"
            :items="['student', 'staff', 'admin','visitor']"
            label="Select Role"
            :rules="[(v) => !!v || 'Role is required']"
          ></v-select>

          <v-text-field v-model="password" label="Password"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showPassword ? 'text' : 'password'"
            @click:append="showPassword = !showPassword"
            :rules="[ (v) => !!v || 'Password is required', (v) => v.length >= 8 || 'Password must be at least 8 characters']"></v-text-field>

          <v-text-field v-model="confirmPassword" label="Confirm Password"
            :append-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showConfirmPassword ? 'text' : 'password'"
            @click:append="showConfirmPassword = !showConfirmPassword"
            :rules="[ (v) => !!v || 'Please confirm your password', (v) => v === password.value || 'Passwords must match']"></v-text-field>

          <v-card-text>
            Already registered? <router-link to="/login">Back to login</router-link>
          </v-card-text>

          <v-card-actions>
            <v-btn color="white" variant="elevated" @click="signup()">Sign Up</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
