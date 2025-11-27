<script setup>
import "leaflet/dist/leaflet.css"
import * as L from 'leaflet';
import { ref, onMounted } from 'vue';

const initialMap = ref(null);

onMounted(()=> {
   initialMap.value = L.map('map').setView([-1.2953145569779758, 36.817184449599566], 10);
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
       maxZoom: 19,
   }).addTo(initialMap.value);
   L.marker([-1.3073328374609299, 36.81211146039793]).addTo(initialMap.value);
});

</script>

<template>
   <v-container>
       <v-row>
           <v-img src="/images/image5.jpg" height="500px" cover class="bg-grey-lighten-2">
              <v-overlay absolute>
               <p class="text-h2 text-center"> Welcome to The Phone Shop!</p>
               <p class="text-h4 text-center"> Your one stop online shop for the latest phones!</p>
              </v-overlay >
           </v-img> 
       </v-row>
   </v-container>

   <v-container>
       <v-row>
           <v-card>
               <v-card-text class="text-center">
                   Welcome to My Campus, a platform created to make school life easier, more connected, and more accessible for students, teachers, staff, and visitors.

At My Campus , we believe that education is more than just books and classrooms , it is  about communication, support, and working together as one community. This website was created as part of a school-based project to provide a simple digital space where everyone can access important information, stay updated, and interact easily.
               </v-card-text>
               <v-card-text class="text-center">
                  Who We Serve

Students ,for learning materials, notices, timetables, and academic support

Lecturers & Staff, for sharing information, managing resources, and interacting with students

Visitors & Parents , for knowing more about the school, its programs, and events
               </v-card-text>
               <v-card-text class="text-center">
                 This project supports the Sustainable Development Goal (SDG) 4: Quality Education, by promoting inclusive and modern learning systems. It also helps bridge the gap between students in urban and rural areas by providing equal access to information.
               </v-card-text>
           </v-card>
       </v-row>
   </v-container>

   <v-container>
       <v-row>
          
           <v-col md="12">
               <v-card color="lime">
                   <div>
                       <h3>An interactive leaflet map</h3>
                       <div id="map" style="height:30vh;"></div>
                   </div>
               </v-card>
           </v-col>
           <v-col md="12">
               <v-card color="lime">
                   <v-card-actions>
                   <v-card-text>
                       Phone: 0712345678
                   </v-card-text>
                   <v-card-text>
                       Email: thephoneshop@example.com
                   </v-card-text>
                       <v-btn icon="mdi-twitter" density="comfortable" variant="text" ></v-btn>
                       <v-btn icon="mdi-instagram" density="comfortable" variant="text" ></v-btn>
                       <v-btn icon="mdi-facebook" density="comfortable" variant="text" ></v-btn>
                   </v-card-actions>
               </v-card>
           </v-col>
       </v-row>
   </v-container>
</template>