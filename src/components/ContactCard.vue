<template>
  <li class="contact-card">
    <RouterLink :to="`/contacts/${contact.id}`" class="card-link">
      <div class="card-avatar">
        <span>{{ contact.firstName[0] }}</span>
      </div>
      <div class="card-info">
        <div class="card-name">{{ contact.firstName }} {{ contact.lastName }}</div>
        <div class="card-email">{{ contact.email }}</div>
      </div>
      <div class="card-chevron">
        <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
      </div>
    </RouterLink>
  </li>
</template>

<script setup>
defineProps({
  contact: Object
});
</script>
