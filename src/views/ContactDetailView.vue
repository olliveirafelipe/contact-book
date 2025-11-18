
<template>
  <section v-if="contact" class="contact-detail-section">
    <div class="detail-card">
      <div class="detail-header">
        <div class="avatar-large">
          <span>{{ contact.firstName[0] }}</span>
        </div>
        <div class="detail-title">
          <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>
          <span class="detail-email">{{ contact.email }}</span>
        </div>
        <div class="detail-actions">
          <RouterLink :to="`/contacts/${contact.id}/edit`" class="btn-secondary">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 20h4l10-10a2.828 2.828 0 0 0-4-4L4 16v4z"/></svg>
            Edit
          </RouterLink>
          <button class="btn-danger" @click="remove">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
            Delete
          </button>
        </div>
      </div>
      <div class="detail-body">
        <div class="detail-row">
          <span class="detail-label"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/></svg> Email</span>
          <span class="detail-value">{{ contact.email }}</span>
        </div>
        <div class="detail-row" v-if="contact.phone">
          <span class="detail-label"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.13.81.36 1.6.7 2.34a2 2 0 0 1-.45 2.11l-.27.27a16 16 0 0 0 6.29 6.29l.27-.27a2 2 0 0 1 2.11-.45c.74.34 1.53.57 2.34.7A2 2 0 0 1 21 16.91z"/></svg> Phone</span>
          <span class="detail-value">{{ contact.phone }}</span>
        </div>
        <div class="detail-row" v-if="contact.notes">
          <span class="detail-label"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v7z"/></svg> Notes</span>
          <span class="detail-value">{{ contact.notes }}</span>
        </div>
      </div>
    </div>
  </section>
  <p v-else class="not-found">Contact not found.</p>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { computed } from 'vue';
import { useContactsStore } from '../store/contactsStore';

const route = useRoute();
const router = useRouter();
const { getById, deleteContact } = useContactsStore();

const contact = computed(() => getById(route.params.id));

function remove() {
  if (!confirm("Delete this contact?")) return;
  deleteContact(contact.value.id);
  router.push('/');
}
</script>
