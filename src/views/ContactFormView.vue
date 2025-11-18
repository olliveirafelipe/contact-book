
<template>
  <section class="form-section">
    <div class="form-card">
      <h2 class="form-title">{{ mode === 'create' ? 'New Contact' : 'Edit Contact' }}</h2>
      <form class="contact-form" @submit.prevent="save">
        <div class="form-group">
          <label :class="{ floating: form.firstName }">First Name</label>
          <input v-model="form.firstName" required />
        </div>
        <div class="form-group">
          <label :class="{ floating: form.lastName }">Last Name</label>
          <input v-model="form.lastName" required />
        </div>
        <div class="form-group">
          <label :class="{ floating: form.email }">Email</label>
          <input v-model="form.email" type="email" required />
        </div>
        <div class="form-group">
          <label :class="{ floating: form.phone }">Phone</label>
          <input v-model="form.phone" />
        </div>
        <div class="form-group">
          <label :class="{ floating: form.notes }">Notes</label>
          <textarea v-model="form.notes"></textarea>
        </div>
        <button class="btn-primary form-btn">
          {{ mode === 'create' ? 'Create' : 'Save Changes' }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { reactive, onMounted } from 'vue';
import { useContactsStore } from '../store/contactsStore';

const props = defineProps({
  mode: String,
  id: String
});

const router = useRouter();
const { addContact, updateContact, getById } = useContactsStore();

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: ''
});

onMounted(() => {
  if (props.mode === 'edit') {
    Object.assign(form, getById(props.id));
  }
});

function save() {
  if (props.mode === 'create') {
    const id = addContact(form);
    router.push(`/contacts/${id}`);
  } else {
    updateContact(props.id, form);
    router.push(`/contacts/${props.id}`);
  }
}
</script>
