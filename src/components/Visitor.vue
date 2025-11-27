<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

// router
const router = useRouter()

// states
const visitorName = ref('')
const loading = ref(true)
const showMenu = ref(false)

// appointment form models
const name = ref('')
const phone = ref('')
const noOfPeople = ref('')
const appointmentDate = ref(null)
const appointmentTime = ref(null)
const location = ref('')

// ─── AUTH CHECK ───────────────────────────────
onMounted(() => {
  try {
    const userData = localStorage.getItem("SignUpData")
    const user = userData ? JSON.parse(userData) : null
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true"

    if (isLoggedIn && user && user.role?.toLowerCase() === "visitor") {
      visitorName.value = user.name || "Visitor"
      loading.value = false
    } else {
      router.push('/login')
    }
  } catch (error) {
    console.error("Error loading visitor data:", error)
    router.push('/login')
  }
})

// ─── LOGOUT ───────────────────────────────────
function logout() {
  localStorage.removeItem("isLoggedIn")
  localStorage.removeItem("SignUpData")
  router.push('/login')
}

// ─── APPOINTMENT HANDLER ──────────────────────
function makeAppointment() {
  const newAppointment = {
    name: name.value,
    phone: phone.value,
    noOfPeople: noOfPeople.value,
    date: appointmentDate.value,
    time: appointmentTime.value,
    location: location.value,
  }

  try {
    localStorage.setItem("appointment", JSON.stringify(newAppointment))
    alert("Appointment saved successfully ✅ (Ready to send to backend later)")
    // TODO: send to backend (API call)
  } catch (err) {
    console.error("Appointment process failed", err)
  }
}
</script>

<template>
  <v-container v-if="!loading" class="py-6">
    <!-- Welcome Header -->
    <v-row>
      <v-col cols="12" class="text-center mb-4">
        <h1 class="text-h4 font-weight-bold">Welcome, {{ visitorName }} 👋</h1>
      </v-col>
    </v-row>

    <!-- Hero Image Section -->
    <v-row>
      <v-col cols="12">
        <v-img
          src="/images/image5.jpg"
          height="400px"
          cover
          class="rounded-lg"
        >
          <v-overlay absolute opacity="0.4" class="bg-black"></v-overlay>
          <div class="text-center text-white position-absolute w-100" style="top: 40%;">
            <p class="text-h3 font-weight-bold mb-2">Welcome to My Campus!</p>
            <p class="text-h6">Your one-stop space for school information and updates.</p>
          </div>
        </v-img>
      </v-col>
    </v-row>

    <!-- Info Section -->
    <v-row class="mt-8">
      <v-col cols="12" md="10" class="mx-auto">
        <v-card class="pa-6">
          <v-card-text class="text-center">
            Welcome to <strong>My Campus</strong>, a platform created to make school life easier, 
            more connected, and more accessible for students, teachers, staff, and visitors.
          </v-card-text>

          <v-divider class="my-4"></v-divider>

          <v-card-text class="text-center">
            <strong>Who We Serve:</strong><br><br>
            👨‍🎓 <b>Students</b> — Access learning materials, notices, timetables, and academic support.<br>
            👩‍🏫 <b>Lecturers & Staff</b> — Share information, manage resources, and engage with students.<br>
            👪 <b>Visitors & Parents</b> — Learn more about the school, its programs, and events.
          </v-card-text>

          <v-divider class="my-4"></v-divider>

          <v-card-text class="text-center">
            This project supports <b>SDG 4: Quality Education</b>, by promoting inclusive and modern learning systems. 
            It helps bridge the gap between students in urban and rural areas by providing equal access to information.
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Contact Info -->
    <v-row class="mt-6">
      <v-col md="12">
        <v-card color="lime" class="pa-3">
          <v-card-actions class="justify-space-between">
            <div>
              <v-card-text>📞 Phone: 0712345678</v-card-text>
              <v-card-text>✉️ Email: thephoneshop@example.com</v-card-text>
            </div>
            <div>
              <v-btn icon="mdi-twitter" density="comfortable" variant="text"></v-btn>
              <v-btn icon="mdi-instagram" density="comfortable" variant="text"></v-btn>
              <v-btn icon="mdi-facebook" density="comfortable" variant="text"></v-btn>
            </div>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Appointment Section -->
    <v-row class="mt-10">
      <v-col cols="12" md="8" class="mx-auto">
        <v-card class="pa-6 rounded-lg">
          <h2 class="text-center mb-6">📅 Book an Appointment</h2>

          <v-row>
            <v-col cols="12" md="6">
              <v-text-field label="Name" v-model="name" outlined dense></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field label="Phone (e.g. 254712345678)" type="number" v-model="phone" outlined dense></v-text-field>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="6">
              <v-text-field label="No. of People" type="number" v-model="noOfPeople" outlined dense></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-date-picker v-model="appointmentDate" color="primary"></v-date-picker>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="6">
              <v-menu
                v-model="showMenu"
                :close-on-content-click="false"
                transition="scale-transition"
                offset-y
              >
                <template #activator="{ props }">
                  <v-text-field
                    v-bind="props"
                    label="Select Time"
                    v-model="appointmentTime"
                    prepend-icon="mdi-clock-time-four-outline"
                    readonly
                    outlined
                    dense
                  ></v-text-field>
                </template>
                <v-time-picker
                  v-model="appointmentTime"
                  full-width
                  format="24hr"
                ></v-time-picker>
              </v-menu>
            </v-col>

            <v-col cols="12" md="6">
              <v-radio-group v-model="location" inline>
                <v-radio label="Madaraka" value="Madaraka"></v-radio>
                <v-radio label="CBD" value="CBD"></v-radio>
                <v-radio label="Your Home" value="Your Home"></v-radio>
              </v-radio-group>
            </v-col>
          </v-row>

          <v-row justify="center" class="mt-4">
            <v-btn color="indigo-darken-4" class="text-white" @click="makeAppointment">
              Make Appointment
            </v-btn>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- Logout -->
    <v-row justify="center" class="mt-6">
      <v-btn color="red" variant="flat" @click="logout">Logout</v-btn>
    </v-row>
  </v-container>

  <!-- Loading Spinner -->
  <v-container v-else class="text-center mt-10">
    <v-progress-circular indeterminate color="primary" size="64" />
    <p class="mt-4">Loading your visitor dashboard...</p>
  </v-container>
</template>

<style scoped>
.position-absolute {
  position: absolute;
}
.w-100 {
  width: 100%;
}
</style>
