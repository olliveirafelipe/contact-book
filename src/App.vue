
<template>
  <div class="app">
    <header class="app-header">
      <div class="header-content">
        <h1 class="logo">Contact Book</h1>
        <nav class="main-nav">
          <RouterLink to="/" active-class="nav-active">All Contacts</RouterLink>
          <RouterLink to="/contacts/new" active-class="nav-active">New Contact</RouterLink>
        </nav>
      </div>
    </header>
    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
</script>
