<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

const router = useRouter();

const showPassword = ref(false);

// Models
const email = ref("");
const password = ref("");
const errorMessage = ref("");

async function login() {
  errorMessage.value = "";

  try {
    // ▶️ Send login request to backend API
    const response = await axios.post("http://172.16.40.253:8000/api/login", {
      email: email.value,
      password: password.value,
    });

    // ▶️ Backend returns { user: {...}, token: "abc123" }
    const user = response.data.user;
    const token = response.data.token;

    // ▶️ Save token and user info
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    // ▶️ Redirect based on role
    if (user.role === "student") router.push("/student");
    else if (user.role === "staff") router.push("/staff");
    else if (user.role === "admin") router.push("/admin");
    else if (user.role === "visitor") router.push("/visitor");
    else errorMessage.value = "User role not recognized.";
  } catch (error) {
    // Handle errors
    if (error.response) {
      errorMessage.value = error.response.data.message;
    } else {
      errorMessage.value = "Network error. Backend not reachable.";
    }
  }
}
</script>

<template>
  <v-container align="center">
    <v-row>
      <v-col>
        <v-card class="pa-6" width="600" color="deep-purple-lighten-1">
          <v-card-title>Login</v-card-title>

          <!-- Email -->
          <v-text-field
            v-model="email"
            label="Email Address"
            :rules="[
              (v) => !!v || 'Email is required',
              (v) => /.+@.+\..+/.test(v) || 'Email must be valid'
            ]"
            required
          ></v-text-field>

          <!-- Password -->
          <v-text-field
            v-model="password"
            label="Password"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showPassword ? 'text' : 'password'"
            @click:append="showPassword = !showPassword"
            :rules="[
              (v) => !!v || 'Password is required',
              (v) => v.length >= 8 || 'Password must be at least 8 characters'
            ]"
          ></v-text-field>

          <!-- Errors -->
          <p v-if="errorMessage" style="color: red; font-weight: bold;">
            {{ errorMessage }}
          </p>

          <v-card-text>
            Don't have an account?
            <router-link to="/signup">Sign Up</router-link>
          </v-card-text>

          <v-card-actions>
            <v-btn color="white" variant="elevated" @click="login()">
              Login
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
