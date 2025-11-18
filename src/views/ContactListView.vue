

<template>
  <section class="contact-list-section">
    <header class="view-header">
      <div>
        <h2 class="list-title">Contacts</h2>
        <span class="list-count">{{ filtered.length }} total</span>
      </div>
      <RouterLink to="/contacts/new" class="btn-primary">+ New Contact</RouterLink>
    </header>

    <div class="search-row">
      <div class="search-bar">
        <span class="search-icon">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </span>
        <input v-model="search" placeholder="Search contacts..." />
      </div>
    </div>

    <ul class="contact-list">
      <ContactCard v-for="c in filtered" :key="c.id" :contact="c" />
    </ul>
    <div v-if="filtered.length === 0" class="empty-list">
      <p>No contacts found.</p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useContactsStore } from '../store/contactsStore';
import ContactCard from '../components/ContactCard.vue';

const { contacts } = useContactsStore();
const search = ref('');

const filtered = computed(() => {
  const s = search.value.toLowerCase();
  return contacts.value.filter(c =>
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(s)
  );
});
</script>
