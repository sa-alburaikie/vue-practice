<template>
  <div class="my-form">
    <form action="" @submit.prevent="addStudent">
      <div>
        <label for="name">Name</label>
        <input type="text" v-model.lazy="student.name" placeholder="Enter Your First Name" />
        <p>result is : {{ student.name }}</p>
      </div>
      <div>
        <label for="age">Age</label>
        <input type="number" v-model="student.age" placeholder="Enter Your Age" />
        <p>result is : {{ student.age }}</p>
      </div>
      <div>
        <label for="gender">Gender</label>
        <input type="radio" name="gender" value="male" v-model="student.gender" /> Male
        <input type="radio" name="gender" value="female" v-model="student.gender" /> Female
        <p>result is : {{ student.gender }}</p>
      </div>
      <div>
        <label for="grade">Grade</label>
        <select name="grades" id="grades" v-model="student.grade">
          <option value="one">One</option>
          <option value="two">Two</option>
          <option value="three">Three</option>
          <option value="four">Four</option>
        </select>
        <p>result is : {{ student.grade }}</p>
      </div>
      <div>
        <label for="sports">Sports</label>
        <input type="text" name="sports" v-model="sports" />
        <button type="button" @click="addToFavourite">Add To Favourite</button>
        <p>result is : {{ sports }}</p>
      </div>
      <div class="submit" style="width: 100%">
        <input type="submit" value="Submit" style="width: 50%" />
      </div>
      <div class="updateAge">
        <label for="changeAge">Enter Age</label>
        <input type="number" v-model="changeAge" />
        <label for="id">Enter id</label>
        <input type="number" v-model="id" />
        <br />
        <button type="button" @click="updateStudent">Update Age</button>
      </div>
    </form>
    <div class="display">
      <ol style="list-style: none;">
        <li v-for="(st, i) in students" :key="i">
          <p>{{ st.id }}</p>
          <p>{{ st.name }}</p>
          <p>{{ st.age }}</p>
          <p>{{ st.gender }}</p>
          <p>{{ st.grade }}</p>
          <p>{{ st.favouritSports }}</p>
          <span @click="deleteStudent(st.id)" style="cursor: pointer; font-size: 25px;color: red;">DELETE</span>
          <hr>
        </li>
      </ol>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      sports: '',
      student: {
        name: '',
        age: '',
        favouritSports: [],
        gender: '',
        grade: '',
      },
      students: [],
      changeAge: '',
      id: '',
    }
  },
  methods: {
    addToFavourite() {
      this.student.favouritSports.push(this.sports)
      this.sports = ''
    },
    async displayStudents() {
      await fetch('https://course-backend.onrender.com/')
        .then((res) => res.json())
        .then((data) => (this.students = data))
    },
    async addStudent() {
      const requestData = {
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        body: JSON.stringify(this.student),
      }
      await fetch('https://course-backend.onrender.com/add-student', requestData)
        .then((res) => res.json())
        .then((data) => (this.students = data))
    },
    async updateStudent() {
      if (!this.changeAge || !this.id) {
        return
      }
      const requestData = {
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        body: JSON.stringify({age:this.changeAge}),
      }
      await fetch(`https://course-backend.onrender.com/update-student/${this.id}`, requestData)
        .then((res) => res.json())
        .then((data) => (this.students = data))
    },
    async deleteStudent(id) {
      const requestData = {
        headers: { 'Content-Type': 'application/json' },
        method: 'DELETE',
      }
      await fetch(`https://course-backend.onrender.com/delete-student/${id}`, requestData)
        .then((res) => res.json())
        .then((data) => (this.students = data))
    },
  },
  mounted() {
    this.displayStudents()
  },
}
</script>

<style scoped>
.my-form {
  text-align: center;
  padding: 20px;
}
.my-form div {
  margin: 20px;
}
.submit {
  color: white;
}

form label {
  display: block;
}
</style>
