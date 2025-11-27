<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const timetable = ref([
  { day: 'Monday', time: '9:00 - 11:00', subject: 'Mathematics', lecturer: 'Mr. John' },
  { day: 'Tuesday', time: '10:00 - 12:00', subject: 'Programming', lecturer: 'Ms. Mary' },
])

const students = ref([
  { name: 'Alice Mwangi', reg_no: 'STU001', email: 'alice@example.com', course: 'Computer Science' },
  { name: 'Brian Odhiambo', reg_no: 'STU002', email: 'brian@example.com', course: 'Finance' },
])

const router = useRouter()
const studentName = ref('Student')

onMounted(() => {
  const user = JSON.parse(localStorage.getItem("SignUpData"))
  const isLoggedIn = localStorage.getItem("isLoggedIn")

  if (!isLoggedIn || !user || user.role !== "student") {
    router.push('/login')
  } else {
    studentName.value = user.name
  }
})

function logout() {
  localStorage.removeItem("isLoggedIn")
  router.push('/login')
}
</script>

<template>
  <v-container>
    <!-- Timetable Section -->
    <v-card class="mb-5">
      <v-card-title>Class Timetable</v-card-title>
      <v-table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Time</th>
            <th>Subject</th>
            <th>Lecturer</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item,index) in timetable" :key="index">
            <td>{{ item.day }}</td>
            <td>{{ item.time }}</td>
            <td>{{ item.subject }}</td>
            <td>{{ item.lecturer }}</td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Students List Section -->
    <v-card>
      <v-card-title>List of Students</v-card-title>
      <v-table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Registration No</th>
            <th>Email</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(student,index) in students" :key="index">
            <td>{{ student.name }}</td>
            <td>{{ student.reg_no }}</td>
            <td>{{ student.email }}</td>
            <td>{{ student.course }}</td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </v-container>
</template>

<style scoped>
ul {
  margin-left: 20px;
}
</style>
