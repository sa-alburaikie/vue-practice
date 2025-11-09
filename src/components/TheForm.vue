<template>
  <div class="my-form">
    <form action="" @submit.prevent="addStudent">
      <div>
        <label for="">First Name</label>
        <input type="text" v-model.lazy="student.firstName" placeholder="Enter Your First Name" />
        <p>result is : {{ student.firstName }}</p>
      </div>
      <div>
        <label for="">Last Name</label>
        <input type="text" v-model="student.lastName" placeholder="Enter Your Last Name" />
        <p>result is : {{ student.lastName }}</p>
      </div>
      <div>
        <label for="">Age</label>
        <input type="number" v-model="student.age" placeholder="Enter Your Age" />
        <p>result is : {{ student.age }}</p>
      </div>
      <div>
        <label for="">Email</label>
        <input type="email" v-model="student.email" placeholder="Enter Your Email" />
        <p>result is : {{ student.email }}</p>
      </div>
      <div>
        <label for="">Bio</label>
        <textarea name="bio" id="bio" v-model="student.bio"></textarea>
        <p>result is : {{ student.bio }}</p>
      </div>
      <div>
        <label for="">Languages</label>
        <input type="checkbox" name="languages" v-model="student.languages.arabic" /> Arabic
        <input type="checkbox" name="languages" v-model="student.languages.english" /> English
        <p>result is : {{ student.languages }}</p>
      </div>
      <div>
        <label for="">Gender</label>
        <input type="radio" name="gender" value="male" v-model="student.gender" /> Male
        <input type="radio" name="gender" value="female" v-model="student.gender" /> Female
        <p>result is : {{ student.gender }}</p>
      </div>
      <div>
        <label for="">Grade</label>
        <select name="grades" id="grades" v-model="student.grade">
          <option value="one">One</option>
          <option value="two">Two</option>
          <option value="three">Three</option>
          <option value="four">Four</option>
        </select>
        <p>result is : {{ student.grade }}</p>
      </div>
      <div class="submit" style="width: 100%">
        <input type="submit" value="Submit" style="width: 50%" />
      </div>
    </form>
    <div class="display">
      <ol>
        <li v-for="(st, i) in students" :key="i">
          <p>{{ st.firstName }} {{ st.lastName }}</p>
          <p>{{ st.age }}</p>
          <p>{{ st.email }}</p>
          <p>{{ st.bio }}</p>
          <p><strong><span v-for="(val,lang,i) in st.languages" :key="i"><span v-if="val">
            {{ lang }}
          </span></span></strong></p>
          <p>{{ st.gender }}</p>
          <p>{{ st.grade }}</p>
        </li>
      </ol>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      student: {
        firstName: '',
        lastName: '',
        age: '',
        email: '',
        bio: '',
        languages: {
          english: false,
          arabic: false,
        },
        gender: '',
        grade: '',
      },
      students: [],
    }
  },
  methods: {
    addStudent() {
      this.students.push(this.student);
      this.student = {
        firstName: '',
        lastName: '',
        age: '',
        email: '',
        bio: '',
        languages: {
          english: false,
          arabic: false,
        },
        gender: '',
        grade: '',
      }
    },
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
