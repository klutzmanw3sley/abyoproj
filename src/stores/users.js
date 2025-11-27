// src/data/Users.js
export const users = {
  0:{
  name: 'Sean',
  email: 'abayohuncho@gmail.com',
  role: 'Admin',
  bio: 'Fusing meme energy, SDG remixing, and Vue.js wizardry to build emotionally supportive tech.',
},
  1:{
    name: 'Wesley',
    email:'wesleyabayo@example.com',
    role: 'Admin',
    bio: 'Shares resources, hosts check-ins, and co-created the Chaos Meter™.',
    
  },
  2:{
    name:'Jacob',
    email:'jacob@gmail.com',
    role:'Student',
    bio:'Specializes in cognitive-behavioral therapy and mindfulness techniques. Passionate about destigmatizing mental health in the African community.',
  },
    3:{
        name:'Dr.David Kim',
        email:'David@gmail.com',
        role:'Staff',
        bio:'Licensed clinical psychologist with expertise in adolescent mental health. Advocates for integrating technology and therapy to enhance accessibility.',
    },
    4:{
        name:'Fatima yusuf',
        email:'Fatima@gmail.com',
        role:'Lecturer',
        bio:'Psychiatrist focusing on mood disorders and trauma. Committed to culturally sensitive care and community outreach programs.',
    },
    5:{
        name:'Dr.Lucas Silva',
        email:'lucas@gmail.com',
        role:'Visitor',
        bio:'Child and adolescent psychiatrist with a background in neurodevelopmental disorders. Passionate about early intervention and family-centered care.',
    },
    6:{
      name:'john doe',
      email:'john@gmail.com',
      role:'User',
      bio:'Just a regular user exploring mental health resources.',
    },
  7:{
  name: 'Sean',
  email: 'abayohuncho@gmail.com',
  role: 'Visitor',
  bio: 'Fusing meme energy, SDG remixing, and Vue.js wizardry to build emotionally supportive tech.',
},}


export const getUserByEmail = (email) => {
  return users.find(user => user.email === email)
}